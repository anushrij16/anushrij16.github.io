const PROJECTS = [
  {
    id: 'DevPilot-AI',
    title: 'DevPilot AI',
    featured: true,
    category: 'ai',
    categoryLabel: 'AI & Developer Tooling',
    tone: 'tone-lav',
    stack: ['Python', 'TypeScript', 'React', 'FastAPI', 'Docker', 'OpenAI / Gemini'],
    summary:
      'Local AI-powered repository review assistant performing bounded AST and Bandit static analysis, generating human-reviewable bug fixes, tests, and documentation across 11 React screens.',
    repoUrl: 'https://github.com/anushrij16/DevPilot-AI',
    liveUrl: '',
    command: 'git clone https://github.com/anushrij16/DevPilot-AI.git\ncd DevPilot-AI\n./start-dev.ps1'
  },
  {
    id: 'MausamIQ',
    title: 'MausamIQ',
    featured: true,
    category: 'mobile',
    categoryLabel: 'Mobile & Android',
    tone: 'tone-mint',
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'MVVM', 'DataStore'],
    summary:
      'Smart India Hackathon 2026 native Android weather-intelligence prototype transforming raw weather data into personalized risk prioritization and explainable recommendations.',
    repoUrl: 'https://github.com/anushrij16/MausamIQ',
    liveUrl: '',
    command: 'git clone https://github.com/anushrij16/MausamIQ.git\ncd MausamIQ\n./gradlew assembleDebug'
  },
  {
    id: 'Mausam-Website',
    title: 'Mausam Website',
    featured: false,
    category: 'web',
    categoryLabel: 'Web & Mobile',
    tone: 'tone-rose',
    stack: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Supabase'],
    summary:
      'Responsive TypeScript and React weather intelligence web application deployed on Vercel with Supabase and Capacitor mobile packaging.',
    repoUrl: 'https://github.com/anushrij16/Mausam-Website',
    liveUrl: 'https://mausam-iq-12.vercel.app',
    command: 'git clone https://github.com/anushrij16/Mausam-Website.git\ncd Mausam-Website\nnpm install\nnpm run dev'
  },
  {
    id: 'AI-Gesture-mouse',
    title: 'AI Gesture Mouse',
    featured: true,
    category: 'ai',
    categoryLabel: 'AI & Computer Vision',
    tone: 'tone-lav',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Hand Tracking'],
    summary:
      'Touchless computer-vision mouse and volume controller in Python using real-time MediaPipe hand landmark tracking and gesture recognition.',
    repoUrl: 'https://github.com/anushrij16/AI-Gesture-mouse',
    liveUrl: '',
    command: 'git clone https://github.com/anushrij16/AI-Gesture-mouse.git\ncd AI-Gesture-mouse\npip install -r requirements.txt\npython main.py'
  },
  {
    id: 'EXPENSE-TRACKER',
    title: 'Expense Tracker',
    featured: true,
    category: 'web',
    categoryLabel: 'Web Applications',
    tone: 'tone-rose',
    stack: ['Python', 'Flask', 'HTML', 'CSS'],
    summary:
      'Full-stack personal finance web application tracking expenses, income, loans, monthly budgets, and financial reports.',
    repoUrl: 'https://github.com/anushrij16/EXPENSE-TRACKER',
    liveUrl: '',
    command: 'git clone https://github.com/anushrij16/EXPENSE-TRACKER.git\ncd EXPENSE-TRACKER\npython app.py'
  },
  {
    id: 'Autopilot-ai',
    title: 'AutoPilot AI',
    featured: false,
    category: 'ai',
    categoryLabel: 'AI & Automation',
    tone: 'tone-peach',
    stack: ['Python', 'FastAPI', 'Digital Twin', 'HTML'],
    summary:
      'Autonomous operations manager prototype combining AI decision-making with digital twin simulation and a web dashboard.',
    repoUrl: 'https://github.com/anushrij16/Autopilot-ai',
    liveUrl: '',
    command: 'git clone https://github.com/anushrij16/Autopilot-ai.git\ncd Autopilot-ai\npython main.py'
  },
  {
    id: '-smart-todo-list',
    title: 'Smart Todo List',
    featured: false,
    category: 'learning',
    categoryLabel: 'Front-End & Learning',
    tone: 'tone-mint',
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    summary:
      'Interactive task management web app built with vanilla JavaScript, structured HTML, and custom CSS styling.',
    repoUrl: 'https://github.com/anushrij16/-smart-todo-list',
    liveUrl: '',
    command: 'git clone https://github.com/anushrij16/-smart-todo-list.git\ncd -smart-todo-list'
  },
  {
    id: 'CGPA-calculator',
    title: 'CGPA Calculator',
    featured: false,
    category: 'learning',
    categoryLabel: 'Utilities & Python',
    tone: 'tone-peach',
    stack: ['Python', 'CLI', 'Academic Tool'],
    summary:
      'Python-based academic CGPA calculator computing cumulative grade point averages from course credits and subject grades.',
    repoUrl: 'https://github.com/anushrij16/CGPA-calculator',
    liveUrl: '',
    command: 'git clone https://github.com/anushrij16/CGPA-calculator.git\ncd CGPA-calculator\npython main.py'
  }
];

const grid = document.getElementById('projects-grid');
const countLabel = document.getElementById('project-count');
const searchInput = document.getElementById('project-search');
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));

const dialog = document.getElementById('project-dialog');
const dialogCategory = document.getElementById('dialog-category');
const dialogTitle = document.getElementById('dialog-title');
const dialogDesc = document.getElementById('dialog-desc');
const dialogTags = document.getElementById('dialog-tags');
const dialogCommand = document.getElementById('dialog-command');
const dialogRepoLink = document.getElementById('dialog-repo-link');
const dialogLiveLink = document.getElementById('dialog-live-link');
const copyCmdBtn = document.getElementById('copy-cmd');
const copyCmdStatus = document.getElementById('copy-cmd-status');

let activeFilter = 'all';
let searchTerm = '';

function renderProjects() {
  const query = searchTerm.trim().toLowerCase();
  const visible = PROJECTS.filter((project) => {
    const matchesCategory = activeFilter === 'all' || project.category === activeFilter;
    if (!matchesCategory) return false;
    if (!query) return true;
    const haystack = `${project.title} ${project.summary} ${project.stack.join(' ')}`.toLowerCase();
    return haystack.includes(query);
  });

  grid.innerHTML = '';

  if (visible.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'card';
    empty.textContent = 'No projects match your search filter. Try clearing the search box.';
    grid.append(empty);
  } else {
    const fragment = document.createDocumentFragment();
    for (const project of visible) {
      const card = document.createElement('article');
      card.className = 'card project-card';

      const top = document.createElement('div');
      top.className = 'project-top';
      const title = document.createElement('h3');
      title.textContent = project.featured ? `${project.title} ★` : project.title;
      const badge = document.createElement('span');
      badge.className = `badge ${project.tone}`;
      badge.textContent = project.categoryLabel;
      top.append(title, badge);

      const desc = document.createElement('p');
      desc.className = 'project-desc';
      desc.textContent = project.summary;

      const tags = document.createElement('ul');
      tags.className = 'tag-list';
      for (const item of project.stack) {
        const li = document.createElement('li');
        li.textContent = item;
        tags.append(li);
      }

      const actions = document.createElement('div');
      actions.className = 'project-actions';

      const repoLink = document.createElement('a');
      repoLink.className = 'btn btn-secondary btn-sm';
      repoLink.href = project.repoUrl;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      repoLink.textContent = 'GitHub Repo ↗';
      actions.append(repoLink);

      if (project.liveUrl) {
        const liveLink = document.createElement('a');
        liveLink.className = 'btn btn-primary btn-sm';
        liveLink.href = project.liveUrl;
        liveLink.target = '_blank';
        liveLink.rel = 'noopener noreferrer';
        liveLink.textContent = 'Live Site ↗';
        actions.append(liveLink);
      }

      const previewBtn = document.createElement('button');
      previewBtn.type = 'button';
      previewBtn.className = 'btn btn-outline btn-sm';
      previewBtn.textContent = 'Details';
      previewBtn.addEventListener('click', () => openProjectDialog(project));
      actions.append(previewBtn);

      card.append(top, desc, tags, actions);
      fragment.append(card);
    }
    grid.append(fragment);
  }

  countLabel.textContent = `Showing ${visible.length} of ${PROJECTS.length} projects`;
}

// Top-layer dialog entry/exit fallback
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(element) {
  if (!supportsTopLayerExit()) {
    element.setAttribute('data-closing', '');
    const animations = element.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 1000))
      ]);
    }
    if (!element.hasAttribute('data-closing')) return;
    element.removeAttribute('data-closing');
  }
  element.close();
}

function openProjectDialog(project) {
  dialog.removeAttribute('data-closing');
  dialogCategory.textContent = project.categoryLabel;
  dialogTitle.textContent = project.title;
  dialogDesc.textContent = project.summary;
  dialogCommand.textContent = project.command;
  dialogRepoLink.href = project.repoUrl;
  if (dialogLiveLink) {
    if (project.liveUrl) {
      dialogLiveLink.href = project.liveUrl;
      dialogLiveLink.hidden = false;
    } else {
      dialogLiveLink.hidden = true;
    }
  }
  if (copyCmdStatus) copyCmdStatus.textContent = '';

  dialogTags.innerHTML = '';
  for (const tag of project.stack) {
    const li = document.createElement('li');
    li.textContent = tag;
    dialogTags.append(li);
  }

  dialog.showModal();
}

dialog?.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeTopLayer(dialog);
});

dialog?.querySelectorAll('form[method="dialog"]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    closeTopLayer(dialog);
  });
});

copyCmdBtn?.addEventListener('click', async () => {
  const cmd = dialogCommand?.textContent || '';
  if (!cmd) return;
  try {
    await navigator.clipboard.writeText(cmd);
    if (copyCmdStatus) copyCmdStatus.textContent = 'Copied to clipboard.';
  } catch {
    if (copyCmdStatus) copyCmdStatus.textContent = 'Copy failed — select manually.';
  }
});

for (const btn of filterButtons) {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    for (const other of filterButtons) {
      const selected = other === btn;
      other.classList.toggle('is-active', selected);
      other.setAttribute('aria-pressed', String(selected));
    }
    renderProjects();
  });
}

searchInput?.addEventListener('input', (event) => {
  searchTerm = event.target.value;
  renderProjects();
});

// Theme toggle (Pastel Light default / Soft Twilight Dark)
const themeToggle = document.getElementById('theme-toggle');
const themeLabel = themeToggle?.querySelector('.theme-label');
const savedTheme = localStorage.getItem('anushri-portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', savedTheme);
}

function syncThemeLabel() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  if (themeLabel) {
    themeLabel.textContent = current === 'light' ? 'Twilight' : 'Pastel';
  }
}
syncThemeLabel();

themeToggle?.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('anushri-portfolio-theme', next);
  syncThemeLabel();
});

// Print resume PDF
document.getElementById('print-resume')?.addEventListener('click', () => {
  window.print();
});

// Copy email and phone
const copyStatus = document.getElementById('copy-status');
document.getElementById('copy-email')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('anushj1626@gmail.com');
    if (copyStatus) copyStatus.textContent = 'Copied anushj1626@gmail.com to clipboard.';
  } catch {
    if (copyStatus) copyStatus.textContent = 'Email: anushj1626@gmail.com';
  }
});

document.getElementById('copy-phone')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('+91 8807354215');
    if (copyStatus) copyStatus.textContent = 'Copied +91 8807354215 to clipboard.';
  } catch {
    if (copyStatus) copyStatus.textContent = 'Phone: +91 8807354215';
  }
});

// Scroll progress fallback
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!CSS.supports('animation-timeline', 'scroll()') && !motionQuery.matches) {
  const progress = document.getElementById('scroll-progress');
  if (progress) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const scrollable = document.documentElement.scrollHeight - window.innerHeight;
          const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
          progress.style.transform = `scaleX(${ratio})`;
          ticking = false;
        });
      },
      { passive: true }
    );
  }
}

// Gentle Pastel Snowfall & Bokeh Canvas with Pause FX control (WCAG 2.2.2)
const canvas = document.getElementById('pastel-canvas');
const fxToggle = document.getElementById('fx-toggle');
const ctx = canvas?.getContext?.('2d');
let fxPaused = motionQuery.matches || localStorage.getItem('anushri-portfolio-fx') === 'paused';
let animFrameId = null;
let orbs = [];
let flakes = [];
let lastTime = 0;

const ORB_COLORS = [
  'rgba(229, 152, 178, 0.11)',
  'rgba(181, 163, 239, 0.11)',
  'rgba(154, 216, 196, 0.11)',
  'rgba(244, 196, 162, 0.10)'
];

const SNOW_TINTS_LIGHT = [
  { core: 'rgba(255, 255, 255, 0.95)', rim: 'rgba(184, 164, 232, 0.55)' },
  { core: 'rgba(255, 250, 253, 0.92)', rim: 'rgba(229, 152, 178, 0.50)' },
  { core: 'rgba(246, 253, 250, 0.92)', rim: 'rgba(140, 208, 186, 0.50)' }
];

const SNOW_TINTS_DARK = [
  { core: 'rgba(255, 255, 255, 0.92)', rim: 'rgba(197, 179, 255, 0.45)' },
  { core: 'rgba(255, 245, 250, 0.88)', rim: 'rgba(244, 178, 199, 0.42)' },
  { core: 'rgba(242, 255, 250, 0.88)', rim: 'rgba(159, 224, 203, 0.42)' }
];

function syncFxState() {
  document.documentElement.setAttribute('data-fx', fxPaused ? 'paused' : 'active');
  if (fxToggle) {
    fxToggle.textContent = fxPaused ? 'Resume FX' : 'Pause FX';
  }
}

function createFlake(randomY = false) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const r = 1.8 + Math.random() * 3.0;
  return {
    x: Math.random() * w,
    y: randomY ? Math.random() * h : -10 - Math.random() * 20,
    r,
    vy: 18 + r * 9 + Math.random() * 14,
    swayAmp: 10 + Math.random() * 18,
    swayFreq: 0.6 + Math.random() * 0.9,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.55 + Math.random() * 0.4,
    tintIdx: Math.floor(Math.random() * 3),
    crystal: r > 3.5 && Math.random() > 0.45
  };
}

function resizeCanvas() {
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  orbs = Array.from({ length: 10 }, (_, idx) => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 55 + Math.random() * 75,
    vx: (Math.random() - 0.5) * 0.22,
    vy: (Math.random() - 0.5) * 0.22,
    color: ORB_COLORS[idx % ORB_COLORS.length]
  }));

  const flakeCount = Math.min(72, Math.max(32, Math.floor(window.innerWidth / 22)));
  flakes = Array.from({ length: flakeCount }, () => createFlake(true));
}

function drawCrystal(x, y, r, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  for (let i = 0; i < 3; i++) {
    const angle = (Math.PI / 3) * i;
    const dx = Math.cos(angle) * r;
    const dy = Math.sin(angle) * r;
    ctx.moveTo(x - dx, y - dy);
    ctx.lineTo(x + dx, y + dy);
  }
  ctx.stroke();
}

function drawFrame(timestamp) {
  if (!ctx || !canvas || fxPaused) return;
  const dt = lastTime ? Math.min(0.05, (timestamp - lastTime) / 1000) : 0.016;
  lastTime = timestamp;
  const t = timestamp / 1000;

  const w = window.innerWidth;
  const h = window.innerHeight;
  const isDark = (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';
  const tints = isDark ? SNOW_TINTS_DARK : SNOW_TINTS_LIGHT;

  ctx.clearRect(0, 0, w, h);

  for (const orb of orbs) {
    orb.x += orb.vx;
    orb.y += orb.vy;
    if (orb.x < -orb.r) orb.x = w + orb.r;
    if (orb.x > w + orb.r) orb.x = -orb.r;
    if (orb.y < -orb.r) orb.y = h + orb.r;
    if (orb.y > h + orb.r) orb.y = -orb.r;

    const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
    grad.addColorStop(0, orb.color);
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < flakes.length; i++) {
    const f = flakes[i];
    f.y += f.vy * dt;
    const drawX = f.x + Math.sin(t * f.swayFreq + f.phase) * f.swayAmp;

    if (f.y > h + 12) {
      flakes[i] = createFlake(false);
      continue;
    }

    const tint = tints[f.tintIdx];
    ctx.save();
    ctx.globalAlpha = f.alpha;

    const halo = ctx.createRadialGradient(drawX, f.y, 0, drawX, f.y, f.r * 2.1);
    halo.addColorStop(0, tint.core);
    halo.addColorStop(0.55, tint.rim);
    halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(drawX, f.y, f.r * 2.1, 0, Math.PI * 2);
    ctx.fill();

    if (f.crystal) {
      drawCrystal(drawX, f.y, f.r * 1.25, tint.rim);
    }
    ctx.restore();
  }

  animFrameId = requestAnimationFrame(drawFrame);
}

function startFx() {
  if (animFrameId) cancelAnimationFrame(animFrameId);
  lastTime = 0;
  if (!fxPaused && ctx) {
    resizeCanvas();
    animFrameId = requestAnimationFrame(drawFrame);
  }
}

syncFxState();
startFx();

window.addEventListener('resize', () => {
  if (!fxPaused) resizeCanvas();
});

fxToggle?.addEventListener('click', () => {
  fxPaused = !fxPaused;
  localStorage.setItem('anushri-portfolio-fx', fxPaused ? 'paused' : 'active');
  syncFxState();
  if (fxPaused) {
    if (animFrameId) cancelAnimationFrame(animFrameId);
    ctx?.clearRect(0, 0, window.innerWidth, window.innerHeight);
  } else {
    startFx();
  }
});

renderProjects();
