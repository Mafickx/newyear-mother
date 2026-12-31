// ==========================================
// 1. НАСТРОЙКИ — поменяй под себя
// ==========================================

// 💌 Текст письма для мамы
const LETTER_TEXT = `С Новым Годом, дорогая мамочка!

Пусть этот год принесёт тебе крепкое здоровье, душевное спокойствие и как можно больше поводов для улыбок.

Пусть каждый день будет тёплым и светлым, а рядом всегда будут близкие и любимые люди.

Спасибо за всё тепло, заботу и поддержку, которые ты даришь каждый день. Ты — самое дорогое, что у меня есть.

Я тебя очень люблю и всегда рядом.`;

const TYPING_SPEED = 38; // мс между символами


// ==========================================
// 2. СНЕЖИНКИ
// ==========================================
const snowContainer = document.getElementById('snow');
const snowflakes = ['❄', '❅', '❆', '•', '*'];

function createSnowflake() {
  const flake = document.createElement('div');
  flake.className = 'snowflake';
  flake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
  flake.style.left = Math.random() * 100 + 'vw';
  flake.style.fontSize = (Math.random() * 15 + 8) + 'px';
  flake.style.animationDuration = (Math.random() * 5 + 5) + 's';
  flake.style.opacity = Math.random() * 0.5 + 0.4;

  snowContainer.appendChild(flake);
  setTimeout(() => flake.remove(), 12000);
}

setInterval(createSnowflake, 150);
for (let i = 0; i < 30; i++) {
  setTimeout(createSnowflake, i * 100);
}


// ==========================================
// 3. МИГАЮЩИЕ ЗВЁЗДЫ
// ==========================================
const starsContainer = document.getElementById('stars');
const STAR_COUNT = 40;

for (let i = 0; i < STAR_COUNT; i++) {
  const star = document.createElement('span');
  star.className = 'star';

  const size = Math.random() * 3 + 1.5;
  star.style.setProperty('--size', size + 'px');
  star.style.left = Math.random() * 100 + 'vw';
  star.style.top = Math.random() * 100 + 'vh';
  star.style.setProperty('--dur', (Math.random() * 2.5 + 1.5) + 's');
  star.style.setProperty('--delay', (Math.random() * 3) + 's');

  starsContainer.appendChild(star);
}


// ==========================================
// 4. ГИРЛЯНДА
// ==========================================
function buildGarland() {
  const svg = document.getElementById('garland');
  if (!svg) return;

  svg.innerHTML = '';

  const W = window.innerWidth;
  const H = 190;
  if (!W) return;

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);

  const scallops  = Math.max(2, Math.round(W / 220));
  const scallopW  = W / scallops;
  const topY      = 22;
  const peakDroop = Math.min(105, scallopW * 0.42);
  const ctrlY     = 2 * peakDroop - topY;

  let d = `M 0 ${topY}`;
  for (let i = 0; i < scallops; i++) {
    const startX = i * scallopW;
    const endX   = (i + 1) * scallopW;
    const ctrlX  = startX + scallopW / 2;
    d += ` Q ${ctrlX} ${ctrlY} ${endX} ${topY}`;
  }

  const NS = 'http://www.w3.org/2000/svg';

  const wire = document.createElementNS(NS, 'path');
  wire.setAttribute('d', d);
  wire.setAttribute('fill', 'none');
  wire.setAttribute('stroke', 'rgba(190, 170, 130, 0.45)');
  wire.setAttribute('stroke-width', '2');
  wire.setAttribute('stroke-linecap', 'round');
  svg.appendChild(wire);

  const pathLength = wire.getTotalLength();
  const spacing = 42;
  const bulbCount = Math.max(6, Math.floor(pathLength / spacing));

  const colors = [
    '#ff3d7f',
    '#ffd54a',
    '#5ef2ff',
    '#b86bff',
    '#ff9a3d',
    '#4dff88'
  ];

  for (let i = 0; i < bulbCount; i++) {
    const t = (i + 0.5) / bulbCount;
    const pt = wire.getPointAtLength(t * pathLength);
    const col = colors[i % colors.length];

    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'bulb');
    g.style.setProperty('--c', col);
    g.style.animationDelay = (Math.random() * 2.4).toFixed(2) + 's';
    g.style.animationDuration = (1.4 + Math.random() * 1.4).toFixed(2) + 's';

    const light = document.createElementNS(NS, 'circle');
    light.setAttribute('cx', pt.x);
    light.setAttribute('cy', pt.y + 6);
    light.setAttribute('r', 5.5);
    light.setAttribute('fill', col);

    g.appendChild(light);
    svg.appendChild(g);
  }
}

buildGarland();

let garlandResizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(garlandResizeTimer);
  garlandResizeTimer = setTimeout(buildGarland, 200);
});


// ==========================================
// 5. СВЕЧЕНИЕ ПОД КУРСОРОМ
// ==========================================
const glow = document.getElementById('cursorGlow');

let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let currentX = targetX;
let currentY = targetY;
let rafId = null;

function animateGlow() {
  currentX += (targetX - currentX) * 0.15;
  currentY += (targetY - currentY) * 0.15;

  glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

  if (
    Math.abs(targetX - currentX) > 0.5 ||
    Math.abs(targetY - currentY) > 0.5
  ) {
    rafId = requestAnimationFrame(animateGlow);
  } else {
    rafId = null;
  }
}

function moveGlow(x, y) {
  targetX = x;
  targetY = y;
  if (!rafId) rafId = requestAnimationFrame(animateGlow);
}

window.addEventListener('mousemove', (e) => {
  glow.classList.add('visible');
  moveGlow(e.clientX, e.clientY);
});

window.addEventListener('mouseleave', () => {
  glow.classList.remove('visible');
});


// ==========================================
// 6. ПИСЬМО С ПЕЧАТАЮЩИМСЯ ТЕКСТОМ
// ==========================================
const btn      = document.getElementById('btn');
const overlay  = document.getElementById('letterOverlay');
const closeBtn = document.getElementById('letterClose');
const letterEl = overlay.querySelector('.letter');
const textEl   = document.getElementById('letterText');

let typingTimer = null;

function startTyping() {
  textEl.textContent = '';
  textEl.classList.remove('done');

  const chars = Array.from(LETTER_TEXT);
  let i = 0;

  typingTimer = setInterval(() => {
    if (i < chars.length) {
      textEl.textContent += chars[i];
      i++;

      if (letterEl.scrollHeight > letterEl.clientHeight) {
        letterEl.scrollTop = letterEl.scrollHeight;
      }
    } else {
      clearInterval(typingTimer);
      typingTimer = null;
      textEl.classList.add('done');
    }
  }, TYPING_SPEED);
}

function openLetter() {
  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
  }

  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');

  setTimeout(() => {
    if (overlay.classList.contains('open')) {
      startTyping();
    }
  }, 950);
}

function closeLetter() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');

  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
  }
}

btn.addEventListener('click', openLetter);
closeBtn.addEventListener('click', closeLetter);

overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeLetter();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && overlay.classList.contains('open')) {
    closeLetter();
  }
});