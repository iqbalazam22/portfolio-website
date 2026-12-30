// Theme: dark by default, remembered between visits
const themeBtn = document.getElementById('theme');
function setTheme(light) {
  document.documentElement.classList.toggle('light', light);
  themeBtn.textContent = light ? 'Dark mode' : 'Light mode';
  try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}
}
let light = false;
try { light = localStorage.getItem('theme') === 'light'; } catch (e) {}
setTheme(light);
themeBtn.onclick = () => setTheme(!document.documentElement.classList.contains('light'));

// Mobile menu
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
function setMenu(open) {
  menu.classList.toggle('hidden', !open);
  menu.classList.toggle('flex', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.onclick = () => setMenu(menu.classList.contains('hidden'));
const links = menu.querySelectorAll('a');
links.forEach(a => a.addEventListener('click', () => setMenu(false)));

// Fade sections in as you scroll
const reveal = new IntersectionObserver(list =>
  list.forEach(e => e.isIntersecting && e.target.classList.add('show')));
document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

// Highlight the current section in the navigation
const spy = new IntersectionObserver(list => list.forEach(e => {
  if (!e.isIntersecting) return;
  links.forEach(a => {
    const on = a.hash === '#' + e.target.id;
    a.classList.toggle('gold', on);
    a.classList.toggle('font-bold', on);
    a.classList.toggle('soft', !on);
  });
}), { rootMargin: '-40% 0px -55%' });
links.forEach(a => spy.observe(document.querySelector(a.hash)));
