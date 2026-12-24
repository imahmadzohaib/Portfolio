'use strict';

/* Mobile menu */
const menuBtn = document.querySelector('.menu-bar');
const menuPage = document.querySelector('.menuPage');
const backBtn = document.querySelector('.back-btn');

function setMenu(open) {
  if (!menuPage) return;
  menuPage.classList.toggle('open', open);
  if (menuBtn) menuBtn.setAttribute('aria-expanded', String(open));
}
if (menuBtn) menuBtn.addEventListener('click', () =>
  setMenu(!menuPage.classList.contains('open')));
if (backBtn) backBtn.addEventListener('click', () => setMenu(false));
document.querySelectorAll('.back-btn2').forEach((link) =>
  link.addEventListener('click', () => setMenu(false)));

/* Header shadow on scroll */
const mainHead = document.querySelector('.main-head');
if (mainHead) {
  const onScroll = () => mainHead.classList.toggle('scrolled', window.scrollY >= 50);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* Footer year */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ============================================================
   Featured Projects — filter + detail modal.
   Cards are static HTML (crawlable); this data only powers the modal.
   ============================================================ */
const codeIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>';
const liveIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';

const PROJECTS=[
  {id:'finance',title:'Finance App',category:'web',badge:'Full Stack',image:'/assets/images/projects/finance.webp',
   tech:['Nuxt 4','Nuxt UI','Supabase','Tailwind 4','Zod'],
   overview:'A full-stack personal-finance app built on Nuxt 4 and Supabase. Users track income, expenses, savings and investments through a responsive dashboard with real authentication and a live database.',
   features:['Passwordless magic-link auth','Income / expense / savings / investment tracking','Categorized expenses (food, housing, car…)','Period-over-period trend comparison','Full CRUD with instant UI updates','Light & dark mode','Profile avatars via Supabase Storage','Faker-seeded ~2 years of demo data'],
   github:'https://github.com/imahmadzohaib/Finance-App',live:'https://finance-app-alpha-flax.vercel.app/'},

  {id:'dashboard',title:'Nuxt Dashboard',category:'web',image:'/assets/images/projects/dashboard.webp',
   tech:['Nuxt 4','Vue 3','Nuxt UI','Tailwind 4','Chart.js','FullCalendar'],
   overview:'A polished admin-dashboard UI built with Nuxt 4 and Nuxt UI. Ships a full analytics page and an interactive calendar with a collapsible sidebar and light/dark theming. (Front-end prototype — data is currently hard-coded, backend planned.)',
   features:['Analytics: multi-series traffic line chart','KPI stat cards with mini charts','Traffic-by-channel & device breakdown','Top-pages ranking','Interactive month calendar (FullCalendar)','Drag-friendly events + “New Event” dialog','Collapsible sidebar & sticky top bar','Fully responsive, light/dark themes'],
   github:'https://github.com/imahmadzohaib/dashboard',live:'https://dashboard-imahmadzohaib.netlify.app'},

  {id:'medical',title:'Medical Dashboard — Ember',category:'web',image:'/assets/images/projects/medical.webp',
   tech:['Nuxt 4','shadcn-vue','Unovis','Tailwind 4','TypeScript'],
   overview:'A hospital/clinic admin dashboard built with Nuxt 4 and shadcn-vue. A UI-first prototype with three fully built pages visualising patient flow, occupancy and revenue. (Sample data is fictitious; backend planned.)',
   features:['Dashboard: daily KPI cards','24-hour patient vitals monitor','Bed-occupancy rings & department workload','Analytics: page-views trend + revenue bars','Top pages / top countries tables','Patient Overview master–detail view','Filter patients by status','Demographics, medications & appointments'],
   github:'https://github.com/imahmadzohaib/medical-dashboard',live:'https://medical-dashboard-two-beta.vercel.app/'},

  {id:'recipe',title:'Recipe App',category:'frontend',image:'/assets/images/projects/recipe.webp',
   tech:['Vanilla JS','Vite','TheMealDB API','CSS3'],
   overview:'A fast, framework-free recipe search app built with vanilla JavaScript and Vite, pulling live data from TheMealDB. Focused on snappy search, polished loading states and accessibility.',
   features:['Instant search across TheMealDB','Quick-search category chips','Responsive 1–4 column card grid','Detail modal with ingredient checklist + steps','Auto “Watch tutorial” (YouTube) + source links','Shimmer skeleton loaders','Empty & error states','Full keyboard nav + reduced-motion support'],
   github:'https://github.com/imahmadzohaib/Recipe-App',live:'https://imahmadzohaib.github.io/Recipe-App'},

  {id:'portfolio',title:'Portfolio',category:'frontend',image:'/assets/images/projects/portfolio.webp',
   tech:['HTML5','CSS3','JavaScript'],
   overview:'A responsive personal portfolio built from scratch with HTML, CSS and vanilla JavaScript — featuring a filterable project gallery, detail modals, a mobile slide-in menu, and skills/experience/education/contact sections.',
   features:['Responsive layout (mobile → desktop)','Project filtering by category','Project detail modals','Mobile slide-in navigation','Skills, experience & education sections','Contact form'],
   github:'https://github.com/imahmadzohaib/AhmadZohaib',live:'https://ahmadzohaib.vercel.app/'},

  {id:'wordgame',title:'Word Guessing Game',category:'technical',image:'/assets/images/projects/wordguess.webp',
   tech:['C++ (C++11)','File I/O','HTML/JS demo'],
   overview:'A console word-search puzzle written in C++ for a Programming Fundamentals course. A random word is hidden in a 10×10 grid; the player has three attempts (with an optional hint) to find it. Includes a browser re-creation for a quick live demo.',
   features:['Randomized 10×10 grid each round','Word placed horizontally / vertically / diagonally','Three attempts with feedback','Hint reveals the word length','+5 points per word found','Persistent top-3 leaderboard file','External, editable word bank','Input validation & replay'],
   github:'https://github.com/imahmadzohaib/Word-Guessing-Game',live:'https://imahmadzohaib.github.io/Word-Guessing-Game/'},

  {id:'university',title:'University Course Registration',category:'technical',image:'/assets/images/projects/course.webp',
   tech:['C++11','Hash Map','BST','Priority Queue','Linked List'],
   overview:'A CLI course-registration engine in modern C++ that models seats, waitlists, timetable clashes and reporting — each subsystem paired with the data structure best suited to it (BST, priority queue and linked list all implemented from scratch).',
   features:['Add students/courses with duplicate protection','Register / drop with seat-capacity limits','Auto-waitlist with automatic promotion','Timetable clash prevention','Seniority-based priority promotion','Sorted listings via BST in-order traversal','Feedback ratings + popularity report','Export catalog to CSV & JSON'],
   github:'https://github.com/imahmadzohaib/University-Course-Registration-System',live:'https://imahmadzohaib.github.io/University-Course-Registration-System/'},

  {id:'farm',title:'Farm Management',category:'technical',
   tech:['C++17','OOP','Makefile / CMake'],
   overview:'A console application that keeps the day-to-day records of a working farm across livestock, fields, stock and staff — doubling as a showcase of object-oriented design in C++17 (inheritance, polymorphism, templates, RAII).',
   features:['Four sections: Animals, Crops, Inventory, Staff','Full CRUD with unique, sorted IDs','Twelve record types','Consolidated report with totals & low-stock alerts','File persistence (.dat) with defensive loading','Robust input validation','No memory leaks (CI-verified)','Template Method + Abstract Factory patterns'],
   github:'https://github.com/imahmadzohaib/Farm-Management',live:''},
];
const projectOverlay = document.getElementById('projectOverlay');
const projectModal = document.getElementById('projectModal');
let lastFocused = null;

/* Filter tabs */
document.querySelectorAll('.project-types-item').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.project-types-item').forEach((t) => {
      t.classList.remove('visited');
      t.setAttribute('aria-pressed', 'false');
    });
    tab.classList.add('visited');
    tab.setAttribute('aria-pressed', 'true');
    const f = tab.dataset.filter;
    document.querySelectorAll('.project-item').forEach((card) => {
      card.hidden = !(f === 'all' || card.dataset.cat === f);
    });
  });
});

/* Read More -> detail modal */
document.querySelectorAll('.read-more').forEach((btn) =>
  btn.addEventListener('click', () => openModal(btn.dataset.id, btn)));

function openModal(id, trigger) {
  if (!projectOverlay || !projectModal) return;
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  lastFocused = trigger || document.activeElement;
  const liveBtn = p.live
    ? `<a class="btn btn-live" href="${p.live}" target="_blank" rel="noopener noreferrer">${liveIcon} Live Demo</a>`
    : `<span class="btn btn-disabled">${liveIcon} Demo coming soon</span>`;
  const codeBtn = p.github
    ? `<a class="btn btn-code" href="${p.github}" target="_blank" rel="noopener noreferrer">${codeIcon} View Code</a>`
    : `<span class="btn btn-disabled">${codeIcon} Link coming soon</span>`;
  const hero = p.image
    ? `<div class="modal-hero"><img src="${p.image}" alt="${p.title} screenshot" width="800" height="450" decoding="async"></div>`
    : '';
  projectModal.innerHTML = `
    <button type="button" class="modal-close" aria-label="Close">&times;</button>
    ${hero}
    <div class="modal-head"><h3 id="modal-title">${p.title}</h3>${p.badge ? `<span class="badge-lg">${p.badge}</span>` : ''}</div>
    <p class="overview">${p.overview}</p>
    <h4>Tech Stack</h4>
    <div class="tags">${p.tech.map((t) => `<span>${t}</span>`).join('')}</div>
    <h4>Key Features</h4>
    <ul class="feature-list">${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
    <div class="modal-actions">${codeBtn}${liveBtn}</div>`;
  projectOverlay.hidden = false;
  projectOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  const closeBtn = projectModal.querySelector('.modal-close');
  closeBtn.addEventListener('click', closeModal);
  closeBtn.focus();
}

function closeModal() {
  if (!projectOverlay) return;
  projectOverlay.classList.remove('open');
  projectOverlay.hidden = true;
  document.body.style.overflow = '';
  if (lastFocused) lastFocused.focus();
}

if (projectOverlay) {
  projectOverlay.addEventListener('click', (e) => {
    if (e.target === projectOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectOverlay.classList.contains('open')) closeModal();
  });
}

/* Contact form -> opens the visitor's email app, prefilled */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`);
    const body = encodeURIComponent(
      `${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`);
    window.location.href =
      `mailto:imahmadzohaib@gmail.com?subject=${subject}&body=${body}`;
  });
}

/* ============================================================
   Clean section URLs: /skills instead of /#skills
   Anchors stay in the HTML for crawlers and no-JS visitors.
   With JS, navigation smooth-scrolls and the address bar shows
   only the section name. Vercel rewrites those paths to index.html
   (see vercel.json) and the canonical tag keeps "/" as the one
   indexable URL, so there is no duplicate-content issue.
   ============================================================ */
const SECTIONS = ['home', 'skills', 'projects', 'experience', 'education', 'contact'];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function sectionFromLocation() {
  const path = window.location.pathname.replace(/^\/|\/$/g, '');
  if (SECTIONS.includes(path)) return path;
  const hash = window.location.hash.replace('#', '');
  return SECTIONS.includes(hash) ? hash : null;
}

function scrollToSection(id, smooth) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: smooth && !reduceMotion ? 'smooth' : 'auto' });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href').slice(1);
    if (!SECTIONS.includes(id)) return;
    e.preventDefault();
    scrollToSection(id, true);
    history.pushState({ section: id }, '', id === 'home' ? '/' : `/${id}`);
  });
});

window.addEventListener('popstate', () => {
  const id = sectionFromLocation() || 'home';
  scrollToSection(id, true);
});

/* Direct visit to /skills (or an old /#skills link): land on the section
   and normalise the address bar to the clean path. */
const initialSection = sectionFromLocation();
if (initialSection && initialSection !== 'home') {
  history.replaceState({ section: initialSection }, '', `/${initialSection}`);
  requestAnimationFrame(() => scrollToSection(initialSection, false));
} else if (window.location.hash) {
  history.replaceState({ section: 'home' }, '', '/');
}
