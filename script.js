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
counter.innerHTML = `<svg viewBox="-2 -2 44 64">
<defs>
<linearGradient id="wood"><stop offset="0" stop-color="#14251a"/><stop offset=".35" stop-color="#6d9275"/><stop offset="1" stop-color="#1a2e21"/></linearGradient>
<linearGradient id="grain"><stop offset="0" stop-color="#56754f"/><stop offset=".35" stop-color="#bcd3ae"/><stop offset="1" stop-color="#4c6a46"/></linearGradient>
<linearGradient id="shine"><stop offset="0" stop-color="#5b7a62" stop-opacity=".45"/><stop offset=".3" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#5b7a62" stop-opacity=".35"/></linearGradient>
<clipPath id="glass"><path d="${glass}"/></clipPath>
</defs>
<path d="${glass}" fill="url(#shine)"/>
<g clip-path="url(#glass)" fill="url(#grain)"><rect class="upper" width="40"/><rect class="lower" width="40"/></g>
<path class="stream" d="M20 29V55"/>
<path class="frame" d="${glass}"/>
<path class="gloss" d="M10 9C10 18 16 23 19 27M10 51C10 44 13 40 16 37"/>
<g fill="url(#wood)">
<rect x="1" y="5" width="3.5" height="50" rx="1.7"/><rect x="35.5" y="5" width="3.5" height="50" rx="1.7"/>
<rect x="-1" y="0" width="42" height="7" rx="3.5"/><rect x="-1" y="53" width="42" height="7" rx="3.5"/>
</g>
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
