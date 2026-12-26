# SVG Diagram para tu agente de IA

[English](../README.md) · [简体中文](./zh-Hans.md) · [Deutsch](./de.md) · **Español** · [Français](./fr.md) · [Português (Brasil)](./pt-BR.md) · [日本語](./ja.md) · [Bahasa Indonesia](./id.md) · [繁體中文](./zh-Hant.md) · [Tiếng Việt](./vi.md) · [한국어](./ko.md) · [Italiano](./it.md) · [Nederlands](./nl.md) · [Türkçe](./tr.md) · [Polski](./pl.md)

Describe el diagrama que necesitas. Tu agente elige una de las [1.073 plantillas](https://svgdiagram.ai/es/templates), la completa con tu contenido y guarda un archivo SVG. Si el servicio guarda una copia editable, cualquier persona con el enlace puede modificarla en el navegador durante 30 días. Es gratis, incluso para uso comercial, y no necesitas una cuenta ni una clave de API.

[![Análisis FODA de Brightside, empresa de kits de comida](https://svgdiagram.ai/examples/es/swot-quadrant-letter-badges-bullets.webp)](https://svgdiagram.ai/es/edit/swot-quadrant-letter-badges-bullets)

## Instalación

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

La [herramienta de línea de comandos skills](https://skills.sh) admite Claude Code, Cursor, Codex, Windsurf y Antigravity, entre otros. Necesitas Node.js 18.3 o una versión posterior y conexión a internet.

## Ejemplos de peticiones

- Dibuja el proceso de compra de la tienda e incluye los pasos que hay que seguir si falla el pago o se agota un producto.
- Representa la arquitectura de este repositorio y guarda el diagrama junto al README.
- Convierte estas notas de versión en una línea de tiempo.
- Crea un organigrama a partir de `team.md`.
- Compara nuestros tres planes de precios en una tabla.

El agente puede buscar diagramas de flujo, hojas de ruta, gráficos, embudos, ciclos y mapas mentales. Consulta los campos de la plantilla y elige colores, fuentes y otras opciones. Cada plantilla tiene sus propios límites de texto y de número de elementos.

## Ejemplo completo

Ejecuta estos comandos en la raíz del repositorio recién clonado. Obtendrás `design.json`, `content.json` y `swot.svg`. Para crear tu propio análisis, edita los textos de `content.json` y repite el último comando.

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language es
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language es > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language es --parameters content.json --out swot.svg
```

Usa el mismo valor de `--language` al buscar, consultar la plantilla y generar el diagrama. Puedes elegir `en`, `zh-Hans`, `de`, `es`, `fr`, `pt-BR`, `ja`, `id`, `zh-Hant`, `vi`, `ko`, `it`, `nl`, `tr` o `pl`. El idioma determina los ejemplos, las etiquetas fijas y la tipografía. El texto que escribas se conserva. Para los caracteres Han compartidos, usa `zh-Hans` para chino simplificado, `zh-Hant` para chino tradicional, `ja` para japonés o `ko` para coreano. Si no indicas el idioma, el motor reconoce el japonés por el kana, el coreano por el hangul y el chino tradicional por el bopomofo. Si solo hay caracteres Han, usa las formas del chino simplificado.

En `design.json`, el campo `example` contiene datos de ejemplo editables en el idioma solicitado. El campo `guidance` incluye instrucciones de redacción en inglés para el agente. Al editar los datos copiados a `content.json`, respeta los nombres de los campos y los valores que admite `parameterSchema`.

## Tratamiento de los datos

Tu agente prepara los datos. El [script de Node.js incluido](../skills/svgdiagram) envía el contenido del diagrama por HTTPS al servidor MCP alojado en `api.svgdiagram.ai`. No tiene dependencias de terceros y guarda el SVG en tu equipo aunque el servidor no devuelva el enlace de edición opcional (`editUrl`). Puedes cambiar el destino con `SVGDIAGRAM_MCP_URL`. Para dibujar sin enviar datos a svgdiagram.ai, usa [la CLI, la habilidad para agentes o el servidor MCP por stdio del proyecto local](https://github.com/tonyzedginidze/svgdiagram/blob/main/docs/es.md).

## Servidor MCP alojado

También puedes conectar tu agente directamente a la misma biblioteca de plantillas sin crear una cuenta.

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

El código se distribuye bajo la [licencia MIT](../LICENSE).
