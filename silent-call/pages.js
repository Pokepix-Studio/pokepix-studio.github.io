'use strict';
const LANGS = window.SC_LANGS || [['en','English','EN']];
const COMMON = window.SC_COMMON || {};
const PAGES = window.SC_PAGES || {};
const pageId = document.body.dataset.page || 'support';
const langSelect = document.querySelector('#lang');

function normalizeLang(raw){
  if(!raw) return 'en';
  const s = String(raw).trim();
  if(COMMON[s]) return s;
  const low = s.toLowerCase();
  if(low.startsWith('zh')) return 'zh-Hans';
  if(low.startsWith('pt')) return 'pt-BR';
  const base = low.split('-')[0];
  const hit = LANGS.find(([code]) => code.toLowerCase() === low || code.toLowerCase() === base);
  return hit ? hit[0] : 'en';
}

LANGS.forEach(([code, label]) => {
  const opt = document.createElement('option');
  opt.value = code;
  opt.textContent = label;
  langSelect.appendChild(opt);
});

function applyLanguage(code){
  const lang = normalizeLang(code);
  const c = COMMON[lang] || COMMON.en || {};
  const p = (PAGES[pageId] && (PAGES[pageId][lang] || PAGES[pageId].en)) || {};
  document.documentElement.lang = lang;
  langSelect.value = lang;

  document.querySelectorAll('[data-i18n]').forEach(node => {
    const key = node.dataset.i18n;
    const val = p[key] ?? c[key];
    if(val) node.textContent = val;
  });

  if(p.h1) document.title = p.h1 + ' — Silent Call: Phone Detective';
  const suffix = lang === 'en' ? '' : '?lang=' + encodeURIComponent(lang);
  document.querySelectorAll('a[data-nav],footer a[href$=".html"],footer a[data-page]').forEach(link => {
    link.dataset.page ??= link.getAttribute('href').split('?')[0];
    link.href = link.dataset.page + suffix;
  });
}

applyLanguage(new URL(location.href).searchParams.get('lang'));

langSelect.onchange = () => {
  const lang = normalizeLang(langSelect.value);
  const url = new URL(location.href);
  if(lang === 'en') url.searchParams.delete('lang');
  else url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
  applyLanguage(lang);
};
