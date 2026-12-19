const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const EMAIL = 'hello@wisdomshub.dev';

const views = [
  ['home', 'Home', '⌂', '1'], ['about', 'About', '☺', '2'], ['projects', 'Projects', '▤', '3'],
  ['skills', 'Skills', '</>', '4'], ['experience', 'Experience', '▦', '5'], ['contact', 'Contact', '✉', '6']
];
const stack = ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'PostgreSQL', 'MongoDB', 'Git', 'Docker', 'Figma'];
const projects = [
  { n: 'Fintrack', d: 'Financial analytics dashboard for modern teams and individuals.', t: ['Next.js', 'TypeScript', 'Tailwind'], c: 'Dashboards', h: ['#1b1f4a', '#3a4bd8'], case: true },
  { n: 'Shop.co', d: 'E-commerce platform with seamless checkout and product discovery.', t: ['Next.js', 'TypeScript', 'Stripe'], c: 'E-commerce', h: ['#d9d9e0', '#8a8a9a'] },
  { n: 'TaskFlow', d: 'Collaborative task management app for productive teams.', t: ['React', 'TypeScript', 'Firebase'], c: 'Web Apps', h: ['#1d1d2b', '#d9a441'] },
  { n: 'Weatherly', d: 'Beautiful weather app with real-time forecast and interactive maps.', t: ['React', 'API', 'Tailwind'], c: 'Tools', h: ['#2c3e5c', '#7ba2c9'] }
];
const skills = {
  Frontend: [['React', 5], ['Next.js', 4], ['TypeScript', 4], ['Tailwind CSS', 5], ['HTML', 5], ['CSS', 5], ['JavaScript', 5]],
  Backend: [['Node.js', 4], ['Express.js', 3], ['PostgreSQL', 3], ['MongoDB', 3]],
  'Tools & Others': [['Git', 4], ['GitHub', 4], ['Docker', 3], ['Figma', 4], ['VS Code', 5], ['Postman', 4]]
};
const jobs = [
  ['Frontend Developer', 'Freelance', 'Building modern, responsive web applications for clients across different industries.'],
  ['Frontend Developer', 'Open Source Contributor', 'Contributed to various open source projects and collaborated with amazing developers.'],
  ['Web Developer', 'Personal Projects', 'Building and shipping projects that solve real-world problems and improve my skills.']
];
const caseTabs = {
  Overview: 'Fintrack provides a modern, real-time dashboard that helps users track income, expenses, subscriptions and budgets with clear visualizations and smart insights.',
  'The Problem': 'People juggle several accounts and apps, so a clear picture of their finances is hard to get and slow to keep current.',
  Solution: 'One dashboard that pulls accounts together, flags unusual spending and lets users set budgets and alerts.',
  'Key Features': 'Real-time insights, smart budgeting with alerts, and export reports as PDF or CSV.',
  'Tech Stack': 'Next.js, TypeScript, Tailwind, Recharts and PostgreSQL.',
  Outcome: 'Built to help users make better financial decisions with clarity and confidence.'
};

/* ---------- render ---------- */
$('#nav').innerHTML = views.map(([id, label, icon]) => `<a href="#${id}" data-id="${id}"><span aria-hidden="true">${icon}</span>${label}</a>`).join('');
$('#stack').innerHTML = stack.map(s => `<span class="chip">${s}</span>`).join('');

const projCard = p => `<article class="card proj">
  <div class="shot" style="--h1:${p.h[0]};--h2:${p.h[1]}"></div>
  <div class="body"><h4>${p.n}</h4><p>${p.d}</p>
  <div class="chips">${p.t.map(t => `<span class="chip">${t}</span>`).join('')}</div>
  <a class="link" href="${p.case ? 'https://fintrack-tau-ashen.vercel.app' : '#projects'}" ${p.case ? 'target="_blank" rel="noopener"' : ''}>${p.case ? 'Open live demo' : 'View project'}</a></div></article>`;
$('#featured').innerHTML = projects.slice(0, 3).map(projCard).join('');

const cats = ['All', ...new Set(projects.map(p => p.c))];
$('#filters').innerHTML = cats.map((c, i) => `<button class="${i ? '' : 'on'}" data-c="${c}">${c}</button>`).join('');
const drawProjects = c => $('#projectGrid').innerHTML = projects.filter(p => c === 'All' || p.c === c).map(projCard).join('');
drawProjects('All');
$('#filters').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#filters button').forEach(x => x.classList.toggle('on', x === b));
  drawProjects(b.dataset.c);
};

$('#skillGrid').innerHTML = Object.entries(skills).map(([g, list]) => `<div class="card"><h3>${g}</h3>${list.map(([n, l]) =>
  `<div class="skill"><span>${n}</span><span class="bar" aria-label="${l} of 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= l ? 'f' : ''}"></i>`).join('')}</span></div>`).join('')}</div>`).join('');

$('#timeline').innerHTML = jobs.map(([r, c, d]) => `<li class="card"><div class="between"><h3>${r}</h3><span class="chip">Present</span></div><p><strong>${c}</strong></p><p>${d}</p></li>`).join('');

$('#caseTabs').innerHTML = Object.keys(caseTabs).map((k, i) => `<button class="${i ? '' : 'on'}">${k}</button>`).join('');
const setCase = k => $('#caseBody').innerHTML = `<h3>${k}</h3><p>${caseTabs[k]}</p>`;
setCase('Overview');
$('#caseTabs').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#caseTabs button').forEach(x => x.classList.toggle('on', x === b));
  setCase(b.textContent);
};

/* ---------- routing ---------- */
const ids = [...views.map(v => v[0]), 'case'];
function route() {
  const id = ids.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
  $$('.view').forEach(v => v.classList.toggle('active', v.id === 'v-' + id));
  $$('#nav a').forEach(a => {
    const active = a.dataset.id === (id === 'case' ? 'projects' : id);
    a.classList.toggle('on', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  scrollTo(0, 0);
}
addEventListener('hashchange', route); route();

/* ---------- toast, copy ---------- */
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.remove('show'), 1800);
}
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    toast('Email copied');
  } catch {
    const input = document.createElement('textarea');
    input.value = EMAIL;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand('copy');
      toast('Email copied');
    } catch {
      toast(EMAIL);
    } finally {
      input.remove();
    }
  }
}
$$('[data-copy]').forEach(b => b.onclick = copyEmail);

/* ---------- theme ---------- */
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  $('#themeLabel').textContent = t === 'dark' ? 'Dark' : 'Light';
  try { localStorage.setItem('theme', t); } catch {}
}
try { setTheme(localStorage.getItem('theme') || 'dark'); } catch { setTheme('dark'); }
const toggleTheme = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
$('#themeBtn').onclick = toggleTheme;

/* ---------- forms ---------- */
$('#ctaSend').onclick = () => {
  const v = $('#ctaEmail').value.trim();
  if (!v) return toast('Enter your email address first');
  location.href = `mailto:${EMAIL}?subject=Hello&body=${encodeURIComponent('Reply to: ' + v)}`;
};
$('#form').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Message from ' + f.get('name'))}&body=${encodeURIComponent(f.get('msg') + '\n\n' + f.get('email'))}`;
  $('#formNote').textContent = 'Opening your email app to send the message.';
};

/* ---------- command palette ---------- */
const cmds = [
  ...views.map(([id, label, , key]) => ({ g: 'Navigation', l: 'Go to ' + label, k: '⌘ ' + key, run: () => location.hash = id })),
  { g: 'Actions', l: 'Toggle theme', k: '', run: toggleTheme },
  { g: 'Actions', l: 'Copy email address', k: '', run: copyEmail },
  { g: 'Actions', l: 'Download CV', k: '', run: () => toast('Add your CV file and link it here') }
];
let shown = [], sel = 0;
function drawPal() {
  const q = $('#palInput').value.toLowerCase();
  shown = cmds.filter(c => c.l.toLowerCase().includes(q));
  sel = Math.min(sel, Math.max(shown.length - 1, 0));
  let last = '', html = '';
  shown.forEach((c, i) => {
    if (c.g !== last) { html += `<li class="grp">${c.g}</li>`; last = c.g; }
    html += `<li data-i="${i}" class="${i === sel ? 'sel' : ''}"><span>${c.l}</span><kbd>${c.k}</kbd></li>`;
  });
  $('#palList').innerHTML = html || '<li class="grp">No matching commands</li>';
}
const openPal = () => { $('#pal').hidden = false; $('#palInput').value = ''; sel = 0; drawPal(); $('#palInput').focus(); };
const closePal = () => $('#pal').hidden = true;
const runCmd = i => { const c = shown[i]; if (c) { closePal(); c.run(); } };
$('#openPalette').onclick = openPal;
$('#palInput').oninput = () => { sel = 0; drawPal(); };
$('#palList').onclick = e => { const li = e.target.closest('[data-i]'); if (li) runCmd(+li.dataset.i); };
$('#pal').onclick = e => { if (e.target.id === 'pal') closePal(); };
document.addEventListener('keydown', e => {
  const open = !$('#pal').hidden;
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open ? closePal() : openPal(); return; }
  if (!open) return;
  if (e.key === 'Escape') closePal();
  else if (shown.length && e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % shown.length; drawPal(); }
  else if (shown.length && e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + shown.length) % shown.length; drawPal(); }
  else if (e.key === 'Enter') { e.preventDefault(); runCmd(sel); }
});
