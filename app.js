'use strict';

const copy = {
  pl: {
    skip: 'Przejdź do projektów', navWork: 'Projekty', navAbout: 'O mnie', navContact: 'Kontakt', navLabel: 'Menu główne',
    heroLineOne: 'Dobry design.', heroLineTwo: 'Własny charakter.',
    heroRole: 'Projektantka graficzna i digitalowa',
    heroText: 'Projektuję identyfikacje wizualne, strony i materiały do mediów społecznościowych. Montuję też krótkie filmy.',
    availability: 'Polska · Pełny etat · Zdalnie lub hybrydowo',
    viewWork: 'Zobacz projekty', projectPreviews: 'Podgląd prac',
    workTitle: 'Wybrane', workTitleItalic: 'prace.', workIndexLabel: 'Obszary projektowe',
    brandWork: 'Grafika i identyfikacja wizualna', brandSummary: 'Logo, typografia, opakowania i publikacje',
    webWork: 'UI/UX i projektowanie stron', webSummary: 'Strony, e-commerce i interfejsy',
    marketingWork: 'Grafika marketingowa i content', marketingSummary: 'Social media, prezentacje i montaż wideo',
    caseRole: 'Mój wkład', caseOutput: 'Materiały',
    aboutEyebrow: 'Kilka słów o mnie', aboutTitle: 'Estetyka z', aboutItalic: 'intencją.',
    catHint: 'Stuknij, by zmienić pozę Mei Mei.',
    catHoverHint: 'Najedź, by się pobawić. Kliknij, by zmienić pozę Mei Mei.',
    nextCatPose: 'Pokaż kolejną pozę Mei Mei',
    catPoses: {
      peek: 'Mei Mei przygląda się z zaciekawieniem.',
      wave: 'Mei Mei macha łapką.',
      hop: 'Mei Mei skacze jak królik.',
      nap: 'Mei Mei drzemie z zamkniętymi oczami.'
    },
    aboutLead: 'Lubię, kiedy rzeczy dobrze wyglądają. Jeszcze bardziej — kiedy mają sens.',
    aboutText: 'Mam doświadczenie w projektowaniu dla marek sportowych oraz w tworzeniu materiałów promocyjnych i montażu wideo dla ForestRock. Studiuję grafikę na Polsko-Japońskiej Akademii Technik Komputerowych.',
    toolkit: 'Mój warsztat', viewCv: 'Zobacz CV',
    contactEyebrow: 'Kontakt', contactTitle: 'Zróbmy coś', contactItalic: 'dobrego.',
    contactText: 'Szukam pełnoetatowej pracy w zespole projektowym lub marketingowym. Jestem też otwarta na współpracę projektową.',
    backTop: 'Do góry', footerNote: 'Z pomysłem. I charakterem.', close: 'Zamknij', openSite: 'Otwórz stronę',
    next: 'Następny projekt', zoom: 'Powiększ obraz', openProject: 'Otwórz projekt',
    imagePreview: 'Podgląd obrazu',
    description: 'Lizaveta Hladziy — projektantka graficzna i digitalowa. Identyfikacja wizualna, UX/UI, grafika do mediów społecznościowych i montaż wideo.'
  },
  en: {
    skip: 'Skip to projects', navWork: 'Work', navAbout: 'About', navContact: 'Contact', navLabel: 'Main navigation',
    heroLineOne: 'Good design.', heroLineTwo: 'A little character.',
    heroRole: 'Graphic & digital designer',
    heroText: 'I design brand identities, websites and social media graphics. I also edit short-form video.',
    availability: 'Based in Poland · Available full-time · Remote or hybrid',
    viewWork: 'Explore my work', projectPreviews: 'Project previews',
    workTitle: 'Selected', workTitleItalic: 'work.', workIndexLabel: 'Design disciplines',
    brandWork: 'Graphic & Brand Design', brandSummary: 'Logos, typography, packaging and editorial',
    webWork: 'UI/UX & Web Design', webSummary: 'Websites, e-commerce and interface design',
    marketingWork: 'Marketing & Content Design', marketingSummary: 'Social graphics, presentations and video editing',
    caseRole: 'My contribution', caseOutput: 'Deliverables',
    aboutEyebrow: 'A little about me', aboutTitle: 'Aesthetics with', aboutItalic: 'intention.',
    catHint: 'Tap to change Mei Mei’s pose.',
    catHoverHint: 'Hover to play. Click to change Mei Mei’s pose.',
    nextCatPose: 'Show the next Mei Mei pose',
    catPoses: {
      peek: 'Mei Mei looks on curiously.',
      wave: 'Mei Mei waves a paw.',
      hop: 'Mei Mei hops like a bunny.',
      nap: 'Mei Mei naps with her eyes closed.'
    },
    aboutLead: 'I like things that look good. Even more so when they make sense.',
    aboutText: 'My experience includes visual identity work for sports brands and promotional graphics and video editing for ForestRock. I study graphic design at the Polish-Japanese Academy of Information Technology.',
    toolkit: 'My toolkit', viewCv: 'View CV',
    contactEyebrow: 'Get in touch', contactTitle: 'Let’s make', contactItalic: 'something good.',
    contactText: 'I’m looking for a full-time role on a design or marketing team. I’m also open to project work.',
    backTop: 'Back to top', footerNote: 'Made with thought. And character.', close: 'Close', openSite: 'Open website',
    next: 'Next project', zoom: 'Enlarge image', openProject: 'Open project',
    imagePreview: 'Image preview',
    description: 'Lizaveta Hladziy — graphic and digital designer. Brand identity, UI/UX, social media graphics and video editing.'
  }
};

const projectsByNumber = new Map(projectData.map(project => [project.number, project]));
const workGroups = [
  {
    id: 'graphic-brand-design', title: 'brandWork',
    cases: [['11', 'missing-objects'], ['06', 'coffee-packaging'], ['08', 'logos'], ['07', 'magazine']]
  },
  {
    id: 'ui-ux-web-design', title: 'webWork',
    cases: [['13', 'flore-studio'], ['04', 'purr-home'], ['02', 'chota'], ['01', 'web-store']]
  },
  {
    id: 'marketing-content-design', title: 'marketingWork',
    cases: [['10', 'forestrock-ig'], ['09', 'forestrock-video'], ['12', 'the-cube'], ['03', 'blog']]
  }
];
const casesByNumber = new Map();
const casesByHash = new Map();
for (const group of workGroups) {
  group.projects = group.cases.map(([number, slug]) => {
    const project = { ...projectsByNumber.get(number), group, hash: `#case-${slug}` };
    casesByNumber.set(number, project);
    casesByHash.set(project.hash, project);
    return project;
  });
}
const projectDialog = document.getElementById('project-dialog');
const imageDialog = document.getElementById('image-dialog');
const gallery = document.getElementById('project-gallery');
const fullImage = document.getElementById('full-image');
const catComputer = document.getElementById('cat-computer');
const computerScreen = document.getElementById('computer-screen');
const catHintCopy = document.getElementById('cat-hint-copy');
const catAnnouncement = document.getElementById('cat-announcement');
const canHover = window.matchMedia('(hover: hover)');
const catPoses = ['peek', 'wave', 'hop', 'nap'];
let catPoseIndex = 0;
let catReactionTimeout;
let language = 'pl';
let selectedProject = null;
let returnHash = '';
try { if (localStorage.getItem('portfolio-language') === 'en') language = 'en'; } catch { /* Storage may be disabled. */ }

const initialLanguage = new URLSearchParams(location.search).get('lang');
if (Object.hasOwn(copy, initialLanguage)) language = initialLanguage;

function localize(value) { return typeof value === 'string' ? value : value[language]; }
function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}
function thumbnail(project) {
  if (project.thumbnail) return project.thumbnail;
  const source = project.previewImage || project.image || project.gallery?.[0];
  if (source && typeof source !== 'string') return source.preview || source.src;
  return source ? `assets/previews/${source.replace(/\.[^.]+$/, '')}.webp` : null;
}
function updateCatHint() {
  catHintCopy.textContent = canHover.matches ? copy[language].catHoverHint : copy[language].catHint;
}

function updateLanguage() {
  document.documentElement.lang = language;
  document.querySelector('meta[name="description"]').content = copy[language].description;
  document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = copy[language][element.dataset.i18n]; });
  document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === language)));
  document.querySelectorAll('.art-piece').forEach(button => {
    const project = casesByNumber.get(button.dataset.project);
    button.setAttribute('aria-label', `${localize(project.short)} — ${copy[language].openProject}`);
  });
  document.querySelector('.navigation').setAttribute('aria-label', copy[language].navLabel);
  document.querySelector('.work-index').setAttribute('aria-label', copy[language].workIndexLabel);
  imageDialog.setAttribute('aria-label', copy[language].imagePreview);
  catComputer.setAttribute('aria-label', copy[language].nextCatPose);
  catAnnouncement.textContent = copy[language].catPoses[catPoses[catPoseIndex]];
  updateCatHint();
  renderGroups();
}

function renderGroups() {
  for (const { id, projects } of workGroups) {
    const grid = document.getElementById(id).querySelector('.project-grid');
    grid.replaceChildren(...projects.map(makeProjectCard));
  }
}

function makeProjectCard(project) {
  const card = makeElement('article', 'project-card');
  card.dataset.project = project.number;
  card.dataset.category = project.category;
  card.style.setProperty('--project-color', project.color);
  const button = makeElement('a', 'project-button');
  button.href = project.hash;
  button.setAttribute('aria-label', `${localize(project.short)} — ${copy[language].openProject}`);
  const visual = makeElement('div', 'project-visual');
  const source = thumbnail(project);
  if (source) {
    const img = makeElement('img');
    img.src = source;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    const artwork = makeElement('div', 'project-artwork');
    artwork.append(img);
    visual.append(artwork);
  } else {
    const cover = makeElement('div', 'video-cover');
    cover.append(makeElement('strong', '', 'forestrock.tv'), makeElement('span', 'play-icon', '▷'));
    visual.append(cover);
  }
  visual.setAttribute('aria-hidden', 'true');
  const info = makeElement('div', 'project-card-info');
  const title = makeElement('div');
  title.append(makeElement('h4', '', localize(project.short)), makeElement('p', '', localize(project.type)));
  const arrow = makeElement('span', 'project-open');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.append(makeElement('span', 'arrow-icon'));
  info.append(title, arrow);
  button.append(visual, info);
  card.append(button);
  return card;
}

function syncScrollLock() { document.body.classList.toggle('modal-open', projectDialog.open || imageDialog.open); }
function syncProjectRoute() {
  const project = casesByHash.get(location.hash);
  if (project) openProject(project);
  else if (projectDialog.open) projectDialog.close();
}

function openProject(project) {
  gallery.querySelectorAll('video').forEach(video => video.pause());
  selectedProject = project;
  projectDialog.style.setProperty('--project-color', project.color);
  document.getElementById('project-label').textContent = localize(project.short);
  document.getElementById('project-category').textContent = copy[language][project.group.title];
  document.getElementById('project-title').textContent = localize(project.title);
  document.getElementById('project-description').textContent = localize(project.description);
  const details = projectCaseDetails[project.number][language];
  document.getElementById('case-role').textContent = details.role;
  document.getElementById('case-output').textContent = details.output;
  document.getElementById('project-facts').replaceChildren(...project.facts[language].map(fact => makeElement('span', '', fact)));
  const site = document.getElementById('project-site');
  site.hidden = !project.url || project.hideOpenSite === true;
  if (!site.hidden) site.href = project.url;
  else site.removeAttribute('href');
  gallery.replaceChildren();
  if (project.video) {
    const video = makeElement('video');
    video.src = project.video;
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.setAttribute('aria-label', localize(project.title));
    video.append(makeElement('p', '', localize(project.description)));
    gallery.append(video);
  } else {
    const images = project.gallery || [project.previewImage || project.image];
    images.forEach((entry, index) => {
      const { src, preview = src, width, height } = typeof entry === 'string' ? { src: entry } : entry;
      const button = makeElement('button', 'gallery-image');
      button.type = 'button';
      const description = project.galleryAlt?.[language]?.[index];
      const alt = description || `${localize(project.title)} — ${index + 1}`;
      button.setAttribute('aria-label', `${copy[language].zoom}: ${alt}`);
      const image = makeElement('img');
      image.src = preview;
      image.alt = alt;
      if (width && height) {
        image.width = width;
        image.height = height;
      }
      image.loading = index === 0 ? 'eager' : 'lazy';
      image.decoding = 'async';
      const frame = makeElement('span', 'gallery-frame');
      frame.append(image);
      button.addEventListener('click', () => {
        fullImage.src = src;
        fullImage.alt = alt;
        imageDialog.showModal();
        syncScrollLock();
      });
      const caption = makeElement('span', 'gallery-caption');
      const summary = makeElement('span', 'gallery-description');
      if (images.length > 1) {
        summary.append(makeElement('span', 'gallery-position', `${String(index + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`));
      }
      if (description) summary.append(makeElement('span', '', description));
      const zoom = makeElement('span', 'gallery-zoom', copy[language].zoom);
      const zoomArrow = makeElement('span', 'arrow-icon');
      zoomArrow.setAttribute('aria-hidden', 'true');
      zoom.append(zoomArrow);
      caption.append(summary, zoom);
      button.append(frame, caption);
      gallery.append(button);
    });
  }
  if (!projectDialog.open) projectDialog.showModal();
  projectDialog.scrollTop = 0;
  syncScrollLock();
  document.getElementById('project-title').focus({ preventScroll: true });
}

document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => {
  language = button.dataset.lang;
  try { localStorage.setItem('portfolio-language', language); } catch { /* Optional preference only. */ }
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', language);
    history.replaceState(null, '', url);
  }
  updateLanguage();
}));
document.querySelectorAll('.art-piece').forEach(button => button.addEventListener('click', () => {
  location.hash = casesByNumber.get(button.dataset.project).hash;
}));
window.addEventListener('hashchange', event => {
  const previousHash = new URL(event.oldURL).hash;
  if (!casesByHash.has(previousHash)) returnHash = previousHash;
  syncProjectRoute();
});
function setCatReaction(active) {
  clearTimeout(catReactionTimeout);
  computerScreen.toggleAttribute('data-reacting', active);
}

function reactToPointer(event) {
  if (event.pointerType !== 'touch') setCatReaction(event.type === 'pointerenter');
}

canHover.addEventListener('change', updateCatHint);
catComputer.addEventListener('pointerenter', reactToPointer);
catComputer.addEventListener('pointerleave', reactToPointer);
catComputer.addEventListener('focus', () => {
  if (catComputer.matches(':focus-visible')) setCatReaction(true);
});
catComputer.addEventListener('blur', () => setCatReaction(false));
catComputer.addEventListener('click', event => {
  catPoseIndex = (catPoseIndex + 1) % catPoses.length;
  const pose = catPoses[catPoseIndex];
  computerScreen.dataset.pose = pose;
  catAnnouncement.textContent = copy[language].catPoses[pose];
  setCatReaction(true);
  if (event.pointerType === 'touch' || !canHover.matches) {
    catReactionTimeout = setTimeout(() => setCatReaction(false), 950);
  }
});
catComputer.disabled = false;
document.getElementById('cat-hint').hidden = false;
document.getElementById('close-project').addEventListener('click', () => projectDialog.close());
document.getElementById('close-image').addEventListener('click', () => imageDialog.close());
document.getElementById('next-project').addEventListener('click', () => {
  const pool = selectedProject.group.projects;
  const next = pool[(pool.indexOf(selectedProject) + 1) % pool.length];
  history.replaceState(null, '', next.hash);
  openProject(next);
});
projectDialog.addEventListener('close', () => {
  gallery.querySelectorAll('video').forEach(video => video.pause());
  if (casesByHash.has(location.hash)) {
    const group = selectedProject.group.id;
    history.replaceState(null, '', returnHash || `#${group}`);
    if (!returnHash && !document.activeElement.closest('.art-piece, .project-button')) {
      document.getElementById(group).scrollIntoView();
    }
  }
  returnHash = '';
  syncScrollLock();
});
imageDialog.addEventListener('close', () => { fullImage.removeAttribute('src'); syncScrollLock(); });
[projectDialog, imageDialog].forEach(dialog => {
  // Only close for a real backdrop click, not whitespace inside the dialog.
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
});
updateLanguage();
syncProjectRoute();
