import * as THREE from 'three';
import { siGithub, siInstagram, siX, siTryhackme, siGmail, siDotnet, siPython, siJavascript, siTypescript, siHtml5, siCss, siReact, siNodedotjs, siGit, siLinux, siVercel, siDocker, siMysql, siSqlite, siVite, siTailwindcss, siNextdotjs, siBootstrap, siGnubash, siCplusplus, siKalilinux } from 'simple-icons';
import { profile } from './profile.js';

/* ---------- Contenido ---------- */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const svg = (path) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${path}"/></svg>`;
const LINKEDIN = 'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z';
const ICON = { github: siGithub.path, instagram: siInstagram.path, x: siX.path, tryhackme: siTryhackme.path, email: siGmail.path, linkedin: LINKEDIN };
const LABEL = { github: 'GitHub', linkedin: 'LinkedIn', instagram: 'Instagram', x: 'X', tryhackme: 'TryHackMe', email: 'Email' };
const TECH = Object.fromEntries(Object.entries({
  '.net': siDotnet, python: siPython, javascript: siJavascript, js: siJavascript, typescript: siTypescript, html: siHtml5, html5: siHtml5, css: siCss, css3: siCss,
  react: siReact, node: siNodedotjs, nodejs: siNodedotjs, git: siGit, linux: siLinux, vercel: siVercel, docker: siDocker, mysql: siMysql, sqlite: siSqlite,
  vite: siVite, tailwind: siTailwindcss, next: siNextdotjs, bootstrap: siBootstrap, bash: siGnubash, 'c++': siCplusplus, kali: siKalilinux,
}).map(([k, v]) => [k, v.path]));
const chip = (t) => `<span class="chip">${TECH[t.toLowerCase()] ? svg(TECH[t.toLowerCase()]) : '<b>›</b>'}${esc(t)}</span>`;
const todo = (what) => `<span class="todo">por completar: ${what}</span>`;
const val = (v) => (v ? esc(v) : null);

document.title = `${profile.name}`;
$('name').textContent = $('name').dataset.t = profile.name.toUpperCase();
$('meta').innerHTML = `${esc(profile.age)} años <i>/</i> ${esc(profile.city)}`;
$('foot').textContent = profile.footer;

$('socials').innerHTML = Object.entries(profile.socials).filter(([, v]) => v).map(([k, v]) =>
  `<a href="${esc(k === 'email' ? 'mailto:' + v : v)}" target="_blank" rel="noopener noreferrer" aria-label="${LABEL[k]}" title="${LABEL[k]}">${svg(ICON[k])}<span>${LABEL[k]}</span></a>`).join('');

$('photo').innerHTML = profile.photo ? `<img src="${esc(profile.photo)}" alt="Foto de ${esc(profile.name)}">` : '<span>TU FOTO<br>AQUÍ</span>';
$('bio').innerHTML = profile.bio.map((b) => `<li>${esc(b)}</li>`).join('');
const row = (label, html) => `<div class="field"><dt>${label}</dt><dd>${html}</dd></div>`;
$('facts').innerHTML =
  row('Curso', val(profile.course) ?? todo('curso actual')) +
  row('Ámbitos', profile.fields.length ? profile.fields.map(chip).join('') : todo('ámbitos de programación')) +
  row('Habilidades', profile.skills.length ? profile.skills.map(chip).join('') : todo('habilidades')) +
  row('Aprendiendo', val(profile.learning) ?? todo('qué estás aprendiendo'));

$('projects').innerHTML = profile.projects.map((p) => `
  <article class="card">
    ${p.logo ? `<img src="${esc(p.logo)}" alt="Logo de ${esc(p.name)}" loading="lazy">` : ''}
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.description)}</p>
    <div class="tech">${p.tech.map(chip).join('')}</div>
    <div class="actions">
      ${p.url ? `<a class="btn" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Ver proyecto</a>` : ''}
      ${p.repo ? `<a class="btn ghost" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">${svg(siGithub.path)}Repositorio</a>` : ''}
    </div>
  </article>`).join('');

// Aparición suave al hacer scroll (solo opacity/transform: barato).
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

/* ---------- Escena 3D ---------- */
const canvas = $('bg');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050304);
scene.fog = new THREE.FogExp2(0x050304, 0.022);
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
camera.position.set(0, 6, 22);

const PURPLE = 0xff1e3c, PINK = 0xff6a3d;
const city = new THREE.Group();
scene.add(city);

// Ciudad de edificios en wireframe
const boxGeo = new THREE.BoxGeometry(1, 1, 1);
const fill = new THREE.MeshBasicMaterial({ color: 0x0d0407 });
const edgeGeo = new THREE.EdgesGeometry(boxGeo);
for (let i = 0; i < 260; i++) {
  const x = (Math.random() - 0.5) * 120, z = -Math.random() * 110 + 15;
  if (Math.abs(x) < 5) continue; // calle central libre
  const h = 2 + Math.random() ** 2 * 26, w = 1.5 + Math.random() * 3;
  const b = new THREE.Group();
  b.add(new THREE.Mesh(boxGeo, fill));
  b.add(new THREE.LineSegments(edgeGeo, new THREE.LineBasicMaterial({ color: Math.random() < 0.15 ? PINK : PURPLE })));
  b.scale.set(w, h, w);
  b.position.set(x, h / 2, z);
  city.add(b);
}
city.add(Object.assign(new THREE.GridHelper(240, 120, PURPLE, 0x5c0a14), { position: new THREE.Vector3(0, 0.01, -40) }));

// Núcleo flotante (icosaedro) + anillos
const core = new THREE.Mesh(new THREE.IcosahedronGeometry(3, 1), new THREE.MeshBasicMaterial({ color: PINK, wireframe: true }));
core.position.set(0, 9, -4);
const rings = [4.5, 6].map((r, i) => {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 8, 96), new THREE.MeshBasicMaterial({ color: PURPLE }));
  m.rotation.x = Math.PI / 2 + i * 0.5;
  core.add(m);
  return m;
});
scene.add(core);

// Datos que suben (partículas)
const N = 900, pos = new Float32Array(N * 3);
for (let i = 0; i < N; i++) pos.set([(Math.random() - 0.5) * 100, Math.random() * 40, -Math.random() * 100 + 15], i * 3);
const pg = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3));
scene.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: PINK, size: 0.12, transparent: true, opacity: 0.8 })));

// Parallax con mouse + scroll
let mx = 0, my = 0;
addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
const resize = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
addEventListener('resize', resize); resize();

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const t = clock.getElapsedTime();
  const scroll = scrollY / Math.max(1, document.body.scrollHeight - innerHeight);
  camera.position.x += (mx * 8 - camera.position.x) * 0.04;
  camera.position.y += (6 + scroll * 6 - my * 3 - camera.position.y) * 0.04;
  camera.position.z = 22 - scroll * 45;
  camera.lookAt(0, 7, camera.position.z - 30);
  core.rotation.y = t * 0.4; core.rotation.x = t * 0.2;
  rings.forEach((r, i) => (r.rotation.z = t * (0.5 + i * 0.3)));
  const a = pg.attributes.position;
  for (let i = 0; i < N; i++) { const y = a.getY(i) + 0.03; a.setY(i, y > 40 ? 0 : y); }
  a.needsUpdate = true;
  renderer.render(scene, camera);
});
