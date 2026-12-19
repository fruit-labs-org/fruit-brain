// Inline SVG art for the Fruit Brain site. Brand colours are fixed; papers, gaps and text follow the theme through CSS.

const C = { plum: '#D42A66', grape: '#7A4DFF', blue: '#0A66FF', tang: '#F58A1F', kiwi: '#0B8577', mango: '#F5B400', lime: '#22A34A', ink: '#1C1C1F' };
const svg = (vb, cls, label, body) => `<svg class="${cls}" viewBox="${vb}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} focusable="false">${body}</svg>`;

/* ---- the fruit brain: five lobes, each one a part of the real folder ---- */
const LOBES = [
  { id: 'stem', fill: C.mango, shape: '<path d="M318 318C330 362 326 400 336 428Q340 448 360 448T382 428C376 400 384 362 392 318Z"/>', folds: ['M346 372Q354 400 354 428'] },
  { id: 'inbox', fill: C.kiwi, text: ['Inbox', 428, 350, '#fff'], circles: [[392, 346, 40], [430, 330, 44], [466, 320, 36], [430, 362, 34], [468, 346, 30]], folds: ['M384 320Q420 306 456 306', 'M396 376Q430 384 462 370'] },
  { id: 'projects', fill: C.blue, text: ['Projects', 468, 226, '#fff'], circles: [[432, 160, 48], [474, 196, 48], [486, 244, 42], [440, 264, 46], [428, 212, 56]], folds: ['M424 142Q452 134 468 160T506 196', 'M424 270Q450 256 470 274', 'M404 178Q420 170 430 186'] },
  { id: 'memory', fill: C.grape, text: ['Memory', 338, 148, '#fff'], circles: [[262, 84, 46], [318, 70, 48], [372, 90, 48], [400, 134, 44], [312, 140, 66], [360, 170, 56], [286, 188, 44]], folds: ['M250 92Q262 60 290 74T330 60', 'M356 66Q388 78 380 108T412 146', 'M268 176Q300 160 312 186T362 190', 'M256 126Q270 112 286 122'] },
  { id: 'rules', fill: C.plum, text: ['Rules', 152, 178, '#fff'], circles: [[206, 98, 46], [152, 118, 50], [108, 158, 48], [92, 210, 44], [122, 250, 42], [180, 180, 70], [220, 150, 54], [186, 236, 48], [234, 202, 40]], folds: ['M196 74Q168 82 172 108T134 124', 'M112 136Q84 150 92 178T70 214', 'M104 248Q122 226 142 242T182 232', 'M214 112Q240 128 222 148T236 190'] },
  { id: 'playbooks', fill: C.tang, text: ['Playbooks', 272, 284, C.ink], circles: [[172, 288, 38], [212, 278, 46], [264, 266, 50], [318, 256, 48], [366, 262, 42], [232, 304, 42], [292, 298, 44], [344, 290, 42]], folds: ['M162 294Q180 270 206 278', 'M222 246Q250 254 276 240T330 232T382 248', 'M224 322Q262 312 290 322T350 306'] },
];
const lobe = ({ id, fill, circles, shape, folds, text }) => {
  const body = circles ? circles.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('') : shape;
  return `<g class="lobe lobe-${id}"><g fill="${fill}" stroke="var(--brain-gap)" stroke-width="14" stroke-linejoin="round">${body}</g><g fill="${fill}">${body}</g><g fill="none" stroke="${C.ink}" stroke-opacity=".26" stroke-width="7" stroke-linecap="round">${folds.map((d) => `<path d="${d}"/>`).join('')}</g>${text ? `<text x="${text[1]}" y="${text[2]}" text-anchor="middle" fill="${text[3]}">${text[0]}</text>` : ''}</g>`;
};
export const fruitBrain = () => svg('30 -32 520 492', 'fruit-brain', 'A brain made of fruit-coloured lobes, named after what it holds: rules, memory, projects, playbooks and inbox.',
  `<g fill="var(--brain-gap)" stroke="var(--brain-gap)" stroke-width="14" stroke-linejoin="round"><path d="M296 34C308 -18 366 -28 396 -10C378 34 334 50 296 34Z"/></g>${LOBES.map(lobe).join('')}<path d="M292 40Q294 12 282 -8" fill="none" stroke="#7A3B1D" stroke-width="10" stroke-linecap="round"/><path d="M296 34C308 -18 366 -28 396 -10C378 34 334 50 296 34Z" fill="${C.lime}"/><path d="M304 30Q344 14 380 -4" fill="none" stroke="#0F6B2E" stroke-width="5" stroke-linecap="round"/>`);

/* ---- hero: say it once, every agent knows ---- */
const wire = (d, cls) => `<path class="wire" d="${d}"/><path class="spark ${cls}" pathLength="100" d="${d}"/>`;
const TICK = '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10.500l4 4 8-9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SAID = ['Keep replies short.', 'My shop sells bread, not cakes.', 'Show me before you publish.'];
const KNOW = ['Claude Code', 'Codex', 'Cursor', 'Gemini CLI', 'Copilot', 'Cloud agents'];
export const heroScene = () => `<div class="scene">
<div class="said"><h2>You say it once</h2><ul>${SAID.map((t, i) => `<li class="n${i}">${t}</li>`).join('')}</ul></div>
<svg class="wires" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">${[83, 150, 219].map((y, i) => wire(`M0 ${y}C50 ${y} 50 ${130 + i * 20} 100 ${130 + i * 20}`, `in n${i}`)).join('')}</svg>
${fruitBrain()}
<svg class="wires" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">${KNOW.map((_, i) => wire(`M0 150C50 150 50 ${31 + i * 47.6} 100 ${31 + i * 47.6}`, 'out')).join('')}</svg>
<div class="know"><h2>Every agent knows it</h2><ul>${KNOW.map((n) => `<li><i>${TICK}</i>${n}</li>`).join('')}</ul></div>
</div>`;

/* ---- levels ---- */
const tree = (x, y, s, leaf, fruits) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0C-5 -30 -6 -50 -7 -72H7C6 -50 5 -30 9 0Z" fill="#8A5230"/><path d="M0 -46L22 -66" stroke="#8A5230" stroke-width="7" stroke-linecap="round"/><g fill="${leaf}"><circle cx="-32" cy="-84" r="29"/><circle cx="32" cy="-84" r="29"/><circle cx="0" cy="-114" r="35"/><circle cx="0" cy="-82" r="30"/></g><path d="M-26 -122Q-18 -138 0 -140" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="6" stroke-linecap="round"/>${fruits.map(([fx, fy, c]) => `<circle cx="${fx}" cy="${fy}" r="9.500" fill="${c}"/><circle cx="${fx - 3}" cy="${fy - 3}" r="2.500" fill="#fff" fill-opacity=".7"/>`).join('')}</g>`;
const F5 = [[-36, -80, C.plum], [-6, -122, C.grape], [34, -92, C.tang], [8, -80, C.blue], [-18, -98, C.mango]];
const sky = (bg, ground, body) => `<rect width="360" height="200" fill="${bg}"/><path d="M0 158Q90 142 190 156T360 150V200H0Z" fill="${ground}"/>${body}`;
export const levelArt = {
  seed: () => svg('0 0 360 200', 'level-art', '', sky('#CDEFE7', '#8A5230', `<path d="M0 172Q100 160 200 172T360 168V200H0Z" fill="#6E3F23"/><ellipse cx="180" cy="178" rx="17" ry="12" fill="${C.mango}"/><path d="M180 168C178 140 182 120 180 96" fill="none" stroke="${C.lime}" stroke-width="8" stroke-linecap="round"/><path d="M180 112C150 112 134 96 132 70C162 70 180 84 180 112Z" fill="${C.lime}"/><path d="M180 98C182 68 200 54 230 54C230 84 210 98 180 98Z" fill="#3DD068"/><path d="M180 188Q170 194 158 194M184 188Q194 196 206 194" fill="none" stroke="#E7B88F" stroke-width="4" stroke-linecap="round"/><circle cx="304" cy="48" r="22" fill="${C.mango}"/>`)),
  tree: () => svg('0 0 360 200', 'level-art', '', sky('#FFE3C2', '#6BBF59', `<circle cx="64" cy="52" r="24" fill="#fff" fill-opacity=".75"/>${tree(180, 166, 1.04, C.lime, F5)}<path d="M266 168V140M258 140H292V124H258Z" fill="#fff" stroke="#8A5230" stroke-width="5" stroke-linejoin="round"/>`)),
  forest: () => svg('0 0 360 200', 'level-art', '', sky('#DCD0FF', '#4FA34A', `<circle cx="300" cy="44" r="20" fill="#fff"/><path d="M40 46q8-9 15 0q8-9 15 0M86 30q6-7 12 0q6-7 12 0" fill="none" stroke="#5B2FD6" stroke-width="4" stroke-linecap="round"/>${tree(70, 160, .74, '#1B8A3D', [[-30, -84, C.plum], [20, -96, C.mango]])}${tree(292, 160, .78, '#1B8A3D', [[-20, -92, C.blue], [30, -84, C.tang]])}${tree(182, 176, 1.02, C.lime, F5)}`)),
};

/* ---- what changes on the machine ---- */
export const changesMap = () => svg('0 0 640 470', 'map-art', 'Your laptop: one new folder called fruit-brain. Claude Code, Codex and your other agents each get one added line that points to it. A project you pick can get one short block.',
  `<path d="M14 418H626L604 452Q600 460 590 460H50Q40 460 36 452Z" class="base"/><rect x="52" y="10" width="536" height="408" rx="26" class="bezel"/><rect x="68" y="26" width="508" height="376" rx="14" class="screen"/>
<path d="M98 108V86Q98 76 108 76H164L180 94H264Q276 94 276 106V118H98Z" fill="#5B2FD6"/><g class="sheet"><rect x="112" y="60" width="56" height="70" rx="6" transform="rotate(-7 140 95)"/><rect x="160" y="54" width="56" height="76" rx="6"/><rect x="208" y="60" width="56" height="70" rx="6" transform="rotate(7 236 95)"/></g><path d="M172 72h32M172 84h24M124 80h28M220 80h28" class="ln"/><path d="M92 112H282L272 222Q271 234 259 234H115Q103 234 102 222Z" fill="${C.grape}"/><text x="187" y="172" text-anchor="middle" class="t-strong w">fruit-brain</text><text x="187" y="196" text-anchor="middle" class="w">one new folder</text>
${[['Claude Code', C.tang], ['Codex', C.kiwi], ['Other agents', C.blue]].map(([n, c], i) => { const y = 52 + i * 64; return `<path class="w1" d="M372 ${y + 26}C330 ${y + 26} 330 160 292 160"/><rect x="372" y="${y}" width="184" height="52" rx="16" class="box"/><circle cx="396" cy="${y + 26}" r="9" fill="${c}"/><text x="414" y="${y + 22}" class="t-strong s">${n}</text><text x="414" y="${y + 41}" class="t-add">+ 1 line</text>`; }).join('')}<path d="M302 150L290 160L302 170" class="w1"/>
<path d="M98 292V280Q98 270 108 270H160L174 284H536Q546 284 546 294V370Q546 382 534 382H110Q98 382 98 370Z" class="proj"/><text x="122" y="318" class="t-strong">A project you pick</text><text x="122" y="342" class="t-note">only if you want it</text><rect x="338" y="304" width="184" height="58" rx="12" class="box"/><path d="M354 320h60M354 348h44" class="ln"/><rect x="352" y="327" width="156" height="14" rx="5" fill="${C.tang}"/><text x="510" y="321" text-anchor="end" class="t-note s">+ 1 block</text>`);

/* ---- what an agent reads, and when: a cut fruit ---- */
export const readRings = () => svg('0 -30 380 410', 'rings-art', 'A fruit cut in half. The stone in the middle is always loaded, the flesh around it is notes opened when needed, the skin is maps and playbooks read last.',
  `<path d="M190 26Q188 6 200 -14" fill="none" stroke="#8A5230" stroke-width="11" stroke-linecap="round"/><path d="M198 10C214 -32 262 -34 286 -18C268 18 232 28 198 10Z" fill="${C.lime}"/>
<path d="M190 24C226 2 372 20 372 190C372 300 288 372 190 372C92 372 8 300 8 190C8 20 154 2 190 24Z" fill="${C.plum}"/><path d="M190 64C220 44 332 64 332 192C332 276 266 332 190 332C114 332 48 276 48 192C48 64 160 44 190 64Z" fill="#FFC46B"/><path d="M190 84C216 68 312 86 312 192C312 264 256 312 190 312C124 312 68 264 68 192C68 86 164 68 190 84Z" fill="#FFD68F"/>
${[[92, 150, -14], [262, 138, 12], [98, 236, 10], [256, 244, -10]].map(([x, y, r]) => `<g transform="rotate(${r} ${x + 14} ${y + 17})"><rect x="${x}" y="${y}" width="30" height="36" rx="5" fill="#fff"/><path d="M${x + 7} ${y + 11}h16M${x + 7} ${y + 19}h16M${x + 7} ${y + 27}h9" stroke="#B35400" stroke-width="3" stroke-linecap="round"/></g>`).join('')}
<path d="M190 122C232 122 254 156 254 198C254 242 226 272 190 272C154 272 126 242 126 198C126 156 148 122 190 122Z" fill="#7A3B1D"/><path d="M150 168Q156 146 176 138M222 248Q238 232 240 208" fill="none" stroke="#B4673C" stroke-width="6" stroke-linecap="round"/>
<text x="190" y="194" text-anchor="middle" class="core">Always</text><text x="190" y="216" text-anchor="middle" class="core">loaded</text><text x="190" y="108" text-anchor="middle" class="flesh">Notes</text><text x="190" y="355" text-anchor="middle" class="skin">Maps</text>`);

/* ---- cloud agents ---- */
const miniBrain = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${LOBES.map(({ fill, circles, shape }) => `<g fill="${fill}">${circles ? circles.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join('') : shape}</g>`).join('')}<path d="M296 34C308 -18 366 -28 396 -10C378 34 334 50 296 34Z" fill="${C.lime}"/></g>`;
export const cloudArt = {
  computer: () => svg('0 0 260 150', 'flow-art', '', `<rect x="46" y="8" width="168" height="112" rx="14" class="bezel"/><rect x="56" y="18" width="148" height="92" rx="7" class="screen"/><path d="M22 122H238L230 136Q228 140 222 140H38Q32 140 30 136Z" class="base"/>${miniBrain(82, 22, .168)}`),
  project: () => svg('0 0 260 150', 'flow-art', '', `<path d="M50 38V24Q50 14 60 14H106L120 28H200Q210 28 210 38V60H50Z" fill="#B35400"/><rect x="70" y="22" width="120" height="90" rx="8" class="paperish"/><path d="M84 42h70M84 56h92" class="ln"/><rect x="82" y="66" width="96" height="12" rx="5" fill="${C.grape}"/><path d="M40 84H220L212 130Q210 140 200 140H60Q50 140 48 130Z" fill="${C.tang}"/>`),
  cloud: () => svg('0 0 260 150', 'flow-art', '', `<path d="M76 128C44 128 28 108 32 86C36 66 54 58 68 60C72 30 98 12 128 14C158 16 176 36 180 56C208 52 230 68 230 94C230 116 212 128 190 128Z" fill="${C.kiwi}"/><path d="M62 78Q68 70 78 72M86 48Q96 30 116 28" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="6" stroke-linecap="round"/><ellipse cx="112" cy="80" rx="9" ry="12" fill="#fff"/><ellipse cx="148" cy="80" rx="9" ry="12" fill="#fff"/><circle cx="109" cy="82" r="5" fill="${C.ink}"/><circle cx="145" cy="82" r="5" fill="${C.ink}"/><path d="M116 102Q130 114 144 102" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`),
};
export const flowArrow = (out, back) => `<div class="flow-arrow"><span>${out}</span><svg viewBox="0 0 90 44" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 12H82M72 4L83 12L72 20" stroke="${C.grape}"/><path d="M84 34H8M18 26L7 34L18 42" stroke="${C.tang}"/></svg><span>${back}</span></div>`;
