// Fruit Brain: theme, copy buttons, mobile menu, install picker. Vanilla JS, no dependencies.
import { installPrompt } from './prompt-core.mjs';

const $ = (s, el = document) => el.querySelector(s);

/* Theme */
const themeBtn = $('#theme');
const currentTheme = () => document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
function paintThemeBtn() {
  if (!themeBtn) return;
  const dark = currentTheme() === 'dark';
  themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  themeBtn.setAttribute('aria-pressed', String(dark));
  // The browser bar follows the button, not only the system setting.
  if (document.documentElement.dataset.theme) for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.content = dark ? '#0B0B0D' : '#F3F3F6';
}
themeBtn?.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch {}
  paintThemeBtn();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paintThemeBtn);
paintThemeBtn();

/* Copy */
const live = $('#live');
const announce = (msg) => { if (live) { live.textContent = ''; setTimeout(() => (live.textContent = msg), 30); } };
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch {}
    ta.remove(); return ok;
  }
}
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-copy]');
  if (!btn) return;
  const el = $(btn.dataset.copy);
  const ok = await copyText(el ? el.textContent : '');
  const label = btn.dataset.label || btn.textContent;
  btn.dataset.label = label;
  btn.textContent = ok ? 'Copied' : 'Copy failed';
  btn.classList.toggle('copied', ok);
  announce(ok ? 'Copied to clipboard' : 'Copy failed. Select the text and copy it by hand.');
  setTimeout(() => { btn.textContent = label; btn.classList.remove('copied'); }, 1600);
});

/* Mobile menu */
const menuBtn = $('#menu'), navEl = $('#side');
if (menuBtn && navEl) {
  const set = (open) => {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
  navEl.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !document.body.classList.contains('menu-open')) return;
    if (navEl.contains(document.activeElement)) menuBtn.focus();
    set(false);
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.top, .side')) set(false); });
  matchMedia('(min-width: 861px)').addEventListener('change', () => set(false));
}

/* Install picker */
const form = $('#picker');
if (form) {
  const out = $('#out-install');
  const note = $('#picker-note');
  const paint = () => {
    const data = new FormData(form);
    const where = data.get('where') || 'computer';
    const cloud = where === 'cloud';
    for (const name of ['level', 'skills']) {
      for (const input of form.querySelectorAll(`input[name="${name}"]`)) input.disabled = cloud;
    }
    form.classList.toggle('is-cloud', cloud);
    out.textContent = installPrompt({ level: data.get('level') || 'tree', where, skills: data.get('skills') || 'no' });
    if (note) note.textContent = cloud
      ? 'Paste this into your cloud agent, inside the repository. It adds a short block to AGENTS.md, a place for notes in MEMORY.md and, if missing, a one-line CLAUDE.md.'
      : 'Paste this into the agent you use most. It finds your other agents and wires them too.';
  };
  form.addEventListener('change', paint);
  form.addEventListener('submit', (e) => e.preventDefault());
  // Coming back to the page restores the picked options after this script ran: write the prompt again.
  addEventListener('pageshow', () => { paint(); setTimeout(paint, 0); });
  paint();
}
