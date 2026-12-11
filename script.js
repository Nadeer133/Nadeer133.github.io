const menu=document.getElementById('menu'),links=document.getElementById('links');menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');}));


// Load the YouTube player only when the showcase is opened.
const showcaseTrigger = document.getElementById('showcase-trigger');
const showcaseDialog = document.getElementById('showcase-dialog');
const showcasePlayer = document.getElementById('showcase-player');
const showcaseClose = document.getElementById('showcase-close');
showcaseTrigger.addEventListener('click', (event) => {
  if (typeof showcaseDialog.showModal !== 'function' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (showcaseDialog.open) return;
  const player = document.createElement('iframe');
  player.src = 'https://www.youtube.com/embed/ZbTuEHUnRDE?autoplay=1&rel=0';
  player.title = 'NAVIX-AGV final showcase';
  player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';
  player.allowFullscreen = true;
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  showcaseDialog.showModal();
  document.body.classList.add('showcase-open');
  showcasePlayer.replaceChildren(player);
});
showcaseClose.addEventListener('click', () => showcaseDialog.close());
showcaseDialog.addEventListener('click', (event) => {
  if (event.target !== showcaseDialog) return;
  const rect = showcaseDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) showcaseDialog.close();
});
showcaseDialog.addEventListener('close', () => {
  showcasePlayer.replaceChildren();
  document.body.classList.remove('showcase-open');
  showcaseTrigger.focus({preventScroll:true});
});
