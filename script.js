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
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = '#contact';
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
const glass = 'M10 10C3 19 7 27 18.3 31C7 35 3 45 10 54H30C37 45 33 35 21.7 31C33 27 37 19 30 10Z';
counter.innerHTML = `<svg viewBox="-2 -2 44 68">
<defs>
<linearGradient id="wood"><stop offset="0" stop-color="#102016"/><stop offset=".3" stop-color="#6f9678"/><stop offset=".65" stop-color="#2f4d39"/><stop offset="1" stop-color="#0d1a12"/></linearGradient>
<radialGradient id="lid" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#a5c2aa"/><stop offset="1" stop-color="#27422f"/></radialGradient>
<radialGradient id="ball" cx=".34" cy=".3" r=".72"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".55" stop-color="#e3eee0" stop-opacity=".35"/><stop offset="1" stop-color="#3f624a" stop-opacity=".6"/></radialGradient>
<linearGradient id="grain"><stop offset=".05" stop-color="#3f5c3a"/><stop offset=".35" stop-color="#b9d2aa"/><stop offset=".95" stop-color="#3f5c3a"/></linearGradient>
<clipPath id="glass"><path d="${glass}"/></clipPath>
</defs>
<path fill="url(#wood)" d="M0 54V58C0 61 9 63.5 20 63.5S40 61 40 58V54Z"/>
<ellipse cx="20" cy="54" rx="20" ry="5" fill="url(#lid)"/>
<rect x="18.8" y="9" width="2.4" height="43" fill="url(#wood)" opacity=".45"/>
<g clip-path="url(#glass)">
<rect class="upper" width="40" fill="url(#grain)"/><ellipse class="upper-face" cx="20" rx="15" ry="2.6" fill="#c7dcb9"/>
<rect class="lower" width="40" fill="url(#grain)"/><ellipse class="lower-face" cx="20" rx="15" ry="2.8" fill="#c7dcb9"/>
</g>
<ellipse cx="20" cy="20" rx="14" ry="11.5" fill="url(#ball)" clip-path="url(#glass)"/>
<ellipse cx="20" cy="42" rx="14" ry="11.5" fill="url(#ball)" clip-path="url(#glass)"/>
<path class="stream" d="M20 29V52"/>
<path class="frame" d="${glass}"/>
<path class="gloss" d="M11 15C9 19 10 23 13 26M11 39C9 43 9 46 11 49"/>
<rect x="1" y="7" width="4.4" height="46" rx="2" fill="url(#wood)"/>
<rect x="34.6" y="7" width="4.4" height="46" rx="2" fill="url(#wood)"/>
<path fill="url(#wood)" d="M0 4V8C0 11 9 13.5 20 13.5S40 11 40 8V4Z"/>
<ellipse cx="20" cy="4" rx="20" ry="5" fill="url(#lid)"/>
</svg><span></span>`;
document.body.append(bar, counter);
function progress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const done = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
  bar.style.transform = `scaleX(${done})`;
  counter.querySelector('span').textContent = `${Math.round(done * 100)}%`;
  const upper = counter.querySelector('.upper');
  const lower = counter.querySelector('.lower');
  const top = 14 + 17 * done;
  const bottom = 55 - 19 * done;
  upper.setAttribute('y', top);
  upper.setAttribute('height', Math.max(0, 31 - top));
  lower.setAttribute('y', bottom);
  lower.setAttribute('height', 55 - bottom);
  counter.querySelector('.upper-face').setAttribute('cy', top);
  counter.querySelector('.lower-face').setAttribute('cy', bottom);
  counter.querySelector('.upper-face').style.display = done < 1 ? '' : 'none';
  counter.querySelector('.lower-face').style.display = done > 0 ? '' : 'none';
  counter.classList.toggle('flowing', done > 0 && done < 1);
}
window.addEventListener('scroll', progress);
window.addEventListener('resize', progress);
progress();

// SDG flag folds out every time it scrolls into view
const pole = document.querySelector('.flag-pole');
if (pole && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  new IntersectionObserver(([entry]) => pole.classList.toggle('open', entry.isIntersecting), { threshold: 0.5 }).observe(pole);
}
