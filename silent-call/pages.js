'use strict';
const toggle = document.querySelector('#lang');
const label = document.querySelector('h1 span');
function applyLanguage(vi) {
  document.documentElement.lang = vi ? 'vi' : 'en';
  toggle.textContent = vi ? 'EN' : 'VI';
  document.querySelectorAll('[data-vi]').forEach(node => {
    node.dataset.en ??= node.textContent;
    node.textContent = vi ? node.dataset.vi : node.dataset.en;
  });
  document.title = label.textContent + ' — Silent Call: Phone Detective';
  document.querySelectorAll('a[href$=".html"],a[data-page]').forEach(link => {
    link.dataset.page ??= link.getAttribute('href');
    link.href = link.dataset.page + (vi ? '?lang=vi' : '');
  });
}
applyLanguage(new URL(location.href).searchParams.get('lang') === 'vi');
toggle.onclick = () => {
  const vi = document.documentElement.lang !== 'vi';
  const url = new URL(location.href);
  if (vi) url.searchParams.set('lang', 'vi');
  else url.searchParams.delete('lang');
  history.replaceState(null, '', url);
  applyLanguage(vi);
};
