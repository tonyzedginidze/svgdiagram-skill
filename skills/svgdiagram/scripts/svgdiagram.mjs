#!/usr/bin/env node
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { commandLine, diagnostic, normalizeLanguage, repairWarnings, usage } from './messages/index.mjs';

const ENDPOINT = process.env.SVGDIAGRAM_MCP_URL || 'https://api.svgdiagram.ai/rest/v1/mcp';
const TIMEOUT_MS = 60000;

const { t, command: name, rest } = commandLine(process.argv.slice(2));
const USAGE = usage(t, { endpoint: ENDPOINT });

class UsageError extends Error { name = 'UsageError'; }

function readReply(body, contentType) {
  const payloads = contentType.includes('text/event-stream')
    ? body.split(/\r?\n\r?\n/).map(event => event.split(/\r?\n/).filter(line => line.startsWith('data:')).map(line => line.slice(5)).join('\n')).filter(payload => payload.trim())
    : [body];
  try {
    return payloads.map(payload => JSON.parse(payload)).find(message => message.result || message.error);
  } catch {
    return undefined;
  }
}

async function callTool(name, toolArguments) {
  let response;
  let body;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
        'MCP-Protocol-Version': '2025-11-25',
        'User-Agent': 'svgdiagram-skill',
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: toolArguments } }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    body = await response.text();
  } catch (error) {
    throw new Error(t('unreachable', { url: ENDPOINT, detail: error.cause?.message || error.message }));
  }
  const reply = readReply(body, response.headers.get('content-type') || '');
  if (reply?.error) {
    const detail = reply.error.message || String(reply.error);
    throw new Error(t.language === 'en' ? detail : t('problem', { detail }));
  }
  if (!response.ok || !reply) throw new Error(t('unexpected', { url: ENDPOINT, status: response.status }));
  if (reply.result.isError) {
    const detail = reply.result.content.map(item => item.text).filter(Boolean).join('\n');
    throw new Error(t.language === 'en' ? detail : t('problem', { detail }));
  }
  return reply.result;
}

function designId(positionals) {
  if (positionals.length !== 1) throw new UsageError(t('oneId'));
  return positionals[0];
}

function parseJson(text, source) {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new UsageError(t('badJson', { source, detail: error.message }));
  }
}

async function readStdin() {
  let text = '';
  for await (const chunk of process.stdin.setEncoding('utf8')) text += chunk;
  return text;
}

async function search({ positionals, values }) {
  const query = positionals.join(' ');
  const offset = Number(values.offset || 0);
  if (!Number.isInteger(offset) || offset < 0) throw new UsageError(t('offset'));
  const { designs, total } = (await callTool('list_diagram_designs', { language: values.language, ...(query && { query }), ...(values.category && { category: values.category }), ...(offset && { offset }) })).structuredContent;
  if (!designs.length) {
    console.log(total ? t('remaining', { total, offset }) : t('empty'));
    return;
  }
  const end = offset + designs.length;
  console.log(`${offset + 1}–${end} / ${total}${end < total ? `  →  --offset ${end}` : ''}`);
  for (const { id, title, categories, usageNote } of designs) console.log(`\n${id} [${categories.join(', ')}]\n  ${values.language ? title + "\n  " : ""}${usageNote}`);
}

async function design({ positionals, values }) {
  console.log(JSON.stringify((await callTool('get_diagram_design', { design: designId(positionals), language: values.language })).structuredContent));
}

async function icons({ positionals }) {
  if (!positionals.length) throw new UsageError(t('iconQuery'));
  const query = positionals.join(' ');
  const found = (await callTool('find_diagram_icons', { query })).structuredContent;
  if (!found.icons.length) {
    console.log(t('noIcons', { query }));
    return;
  }
  for (const { id } of found.icons) console.log(id);
  for (const { id, title, use } of found.sets) console.log(`\n${id}: ${title} · ${t.language === 'en' ? use : t(id)}`);
}

async function render({ positionals, values }) {
  if (!values.parameters) throw new UsageError(t('params'));
  if (!values.out) throw new UsageError(t('out').replace('|->', '>'));
  if (values.caption !== undefined && values['no-caption']) throw new UsageError(t('noCaption'));
  const fromStdin = values.parameters === '-';
  const parameters = parseJson(fromStdin ? await readStdin() : await readFile(values.parameters, 'utf8'), fromStdin ? t('input') : values.parameters);
  const caption = values['no-caption'] ? false : values.caption;
  const result = await callTool('render_diagram', {
    design: designId(positionals),
    language: values.language,
    parameters,
    ...(values.title !== undefined && { title: values.title }),
    ...(values.style && { style: values.style }),
    ...(values.appearance && { appearance: values.appearance }),
    ...(values.background && { background: values.background }),
    ...(values.font && { font: values.font }),
    ...(values.palette && { palette: values.palette.split(',').map(color => color.trim()) }),
    ...(values.options && { options: parseJson(values.options, '--options') }),
    ...(caption !== undefined && { caption }),
  });
  const svg = result._meta?.svg;
  if (!svg) throw new Error(t('noSvg'));
  const file = resolve(values.out);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, svg);
  const { width, height, editUrl } = result.structuredContent;
  console.log(t('saved', { file, width, height, bytes: Buffer.byteLength(svg) }));
  console.log(editUrl ? t('edit', { url: editUrl }) : t('noEdit'));
  const warnings = repairWarnings(t, result._meta.repairFields || []);
  if (warnings) console.error(warnings);
}

const COMMANDS = {
  search: { run: search, options: { language: { type: 'string' }, category: { type: 'string' }, offset: { type: 'string' } } },
  design: { run: design, options: { language: { type: 'string' } } },
  icons: { run: icons, options: { language: { type: 'string' } } },
  render: {
    run: render,
    options: {
      parameters: { type: 'string' },
      language: { type: 'string' },
      out: { type: 'string' },
      title: { type: 'string' },
      style: { type: 'string' },
      appearance: { type: 'string' },
      background: { type: 'string' },
      font: { type: 'string' },
      palette: { type: 'string' },
      options: { type: 'string' },
      caption: { type: 'string' },
      'no-caption': { type: 'boolean' },
    },
  },
};

if (!name || ['help', '--help', '-h'].includes(name)) {
  console.log(USAGE);
} else {
  try {
    const command = Object.hasOwn(COMMANDS, name) && COMMANDS[name];
    if (!command) throw new UsageError(t('unknown', { command: name }));
    const parsed = parseArgs({ args: rest, options: { ...command.options, help: { type: 'boolean', short: 'h' } }, allowPositionals: true });
    if (parsed.values.help) console.log(USAGE);
    else {
      normalizeLanguage(parsed.values);
      await command.run(parsed);
    }
  } catch (error) {
    const isUsageError = error instanceof UsageError || String(error.code).startsWith('ERR_PARSE_ARGS');
    const message = error.code || isUsageError ? diagnostic(t, error) : error.message;
    console.error(isUsageError ? `${message}\n\n${USAGE}` : message);
    process.exitCode = isUsageError ? 2 : 1;
  }
}
