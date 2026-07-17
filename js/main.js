// =========================================================
// main.js — shared behaviour across every page
// Demonstrates: DOM manipulation, event handling, arrays/functions
// =========================================================

// ---- Mobile nav toggle ----
function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // close menu when a link is clicked (mobile)
  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => links.classList.remove('open'));
  });
}

// ---- Highlight current page in nav ----
function markActiveLink() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) {
      link.setAttribute('aria-current', 'page');
    }
  });
}

// ---- Scroll-reveal for elements with .reveal ----
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(item => observer.observe(item));
}

// ---- Animate skill bars when visible ----
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        target.style.width = target.dataset.level + '%';
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

// ---- Terminal-style typing effect on homepage hero ----
function initTypingEffect() {
  const el = document.getElementById('typedLine');
  if (!el) return;

  const lines = [
    'whoami',
    'cat mission.txt',
    'aws sts get-caller-identity'
  ];
  const responses = [
    'abisoye_shoyemi — accountant turned cloud engineer',
    'Ship reliable, well-architected cloud infrastructure.',
    '"Arn": "arn:aws:iam::student:role/future-cloud-engineer"'
  ];

  let lineIndex = 0;
  let charIndex = 0;
  let typingLine = true; // true = typing the command, false = showing response

  function tick() {
    const currentLine = lines[lineIndex];

    if (typingLine) {
      if (charIndex <= currentLine.length) {
        el.textContent = '$ ' + currentLine.slice(0, charIndex);
        charIndex++;
        setTimeout(tick, 55);
      } else {
        typingLine = false;
        setTimeout(tick, 400);
      }
    } else {
      // show response, then move to next line after a pause
      el.innerHTML = '$ ' + currentLine + '<br><span style="color:var(--accent-2)">' + responses[lineIndex] + '</span>';
      setTimeout(() => {
        lineIndex = (lineIndex + 1) % lines.length;
        charIndex = 0;
        typingLine = true;
        tick();
      }, 2200);
    }
  }
  tick();
}

// ---- Footer year ----
function setFooterYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  markActiveLink();
  initScrollReveal();
  initSkillBars();
  initTypingEffect();
  setFooterYear();
});
