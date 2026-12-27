// Mobile menu
const nav = document.querySelector('nav');
const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});
nav.addEventListener('click', event => {
  if (event.target.tagName === 'A') {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
});

// Highlight the current section and show the "Top" button
const links = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('section, footer');
const top_ = document.querySelector('.top');
function update() {
  let current = '';
  sections.forEach(s => {
    if (s.getBoundingClientRect().top < window.innerHeight / 3) current = '#' + s.id;
  });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === current));
  top_.hidden = window.scrollY < 500;
}
window.addEventListener('scroll', update);
top_.addEventListener('click', () => window.scrollTo({ top: 0 }));
update();

// Scroll progress bar and percentage counter
const bar = document.createElement('div');
bar.className = 'progress';
const counter = document.createElement('div');
counter.className = 'counter';
document.body.append(bar, counter);
function progress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const done = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
  bar.style.transform = `scaleX(${done})`;
  counter.textContent = `${Math.round(done * 100)}% / 100%`;
}
window.addEventListener('scroll', progress);
window.addEventListener('resize', progress);
progress();
