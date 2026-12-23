#!/usr/bin/env node
// Fruit Brain static site builder. Node 20+, built-ins only.
//   node site/build.mjs            build from ../brain into site/dist
// It reads whatever exists at build time and warns (never fails) on a missing file.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { render, plainText, escapeHtml as e } from './lib/markdown.mjs';
import { heroScene, levelArt, changesMap, readRings, cloudArt, flowArrow } from './lib/art.mjs';
import { installPrompt, updatePrompt, uninstallPrompt, SITE, REPO } from './assets/prompt-core.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..');
const BRAIN = path.join(ROOT, 'brain');
const OUT = path.join(HERE, 'dist');
const GH = `https://github.com/${REPO}`;
const t0 = Date.now();
const warnings = [];
const warn = (m) => warnings.push(m);

const read = (p) => fs.readFileSync(p, 'utf8');
const exists = (p) => fs.existsSync(p);
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 10);
const posix = (p) => p.split(path.sep).join('/');
function walk(dir, base = dir) {
  if (!exists(dir)) { warn(`Missing folder ${posix(path.relative(ROOT, dir))}`); return []; }
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    if (ent.name === '.DS_Store') continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(full, base));
    else if (ent.isFile()) out.push(posix(path.relative(base, full)));
  }
  return out;
}
function write(rel, content) {
  const p = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
}
const pages = [];
function page(urlPath, html, { sitemap = true } = {}) {
  write((urlPath.endsWith('/') ? `${urlPath}index.html` : urlPath).replace(/^\//, ''), html);
  if (sitemap) pages.push(urlPath);
}

/* ---------------- content ---------------- */
fs.rmSync(OUT, { recursive: true, force: true });
const version = exists(path.join(ROOT, 'version.json')) ? JSON.parse(read(path.join(ROOT, 'version.json'))) : { version: '0.0.0' };
// INDEX.md in agents/ is generated below, never read from the repo.
const files = walk(BRAIN).filter((f) => f !== 'agents/INDEX.md');
for (const want of ['install.md', 'update.md', 'uninstall.md', 'cloud.md', 'levels/seed.md', 'levels/tree.md', 'levels/forest.md', 'template/AGENTS.md']) {
  if (!files.includes(want)) warn(`Expected brain/${want}`);
}
const field = (md, name) => { const m = new RegExp(`^- ${name}:\\s*(.*)$`, 'm').exec(md); return m ? m[1].trim() : ''; };
const agents = files.filter((f) => /^agents\/[^/]+\.md$/.test(f)).map((f) => {
  const md = read(path.join(BRAIN, f));
  const id = path.basename(f, '.md');
  const status = (field(md, 'Status').split(/[\s(]/)[0] || 'beta').toLowerCase();
  return { id, file: f, name: (/^# (.+)$/m.exec(md) || [, id])[1].trim(), kind: field(md, 'Kind').toLowerCase() || 'local', status: ['verified', 'caveat', 'beta'].includes(status) ? status : 'beta', detect: field(md, 'Detect') };
});
const generic = (a) => a.id.startsWith('other');
agents.sort((a, b) => generic(a) - generic(b) || a.name.localeCompare(b.name));
const local = agents.filter((a) => a.kind !== 'cloud');
const cloud = agents.filter((a) => a.kind === 'cloud');
const numbers = exists(path.join(HERE, 'data/numbers.json')) ? JSON.parse(read(path.join(HERE, 'data/numbers.json'))) : [];

/* ---------------- raw files ---------------- */
for (const f of files) write(`raw/${f}`, fs.readFileSync(path.join(BRAIN, f)));
write('raw/version.json', `${JSON.stringify(version)}\n`);
write('raw/agents/INDEX.md', `# Agents\n\nOne line per agent. Fetch an agent's file for its exact steps.\n\n${agents.map((a) => `- ${a.id}: ${a.name} (${a.kind}, ${a.status}).${a.detect ? ` Detect: ${a.detect}` : ''} File: ${SITE}/raw/${a.file}`).join('\n')}\n`);

/* ---------------- assets ---------------- */
const css = ['tokens.css', 'style.css', 'brain.css'].map((f) => read(path.join(HERE, 'assets', f))).join('\n');
write('assets/site.css', css);
const core = read(path.join(HERE, 'assets/prompt-core.mjs'));
write('assets/prompt-core.js', core);
const js = read(path.join(HERE, 'assets/app.js')).replace("'./prompt-core.mjs'", `'./prompt-core.js?v=${sha(core)}'`);
write('assets/app.js', js);
write('assets/dm-sans.woff2', fs.readFileSync(path.join(HERE, 'assets/dm-sans.woff2')));
write('og.png', fs.readFileSync(path.join(HERE, 'assets/og.png')));
write('favicon.svg', read(path.join(HERE, 'assets/favicon.svg')));
const V = { css: sha(css), js: sha(js) };

/* ---------------- layout ---------------- */
const MARK = '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle cx="36" cy="62" r="26" fill="#E5243B"/><circle cx="64" cy="62" r="26" fill="#F07A00"/><circle cx="50" cy="38" r="26" fill="#7A4DFF"/><path d="M50 12C57 0 75 1 81 8C72 18 59 19 50 12Z" fill="#22A34A"/></svg>';
const BERRIES = (cls) => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle class="b1" cx="36" cy="62" r="24"/><circle class="b2" cx="64" cy="62" r="24"/><circle class="b3" cx="50" cy="40" r="24"/><path class="leaf" d="M50 16C56 4 72 4 78 10C70 19 58 21 50 16Z"/></svg>`;
const THEME_JS = "try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}";
const THEME_HASH = crypto.createHash('sha256').update(THEME_JS).digest('base64');
const NAV = [['Install', '/#install'], ['Levels', '/#levels'], ['Agents', '/#agents'], ['Docs', '/docs/']];
const DESC = 'One brain for all your AI agents. Copy one prompt and your agent sets up shared rules and memory in plain Markdown. Free and open source.';

function layout({ title, description = DESC, path: p, body, nav = '' }) {
  const full = p === '/' ? 'Fruit Brain: one brain for all your AI agents' : `${title} · Fruit Brain`;
  const links = NAV.map(([n, h]) => `<a href="${h}"${nav === h ? ' aria-current="page"' : ''}>${n}</a>`).join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(full)}</title>
<meta name="description" content="${e(description)}">
<link rel="canonical" href="${SITE}${p}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Fruit Brain">
<meta property="og:title" content="${e(full)}">
<meta property="og:description" content="${e(description)}">
<meta property="og:url" content="${SITE}${p}">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F3F3F6" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0B0B0D" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${V.css}">
<script>${THEME_JS}</script>
<script type="module" src="/assets/app.js?v=${V.js}"></script>
<noscript><style>#theme, .menu-btn, [data-copy], .picker fieldset { display: none !important; } @media (max-width: 860px) { .side { display: block; margin: 12px 16px; } .side p { display: none; } .side a { display: inline-block; padding: 8px 12px; } }</style></noscript>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <button class="icon-btn menu-btn" id="menu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="side"><svg class="i-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><svg class="i-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <a class="brand" href="/">${MARK}<span>Fruit Brain</span></a>
  <nav class="nav" aria-label="Main">${links}<a href="${GH}">GitHub</a></nav>
  <button class="icon-btn" id="theme" type="button" aria-label="Switch colour theme" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg></button>
</header>
<nav class="side" id="side" aria-label="All pages"><p>Pages</p>${links}<a href="${GH}">GitHub</a><a href="https://fruitlabs.online">Fruit Labs</a></nav>
<main id="main" tabindex="-1" class="wrap">
${body}
</main>
<footer class="foot">
  <div><a class="brand" href="/">${MARK}<span>Fruit Brain</span></a><p><a href="https://fruitlabs.online">By Fruit Labs</a> · <a href="https://skills.fruitlabs.online">Fruit Skills</a> · v${e(version.version)}</p></div>
  <nav aria-label="Footer"><a href="${GH}">GitHub</a><a href="${GH}/blob/main/LICENSE">MIT licence</a><a href="/docs/">Docs</a><a href="/changelog/">Changelog</a><a href="/llms.txt">llms.txt</a></nav>
</footer>
<div id="live" class="sr-only" aria-live="polite"></div>
</body>
</html>
`;
}
const codebox = (id, label, text, hint = '') =>
  `<div class="codebox"><div class="codebox-head"><h3 id="${id}-h">${label}</h3><button class="btn btn-sm btn-gray" type="button" data-copy="#${id}" aria-describedby="${id}-h">Copy</button></div><pre id="${id}" tabindex="0" aria-labelledby="${id}-h">${e(text)}</pre>${hint ? `<p class="hint">${hint}</p>` : ''}</div>`;
const seg = (name, legend, options, attrs = '') =>
  `<fieldset${attrs}><legend>${legend}</legend><div class="seg">${options.map(([v, label, on]) => `<label><input type="radio" name="${name}" value="${v}"${on ? ' checked' : ''}><span>${label}</span></label>`).join('')}</div></fieldset>`;
const docUrl = (f) => `/docs/${f.replace(/\.md$/, '')}/`;
const agentItem = (a) => `<li><a href="${docUrl(a.file)}">${e(a.name)}</a><span class="badge ${a.status}">${a.status}</span></li>`;

/* ---------------- home ---------------- */
const home = `<section class="hero brain-hero">
<h1>One brain for all your AI agents</h1>
<div class="hero-row"><p class="lead">Tell one AI tool how you like things, and the others start knowing it too. It is a folder of plain files on your own computer, free and open source.</p>
<div class="actions"><button class="btn btn-filled btn-lg" type="button" data-copy="#out-install">Copy the setup prompt</button><a class="btn btn-gray btn-lg" href="#install">Pick a level</a></div></div>
${heroScene()}
</section>

<section class="block" id="install" aria-labelledby="install-h"><h2 id="install-h">Set up your brain</h2>
<p class="lead">Pick a level, copy the prompt, paste it into your agent. It shows you every file it will touch and waits for your OK.</p>
<form class="picker" id="picker">
<div class="picker-controls">
<noscript><p>The picker needs JavaScript. Without it, copy the prompt and change the word after "Level" to seed, tree or forest.</p></noscript>
${seg('where', 'Where', [['computer', 'This computer', true], ['cloud', 'Cloud agent only', false]])}
${seg('level', 'Level', [['seed', 'Seed', false], ['tree', 'Tree', true], ['forest', 'Forest', false]], ' data-local')}
${seg('skills', 'Add Fruit Skills', [['no', 'No', true], ['yes', 'Yes', false]], ' data-local')}
<p class="small muted"><a href="https://skills.fruitlabs.online">Fruit Skills</a> are expert skills your agent loads only when a task needs one.</p>
</div>
<div class="outputs">
${codebox('out-install', 'Paste into your agent', installPrompt(), '<span id="picker-note">Paste this into the agent you use most. It finds your other agents and wires them too.</span>')}
</div>
</form>
</section>

<section class="block" id="levels" aria-labelledby="levels-h"><h2 id="levels-h">Three levels</h2>
<p class="lead">Start small and grow later. The update prompt moves a brain up a level and never touches your notes.</p>
<ul class="levels">
<li class="card">${levelArt.seed()}<h3>Seed</h3><p>The rules file and a one-line memory index, wired into every agent it finds. About 400 tokens always loaded.</p><ul><li>Read little, write little</li><li>The code wins over a stale note</li><li>One fact per note, with the reason</li></ul><p class="meta"><a href="/docs/levels/seed/">Read the Seed steps</a></p></li>
<li class="card">${levelArt.tree()}<h3>Tree</h3><p>Seed plus what your agents should know: your profile, your machines, a map of your projects, playbooks, an inbox, and local history for undo.</p><ul><li>Built only from your answers</li><li>Projects listed read-only</li><li>Loaded only when a task needs it</li></ul><p class="meta"><a href="/docs/levels/tree/">Read the Tree steps</a></p></li>
<li class="card">${levelArt.forest()}<h3>Forest</h3><p>Tree plus upkeep: a weekly review you approve, an optional private backup and an optional Obsidian view.</p><ul><li>Agents suggest, you decide</li><li>Backup refuses a public repository</li><li>Checks for secrets before every push</li></ul><p class="meta"><a href="/docs/levels/forest/">Read the Forest steps</a></p></li>
</ul>
</section>

<section class="block" aria-labelledby="how-h"><h2 id="how-h">How it works</h2>
<ol class="stands" aria-label="How it works">
<li class="stand on-cherry">${BERRIES('crop')}<h2>1. Copy</h2><p>Pick a level and copy the prompt. It is four lines, and it points at instructions you can read first.</p><div class="step-end"><div class="step-ui"><p class="ui-title">Your agent <span>paste here</span></p><p>Set up Fruit Brain on this computer<i class="caret"></i></p></div></div></li>
<li class="stand on-tangerine">${BERRIES('crop')}<h2>2. Approve</h2><p>Your agent lists every file it will create or change, then waits for your OK.</p><div class="step-end"><div class="step-ui"><p class="ui-title">Plan <span>waiting for OK</span></p><ul class="ui-list"><li><i class="sdot dot-kiwi"></i>New folder: ~/fruit-brain</li><li><i class="sdot dot-kiwi"></i>Your rules: backed up, one line added</li><li><i class="sdot dot-blueberry"></i>Nothing leaves your computer</li></ul></div></div></li>
<li class="stand on-grape">${BERRIES('crop')}<h2>3. Work</h2><p>Every agent on the computer now starts with the same rules and the same memory.</p><div class="step-end"><div class="step-ui"><p>Read the index first. Open a note only when its line fits the task.</p></div></div></li>
</ol>
</section>

<section class="block" id="changes" aria-labelledby="changes-h"><h2 id="changes-h">What it changes on your machine</h2>
<p class="lead">Five things, and you see the full list before anything is written.</p>
<div class="changes">
<div class="art-card">${changesMap()}</div>
<ul class="facts">
<li><div><h3>One new folder</h3><p><code>~/fruit-brain</code>, holding plain Markdown files you can read and edit.</p></div></li>
<li><div><h3>One line per agent</h3><p>A link, or one line, in each agent's global rules file. Your own rules are backed up and kept.</p></div></li>
<li><div><h3>One optional block per project</h3><p>Only in the projects you pick, in their <code>AGENTS.md</code>.</p></div></li>
<li><div><h3>Nothing leaves your computer</h3><p>Unless you choose a private backup.</p></div></li>
<li><div><h3>Everything can be undone</h3><p>Every change outside the folder is written to a manifest, so uninstall puts it back exactly.</p></div></li>
</ul>
</div>
</section>

<section class="block" id="small" aria-labelledby="small-h"><h2 id="small-h">Small by design</h2>
<p class="lead">A brain that loads everything makes every answer slower and dearer. This one loads a small core and opens the rest only when a task needs it.</p>
<div class="changes rings">
<div class="art-card">${readRings()}</div>
<ul class="facts">
<li><i class="sw sw1" aria-hidden="true"></i><div><h3>Always loaded</h3><p>Your rules and a memory index with one line per note. About 400 tokens at the Seed level.</p></div></li>
<li><i class="sw sw2" aria-hidden="true"></i><div><h3>Opened when a line fits</h3><p>A note holds one fact in ten lines or fewer, with the reason. The agent opens it only if its index line matches the task.</p></div></li>
<li><i class="sw sw3" aria-hidden="true"></i><div><h3>Read only when needed</h3><p>The map of your projects and your playbooks stay closed until a task calls for them.</p></div></li>
</ul>
</div>
</section>

<section class="block" id="cloud" aria-labelledby="cloud-h"><h2 id="cloud-h">Cloud agents too</h2>
<p class="lead">A cloud agent works on a copy of one project and cannot see your computer. So the core rules travel inside the project, and what the agent learns comes back.</p>
<div class="flow">
<div class="card">${cloudArt.computer()}<h3>Your computer</h3><p>The brain lives here. A local agent puts a short block of its core rules into the project.</p></div>
${flowArrow('rules go out', 'notes come back')}
<div class="card">${cloudArt.project()}<h3>Your project</h3><p>The block sits in <code>AGENTS.md</code>. <code>MEMORY.md</code> has a "For the brain" list for new facts.</p></div>
${flowArrow('it reads the block', 'it leaves what it learns')}
<div class="card">${cloudArt.cloud()}<h3>Cloud agent</h3><p>It follows the block. Anything lasting it learns about you goes on that list, and a local agent files it later.</p></div>
</div>
<div class="actions"><a class="btn btn-gray" href="/docs/cloud/">Read how it works</a></div>
</section>

<section class="block" id="agents" aria-labelledby="agents-h"><h2 id="agents-h">Works with</h2>
<p class="lead">Each agent has its own page with the exact steps and the vendor documents they came from. "Verified" means the vendor's documents confirm where the rules file lives. "Caveat" means part of it is unconfirmed, and the page says which part. "Beta" means it is not tested.</p>
<h3 class="sub">On your computer</h3>
<ul class="agents">${local.map(agentItem).join('')}</ul>
<h3 class="sub">In the cloud</h3>
<ul class="agents">${cloud.map(agentItem).join('')}</ul>
</section>

<section class="block" aria-labelledby="numbers-h"><h2 id="numbers-h">Numbers</h2>
<ul class="numbers">${numbers.map((n) => `<li><strong>${e(n.value)}</strong><span>${e(n.label)}</span><small>${e(n.note || '')}</small></li>`).join('')}</ul>
</section>

<section class="block" aria-labelledby="undo-h"><h2 id="undo-h">Update or undo</h2>
<p class="lead">Uninstall reads the manifest, restores every backup and removes the links. It asks separately before deleting your notes, and the default is to keep them.</p>
${codebox('out-update', 'Update', updatePrompt())}
${codebox('out-uninstall', 'Uninstall', uninstallPrompt())}
</section>
`;
page('/', layout({ title: 'Fruit Brain', path: '/', body: home }));

/* ---------------- docs ---------------- */
const GROUPS = [
  ['Start here', (f) => !f.includes('/')],
  ['Levels', (f) => f.startsWith('levels/')],
  ['Agents', (f) => f.startsWith('agents/')],
  ['Template: the files copied into your brain', (f) => f.startsWith('template/')],
];
const mdFiles = files.filter((f) => f.endsWith('.md'));
const titleOf = (f) => (/^# (.+)$/m.exec(read(path.join(BRAIN, f))) || [, f])[1].trim();
const START_ORDER = ['install.md', 'cloud.md', 'update.md', 'uninstall.md'];
const LEVEL_ORDER = ['levels/seed.md', 'levels/tree.md', 'levels/forest.md'];
const docsIndex = `<div class="phead on-grape">${BERRIES('crop')}<h1>Docs</h1><p class="lead">Everything your agent reads, exactly as it reads it. Nothing is hidden and nothing is run.</p></div>
${GROUPS.map(([name, test]) => {
  let list = mdFiles.filter(test);
  if (name === 'Start here') list = list.sort((a, b) => START_ORDER.indexOf(a) - START_ORDER.indexOf(b));
  if (name === 'Levels') list = list.sort((a, b) => LEVEL_ORDER.indexOf(a) - LEVEL_ORDER.indexOf(b));
  if (name === 'Agents') list = agents.map((a) => a.file);
  return list.length ? `<section class="block"><h2>${e(name)}</h2><ul class="doclist">${list.map((f) => `<li><a class="main" href="${docUrl(f)}">${e(name.startsWith('Template') ? f.replace('template/', '') : titleOf(f))}</a><a class="muted" href="/raw/${f}">raw</a></li>`).join('')}</ul></section>` : '';
}).join('\n')}
<section class="block"><h2>Other template files</h2><ul class="doclist">${files.filter((f) => !f.endsWith('.md')).map((f) => `<li><a class="main" href="/raw/${f}">${e(f)}</a></li>`).join('')}</ul></section>`;
page('/docs/', layout({ title: 'Docs', path: '/docs/', body: docsIndex, nav: '/docs/', description: 'Every instruction file and template in Fruit Brain, as your agent reads it.' }));

const resolveHref = (h) => {
  const m = /^https:\/\/brain\.fruitlabs\.online\/raw\/(.+\.md)$/.exec(h);
  return m && mdFiles.includes(m[1]) ? docUrl(m[1]) : h;
};
for (const f of mdFiles) {
  const r = render(read(path.join(BRAIN, f)), { dropTitle: true, resolveHref, strictLists: true });
  const title = r.title || titleOf(f);
  const body = `<div class="phead on-grape">${BERRIES('crop')}<p class="crumb"><a href="/docs/">Docs</a> / ${e(f)}</p><h1>${e(title)}</h1><div class="actions"><a class="btn btn-white" href="/raw/${f}">Raw Markdown</a><a class="btn btn-white" href="${GH}/blob/main/brain/${f}">On GitHub</a></div></div>
<div class="layout narrow"><article class="prose">${r.html}</article></div>`;
  page(docUrl(f), layout({ title, path: docUrl(f), body, nav: '/docs/', description: `${title}: part of Fruit Brain, as your agent reads it.` }));
}

/* ---------------- changelog ---------------- */
// CHANGELOG.md is the only source. "## 1.0.0 (2026-12-19)" or "## Website 2026-12-23", then one "- " line per change.
const entries = [];
for (const line of read(path.join(ROOT, 'CHANGELOG.md')).split(/\r?\n/)) {
  const h = /^## \[?([^\s\]]+)\]?(?:.*?(\d{4}-\d{2}-\d{2}))?/.exec(line);
  if (h) entries.push({ version: h[1], date: h[2] || null, changes: [] });
  else if (/^- /.test(line) && entries.length) entries.at(-1).changes.push(plainText(line.slice(2)));
}
if (!entries.some((x) => x.version === version.version)) warn(`CHANGELOG.md has no entry for ${version.version}`);
const updated = entries.map((x) => x.date).filter(Boolean).sort().at(-1) || version.released;
write('changelog.json', `${JSON.stringify({ product: 'Fruit Brain', version: version.version, updated, entries }, null, 2)}\n`);
page('/changelog/', layout({ title: 'Changelog', path: '/changelog/', description: 'What changed in Fruit Brain and on its website, newest first.', body: `<div class="phead on-grape">${BERRIES('crop')}<h1>Changelog</h1><p class="lead">What changed in Fruit Brain and on this website, newest first.</p></div>
<div class="layout narrow"><article class="prose log">${entries.map((x) => `<section><h2>${e(x.version)}${x.date ? ` <time datetime="${x.date}">${x.date}</time>` : ''}</h2><ul>${x.changes.map((c) => `<li>${e(c)}</li>`).join('')}</ul></section>`).join('\n')}</article></div>` }));

/* ---------------- other files ---------------- */
page('/404.html', layout({ title: 'Page not found', path: '/404.html', body: '<div class="phead on-cherry"><h1>Page not found</h1><p class="lead">That page does not exist.</p><div class="actions"><a class="btn btn-white" href="/">Go home</a><a class="btn btn-white" href="/docs/">Docs</a></div></div>' }), { sitemap: false });
write('llms.txt', `# Fruit Brain

> One brain for all your AI agents: shared global rules and a one-line memory index in plain Markdown, set up by the user's own agent. Free, MIT licensed, by Fruit Labs.

## Install
Give your agent this prompt (level is seed, tree or forest):

${installPrompt()}

In a cloud agent, inside a repository:

${installPrompt({ where: 'cloud' })}

## Files
${mdFiles.filter((f) => !f.startsWith('template/') && !f.startsWith('agents/')).map((f) => `- [${titleOf(f)}](${SITE}/raw/${f})`).join('\n')}
- [Agents index](${SITE}/raw/agents/INDEX.md): one line per supported agent
${agents.map((a) => `- [${a.name}](${SITE}/raw/${a.file}): ${a.kind}, ${a.status}`).join('\n')}

## Template
${files.filter((f) => f.startsWith('template/')).map((f) => `- [${f.replace('template/', '')}](${SITE}/raw/${f})`).join('\n')}

## Source
- [Changelog](${SITE}/changelog.json)
- [GitHub](${GH})
- [Fruit Labs](https://fruitlabs.online)
- [Fruit Skills](https://skills.fruitlabs.online)
`);
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
write('_headers', `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'sha256-${THEME_HASH}' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://cloudflareinsights.com; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
/assets/*
  Cache-Control: public, max-age=31536000, immutable
/raw/*
  Access-Control-Allow-Origin: *
  Content-Type: text/plain; charset=utf-8
  Content-Security-Policy: sandbox; default-src 'none'
/llms.txt
  Access-Control-Allow-Origin: *
/changelog.json
  Access-Control-Allow-Origin: *
`);

for (const w of warnings) console.warn(`warning: ${w}`);
console.log(`Built ${pages.length} pages, ${files.length} raw files, ${agents.length} agents in ${Date.now() - t0} ms -> ${posix(path.relative(ROOT, OUT))}`);
