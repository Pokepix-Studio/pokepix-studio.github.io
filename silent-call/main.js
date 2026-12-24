'use strict';
const $ = selector => document.querySelector(selector);
const LANGS = window.SC_LANGS || [['en','English','EN']];
const HOME = window.SC_HOME || {};
const CASES = window.SC_CASES || {};

function normalizeLang(raw){
 if(!raw) return 'en';
 const s = String(raw).trim();
 if(HOME[s]) return s;
 const low = s.toLowerCase();
 if(low.startsWith('zh')) return 'zh-Hans';
 if(low.startsWith('pt')) return 'pt-BR';
 const base = low.split('-')[0];
 const hit = LANGS.find(([code]) => code.toLowerCase() === low || code.toLowerCase() === base);
 return hit ? hit[0] : 'en';
}

let lang = normalizeLang(new URL(location.href).searchParams.get('lang'));
let activeSeason = 'all';
const t = key => (HOME[lang] && HOME[lang][key]) || (HOME.en && HOME.en[key]) || '';
const panel = $('dialog');
const content = $('#content');
const langSelect = $('#lang');

LANGS.forEach(([code, label]) => {
 const opt = document.createElement('option');
 opt.value = code;
 opt.textContent = label;
 langSelect.appendChild(opt);
});

function renderFiles(){
 const all = CASES[lang] || CASES.en || [];
 const list = all.map((entry, idx) => ({entry, idx}))
   .filter(({entry}) => activeSeason === 'all' || String(entry[0]) === activeSeason);
 $('#files').innerHTML = list.map(({entry:[season, title, desc], idx}) => {
   const id = String(idx + 1).padStart(2, '0');
   const badge = 'SC—' + id + ' / S0' + season + (idx === 0 ? ' / ' + t('freeTag') : '');
   return '<article class="file"><img loading="lazy" alt="" src="assets/case' + id + '_hero.jpg"><small>' + badge + '</small><h3>' + title + '</h3><p>' + desc + '</p></article>';
 }).join('');
}

function localize(){
 document.documentElement.lang = lang;
 langSelect.value = lang;
 document.title = t('pageTitle') || 'Silent Call: Phone Detective';
 const md = $('meta[name="description"]');
 if(md && t('metaDesc')) md.setAttribute('content', t('metaDesc'));

 document.querySelectorAll('footer a[data-page],footer a[href$=".html"]').forEach(a => {
   a.dataset.page ??= a.getAttribute('href').split('?')[0];
   a.href = a.dataset.page + (lang === 'en' ? '' : '?lang=' + encodeURIComponent(lang));
 });
 document.querySelectorAll('[data-i18n]').forEach(el => {
   const val = t(el.dataset.i18n);
   if(val) el.textContent = val;
 });
 $('.tape').textContent = (t('tape') || '').repeat(10);
 renderFiles();
 if(panel.open) show();
}

langSelect.onchange = () => {
 lang = normalizeLang(langSelect.value);
 const url = new URL(location.href);
 if(lang === 'en') url.searchParams.delete('lang');
 else url.searchParams.set('lang', lang);
 history.replaceState(null, '', url);
 localize();
};

document.querySelectorAll('.seasons button').forEach(btn => {
 btn.onclick = () => {
   activeSeason = btn.dataset.season;
   document.querySelectorAll('.seasons button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
   renderFiles();
   $('#files').scrollTo({left: 0, behavior: 'instant'});
 };
});

localize();

function slide(dir){
 const rail = $('#files'), max = rail.scrollWidth - rail.clientWidth;
 const card = $('.file');
 if(!card || max <= 0) return;
 const step = card.getBoundingClientRect().width + 20;
 const next = dir > 0 && rail.scrollLeft >= max - 2 ? 0 : dir < 0 && rail.scrollLeft < 2 ? max : rail.scrollLeft + dir * step;
 rail.scrollTo({left: next, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}
$('#next').onclick = () => slide(1);
$('#prev').onclick = () => slide(-1);

let stage = 0;
function show(){
 const tag = '<div class="kicker">SC—01 / ' + t('demoLabel') + ' / ' + (stage + 1) + ' — 3</div>';
 const heading = txt => '<h2 id="dialogtitle" tabindex="-1">' + txt + '</h2>';
 const note = txt => '<p class="box">' + txt + '</p>';
 const entry = (lbl, submit) => '<form><label for="answer">' + lbl + '</label><input id="answer" type="text" maxlength="5" inputmode="numeric" autocomplete="off" placeholder="' + (stage ? 'HH:MM' : '0 0 0 0') + '" required><div role="status"></div><button class="primary">' + submit + ' →</button></form>';
 if(stage === 0){
  content.innerHTML = tag + heading(t('d0Title')) + note(t('d0Box')) +
   '<p>' + t('d0Body') + '</p>' + entry(t('d0Input'), t('d0Submit'));
 } else if(stage === 1){
  content.innerHTML = tag + heading(t('d1Title')) +
   '<p>' + t('d1Body') + '</p>' +
   '<details><summary>01 / GateCam</summary>' + note(t('d1Ev1')) + '</details>' +
   '<details><summary>02 / ' + t('d1Ev2Sum') + '</summary>' + note(t('d1Ev2')) + '</details>' +
   entry(t('d1Input'), t('d1Submit'));
 } else {
  content.innerHTML = tag + heading(t('d2Title')) + note('23:05 → 23:12 → 23:19') +
   '<p>' + t('d2Body') + '</p>' +
   '<div class="demo-stores">' +
   '<a class="primary" href="https://apps.apple.com/us/app/silent-call-phone-detective/id6850634765" target="_blank" rel="noopener noreferrer">' + t('btnAppStore') + ' ↗</a>' +
   '<a class="primary" href="https://play.google.com/store/apps/details?id=com.pokepix.silentcall" target="_blank" rel="noopener noreferrer">' + t('btnGooglePlay') + ' ↗</a>' +
   '</div>' +
   '<div class="demo-actions"><button class="minor" id="again">' + t('d2Again') + '</button><button class="minor" id="browse">' + t('d2Browse') + ' →</button></div>';
  $('#again').onclick = () => { stage = 0; show(); };
  $('#browse').onclick = () => { panel.close(); location.hash = 'cases'; };
 }
 if(stage < 2) content.querySelector('form').onsubmit = e => {
   e.preventDefault();
   const answer = $('#answer').value.trim();
   if(stage === 0 ? answer === '0924' : /^23:?05$/.test(answer)){ stage++; show(); return; }
   $('[role=status]').textContent = stage === 0 ? t('d0Err') : t('d1Err');
   $('#answer').select();
 };
 panel.scrollTop = 0;
 $('#dialogtitle').focus({preventScroll: true});
}
document.querySelectorAll('[data-play]').forEach(btn => btn.onclick = () => { panel.showModal(); show(); });
$('.close').onclick = () => panel.close();
