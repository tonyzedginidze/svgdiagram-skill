// Run node --test test/languages.test.mjs from the repository root.
// All network traffic stays on a temporary loopback MCP server.
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { commandLine, messages, normalizeLanguage, repairWarnings, usage } from "../skills/svgdiagram/scripts/messages/index.mjs";

const scripts = new URL("../skills/svgdiagram/scripts/", import.meta.url);
const cli = fileURLToPath(new URL("svgdiagram.mjs", scripts));
const catalogs = new URL("messages/", scripts);
const aliases = {
  en: [], "zh-Hans": ["zh", "zh-CN", "zh-SG"], de: [], es: [], fr: [], "pt-BR": ["pt"], ja: ["ja-JP"],
  id: ["id-ID"], "zh-Hant": ["zh-TW", "zh-HK", "zh-MO", "zh-Hant-TW"], vi: ["vi-VN"], ko: ["ko-KR"],
  it: ["it-IT"], nl: ["nl-NL", "nl-BE"], tr: ["tr-TR"], pl: ["pl-PL"],
};
const tags = Object.keys(aliases);
const read = url => readFile(url, "utf8");
const dictionary = async tag => JSON.parse(await read(new URL(tag + ".json", catalogs)));
const execute = promisify(execFile);
const placeholders = text => (text.match(/\{\w+\}/g) ?? []).sort();

test("every supported language has a complete catalog, guide and command help", async () => {
  const files = await readdir(catalogs);
  assert.deepEqual(files.filter(file => file.endsWith(".json")).sort(), tags.map(tag => tag + ".json").sort());
  const english = await dictionary("en");
  const skill = await read(new URL("../skills/svgdiagram/SKILL.md", import.meta.url));
  for (const tag of tags) {
    const guide = await read(new URL(tag === "en" ? "../README.md" : "../docs/" + tag + ".md", import.meta.url));
    assert.ok(skill.includes("`" + tag + "`"), tag);
    for (const other of tags) {
      if (tag !== other) assert.ok(guide.includes("/" + (other === "en" ? "README" : other) + ".md)"), other);
    }
    for (const command of ["search", "design", "render"]) {
      const line = guide.split("\n").find(line => line.includes("/svgdiagram.mjs " + command + " "));
      assert.ok(line?.includes("--language " + tag), tag + " " + command);
    }
    const translated = await dictionary(tag);
    assert.deepEqual(Object.keys(translated).sort(), Object.keys(english).sort(), tag);
    for (const [id, source] of Object.entries(english)) {
      const text = translated[id];
      assert.ok(text.trim().length, tag + "." + id);
      assert.deepEqual(placeholders(text), placeholders(source), tag + "." + id);
    }
    const t = messages(tag);
    assert.equal(t.language, tag);
    const help = usage(t, { endpoint: "https://example.test" });
    assert.ok(help.includes(translated.search));
    for (const other of tags) assert.ok(help.includes(other));
    for (const language of [tag, tag.toUpperCase(), ...aliases[tag]]) {
      const values = { language };
      normalizeLanguage(values);
      assert.equal(values.language, tag);
      for (const args of [["--language", language, "search"], ["search", "--language=" + language]]) {
        const parsed = commandLine(args);
        assert.equal(parsed.command, "search");
        assert.equal(parsed.t.language, tag);
      }
    }
    const warnings = repairWarnings(t, [{ path: "labels[1]", from: "private input" }, { path: "private input", to: "tabler:point" }]);
    assert.ok(warnings.includes("labels[1]") && warnings.includes("tabler:point") && !warnings.includes("private input"));
  }
  assert.throws(() => normalizeLanguage({ language: "xx" }), RangeError);
});

test("hosted commands send canonical tags, preserve the user's data and localize diagnostics", { timeout: 90000 }, async () => {
  const folder = await mkdtemp(join(tmpdir(), "svgdiagram-skill-"));
  const calls = [];
  const server = createServer(async (req, res) => {
    let body = "";
    for await (const chunk of req.setEncoding("utf8")) body += chunk;
    const { id, params } = JSON.parse(body);
    calls.push(params);
    const { name, arguments: args } = params;
    const result = name === "list_diagram_designs"
      ? { structuredContent: { total: 0, designs: [] } }
      : name === "get_diagram_design"
        ? { structuredContent: { example: { title: "Čaj 🍵" }, parameterSchema: { type: "object" } } }
        : { structuredContent: { width: 40, height: 20 }, _meta: { svg: '<svg lang="' + args.language + '"/>', repairFields: [{ path: "title" }] } };
    const json = JSON.stringify({ jsonrpc: "2.0", id, result });
    const stream = name === "render_diagram";
    res.setHeader("Content-Type", stream ? "text/event-stream" : "application/json");
    res.end(stream ? "event: message\ndata: " + json + "\n\n" : json);
  });
  try {
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    const endpoint = "http://127.0.0.1:" + server.address().port;
    const run = (...args) => execute(process.execPath, ["--no-warnings", cli, ...args], {
      cwd: folder, env: { ...process.env, SVGDIAGRAM_MCP_URL: endpoint }, timeout: 10000,
    });
    for (const tag of tags) {
      const language = aliases[tag][0] ?? tag;
      const t = messages(tag);
      assert.equal((await run("--language", language, "search", "SWOT")).stdout.trim(), t("empty"));
      const details = await run("design", "test", "--language=" + language);
      const { example } = JSON.parse(details.stdout);
      assert.deepEqual(example, { title: "Čaj 🍵" });
      await writeFile(join(folder, "content.json"), JSON.stringify(example));
      const { stdout, stderr } = await run("render", "test", "--language", language, "--parameters", "content.json", "--out", "diagram.svg");
      assert.ok(stdout.includes(t("noEdit")));
      assert.equal(stderr.trim(), t("textFallback", { fields: "title" }));
      assert.equal(await read(join(folder, "diagram.svg")), '<svg lang="' + tag + '"/>');
      assert.deepEqual(calls.splice(0), [
        { name: "list_diagram_designs", arguments: { language: tag, query: "SWOT" } },
        { name: "get_diagram_design", arguments: { language: tag, design: "test" } },
        { name: "render_diagram", arguments: { language: tag, design: "test", parameters: example } },
      ]);
      await assert.rejects(run("search", "--language", language, "--offset=bad"), error =>
        error.code === 2 && error.stdout === "" && error.stderr.includes(t("offset")));
    }
  } finally {
    server.close();
    server.closeAllConnections?.();
    await rm(folder, { recursive: true, force: true });
  }
});
