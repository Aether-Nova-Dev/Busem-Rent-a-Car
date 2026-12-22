import '@fontsource-variable/figtree';
import '@fontsource-variable/bricolage-grotesque';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import en from './i18n/en.json';

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

// Language: Turkish is the source text in the HTML; English comes from en.json.
const tr = {};
const langButton = document.querySelector('.lang');
function setLang(lang) {
  root.lang = lang;
  for (const el of document.querySelectorAll('[data-i18n]')) {
    const k = el.dataset.i18n;
    tr[k] ??= el.textContent;
    el.textContent = lang === 'en' ? en[k] ?? tr[k] : tr[k];
  }
  for (const attr of ['aria', 'title', 'content', 'alt']) {
    const name = attr === 'aria' ? 'aria-label' : attr;
    for (const el of document.querySelectorAll(`[data-i18n-${attr}]`)) {
      const k = el.dataset[`i18n${attr[0].toUpperCase()}${attr.slice(1)}`];
      tr[k] ??= el.getAttribute(name);
      el.setAttribute(name, lang === 'en' ? en[k] : tr[k]);
    }
  }
  tr.title ??= document.title;
  document.title = lang === 'en' ? en.title : tr.title;
  langButton.textContent = lang === 'en' ? 'TR' : 'EN';
  langButton.lang = lang === 'en' ? 'tr' : 'en';
  langButton.setAttribute('aria-label', lang === 'en' ? 'Türkçeye geç' : 'Switch to English');
  localStorage.setItem('lang', lang);
}
langButton.addEventListener('click', () => {
  setLang(root.lang === 'en' ? 'tr' : 'en');
  ScrollTrigger.refresh();
});
if (localStorage.getItem('lang') === 'en') setLang('en');

if (!reduce) {
  gsap.from(['.title span', '.opening .context', '.opening .actions'], {
    y: 28, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.09, delay: 0.1,
  });
}

// Where the camera looks in the 360° photo for each scene (radians; x/z in metres from the photo spot).
const keys = {
  // Calibrated against a full sweep of both photos; panels sit over the calm part of each view.
  intro: { yaw: -2.35, pitch: 0.1, x: 0, z: 1.5 },
  opening: { yaw: -1.95, pitch: -0.02, x: 0, z: 0 }, // sunset and old-town skyline, sun to the right
  clue: { yaw: -0.6, pitch: -0.06, x: 0.6, z: -0.4 }, // quay, bollard and people on the left
  difference: { yaw: 1.3, pitch: -0.03, x: -0.4, z: 0.3 }, // red villa by day, lit promenade by night
  contact: { yaw: 0.79, pitch: -0.05, x: 0, z: 0 }, // promenade lights in rows
};

async function startScene() {
  if (!document.createElement('canvas').getContext('webgl2')) return root.classList.add('no-webgl');
  let view;
  try {
    const { createScene } = await import('./scene.js');
    view = await createScene(document.querySelector('.stage'));
  } catch {
    return root.classList.add('no-webgl');
  }

  const state = { ...keys.intro, night: 0 };
  const bar = document.querySelector('.bar');
  const diff = document.querySelector('.difference');
  let overFlat = false;

  function sync() {
    view.apply(state);
    diff.style.setProperty('--dusk', state.night.toFixed(3));
    bar.classList.toggle('on-dark', state.night > 0.3 && !overFlat);
    bar.classList.toggle('solid', overFlat);
  }
  sync();  root.classList.add('ready');

  for (const sec of document.querySelectorAll('[data-scene]')) {
    ScrollTrigger.create({
      trigger: sec, start: 'top 55%', end: 'bottom 55%',
      onToggle: (self) => self.isActive && gsap.to(state, {
        ...keys[sec.dataset.scene], duration: reduce ? 0 : 1.6, ease: 'power3.inOut', overwrite: 'auto', onUpdate: sync,
      }),
    });
  }

  gsap.fromTo(state, { night: 0 }, {
    night: 1, ease: 'none', immediateRender: false, onUpdate: sync,
    scrollTrigger: { trigger: diff, start: 'top 40%', end: 'bottom 70%', scrub: reduce ? true : 0.5 },
  });

  // Once a paper block reaches the header, the header turns solid (and covers the strip above),
  // so the photo is hidden and drawing can stop.
  for (const flat of document.querySelectorAll('.flat')) {
    ScrollTrigger.create({
      trigger: flat, start: () => `top ${bar.offsetHeight}px`, end: 'bottom bottom',
      onToggle: (self) => { overFlat = self.isActive; view.setPaused(overFlat); sync(); },
    });
  }
}

// 360° spin from real video frames listed in spin/frames.json; until then the placeholder stays.
const SPIN = `${import.meta.env.BASE_URL}spin/`;
async function startSpin() {
  let frames;
  try {
    frames = await (await fetch(`${SPIN}frames.json`)).json();
  } catch {
    return;
  }
  if (!Array.isArray(frames) || !frames.length) return;
  const box = document.querySelector('.spin');
  const img = box.querySelector('img');
  const input = box.querySelector('input');
  const pics = frames.map((f) => Object.assign(new Image(), { src: `${SPIN}${f}` }));
  const n = frames.length;
  let offset = 0;
  let scrolled = 0;
  const show = () => {
    const i = (((Math.round(offset + scrolled)) % n) + n) % n;
    input.value = i;
    img.src = pics[i].src;
  };
  img.hidden = false;
  img.draggable = false;
  box.querySelector('.ph').hidden = true;
  input.max = n - 1;
  input.disabled = false;
  show();

  input.addEventListener('input', () => { offset = +input.value - scrolled; show(); });
  let lastX = null;
  img.addEventListener('pointerdown', (e) => { lastX = e.clientX; img.setPointerCapture(e.pointerId); });
  img.addEventListener('pointermove', (e) => {
    if (lastX === null) return;
    offset -= (e.clientX - lastX) / 10;
    lastX = e.clientX;
    show();
  });
  for (const t of ['pointerup', 'pointercancel']) img.addEventListener(t, () => { lastX = null; });
  ScrollTrigger.create({
    trigger: box, start: 'top bottom', end: 'bottom top',
    onUpdate: (self) => { scrolled = self.progress * (n - 1); show(); },
  });
}

startScene();
startSpin();
