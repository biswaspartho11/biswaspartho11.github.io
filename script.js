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
counter.setAttribute('aria-hidden', 'true');
const glass = 'M6 4H34V9C34 20 23 25 23 30S34 40 34 51V56H6V51C6 40 17 35 17 30S6 20 6 9Z';
counter.innerHTML = `<svg viewBox="0 0 40 60">
<clipPath id="glass"><path d="${glass}"/></clipPath>
<g clip-path="url(#glass)" class="sand"><rect class="upper" width="40"/><rect class="lower" width="40"/></g>
<path class="stream" d="M20 29V55"/>
<path class="frame" d="${glass}"/>
<path class="cap" d="M3 3H37M3 57H37"/>
</svg><span></span>`;
document.body.append(bar, counter);
function progress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const done = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
  bar.style.transform = `scaleX(${done})`;
  counter.querySelector('span').textContent = `${Math.round(done * 100)}%`;
  const upper = counter.querySelector('.upper');
  const lower = counter.querySelector('.lower');
  upper.setAttribute('y', 8 + 22 * done);
  upper.setAttribute('height', 22 * (1 - done));
  lower.setAttribute('y', 56 - 22 * done);
  lower.setAttribute('height', 22 * done);
  counter.classList.toggle('flowing', done > 0 && done < 1);
}
window.addEventListener('scroll', progress);
window.addEventListener('resize', progress);
progress();
