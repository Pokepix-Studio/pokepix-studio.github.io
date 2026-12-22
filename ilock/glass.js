const language = document.querySelector('.language');
document.addEventListener('click', event => {
  if (!language.contains(event.target)) language.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && language.open) {
    language.open = false;
    language.querySelector('summary').focus();
  }
});

const video = document.querySelector('video');
const modes = document.querySelectorAll('[data-mode]');
function selectMode(mode) {
  if (mode.getAttribute('aria-pressed') === 'true') return;
  const resume = !video.paused;
  const format = mode.dataset.mode;
  video.pause();
  video.poster = new URL(format + '.jpg', video.src);
  video.src = new URL(format + '.mp4', video.src);
  video.classList.toggle('vertical', format === 'portrait');
  modes.forEach(item => item.setAttribute('aria-pressed', String(item === mode)));
  if (resume) video.play().catch(() => {});
}
modes.forEach(mode => mode.onclick = () => selectMode(mode));
if (matchMedia('(max-width: 640px)').matches) selectMode(modes[1]);
document.querySelector('.primary').onclick = () => video.play().catch(() => {});

const dialog = document.querySelector('dialog');
const shots = Array.from(document.querySelectorAll('.grid a'));
let index = 0;
function show(i) {
  index = (i + shots.length) % shots.length;
  const image = dialog.querySelector('img');
  image.src = shots[index].href;
  image.alt = shots[index].firstElementChild.alt;
  dialog.querySelector('output').value = (index + 1) + ' / ' + shots.length;
}
if (dialog.showModal) {
  shots.forEach((link, i) => link.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    show(i);
    dialog.showModal();
  });
  const [prev, next, close] = dialog.querySelectorAll('button');
  prev.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  close.onclick = () => dialog.close();
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  dialog.onkeydown = event => {
    if (event.key === 'ArrowLeft') prev.click();
    if (event.key === 'ArrowRight') next.click();
  };
}
