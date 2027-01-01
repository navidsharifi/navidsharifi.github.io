/* =====================================================
   HEAD SCRIPTS (dependency-free)
   Loaded in <head> without defer, because both parts must
   run before the page is drawn.
   ===================================================== */

/* Theme: apply the saved preference before first paint (default: dark) */
(function () {
  'use strict';

  var d = document.documentElement;
  d.classList.add('js');
  var saved = null;
  try { saved = localStorage.getItem('darkMode'); } catch (e) {}
  var isDark = saved === null ? true : saved === 'true';
  var q = /[?&]theme=(light|dark)/.exec(location.search);
  if (q) { isDark = q[1] === 'dark'; d.setAttribute('data-theme-override', q[1]); }
  d.classList.toggle('dark', isDark);
  d.classList.toggle('light', !isDark);
  d.style.colorScheme = isDark ? 'dark' : 'light';
})();

/* Early media interceptor: keeps the browser from fetching off-screen videos and
   images before the IntersectionObserver in lazy-media.js takes over */
(function(){
  'use strict';

  if(!window.MutationObserver)return;
  var SKIP='.site-header,header,[role="banner"]';
  function inSkipZone(el){for(var p=el;p;p=p.parentElement){if(p.matches&&p.matches(SKIP))return true}return false}
  function interceptVideo(v){
    if(v.classList.contains('lazy-video'))return;
    if(inSkipZone(v))return;
    if(v.hasAttribute('autoplay')){v.setAttribute('data-autoplay','');v.removeAttribute('autoplay')}
    v.setAttribute('preload','none');v.classList.add('lazy-video');
    v.querySelectorAll('source[src]').forEach(function(s){
      if(!s.hasAttribute('data-src')){s.setAttribute('data-src',s.getAttribute('src'));s.removeAttribute('src')}
    });
    if(v.getAttribute('src')){v.setAttribute('data-video-src',v.getAttribute('src'));v.removeAttribute('src')}
  }
  function interceptImg(img){
    if(inSkipZone(img))return;
    if(!img.hasAttribute('loading'))img.setAttribute('loading','lazy');
    if(!img.hasAttribute('decoding'))img.setAttribute('decoding','async');
  }
  var mo=new MutationObserver(function(muts){
    muts.forEach(function(m){m.addedNodes.forEach(function(n){
      if(n.nodeType!==1)return;
      if(n.tagName==='VIDEO')interceptVideo(n);
      else if(n.tagName==='IMG')interceptImg(n);
      if(n.querySelectorAll){
        n.querySelectorAll('video').forEach(interceptVideo);
        n.querySelectorAll('img').forEach(interceptImg);
      }
    })});
  });
  mo.observe(document.documentElement,{childList:true,subtree:true});
  window.__lazyMediaEarlyMO=mo;
})();
