/* Share hand-off pages. Loaded first in <head> so Android heads for the app without waiting on CSS.
   Sets <html data-platform> (android, ios or desktop); site.css shows each [data-show] element only
   on the platforms it lists. Pages with a deep link name its path in <html data-deeplink>. */
(function () {
  var ua = navigator.userAgent || '';
  // iPadOS 13+ reports itself as a Mac, so also check for touch
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var platform = /Android/i.test(ua) ? 'android' : isIOS ? 'ios' : 'desktop';
  var root = document.documentElement;
  root.setAttribute('data-platform', platform);

  var path = root.getAttribute('data-deeplink');
  if (platform !== 'android' || !path) return;
  var intent = 'intent://dancingfeet.app' + path + window.location.search
    + '#Intent;scheme=https;package=com.elvirdzeko.dancingfeet;end';
  // Wait for the markup so the fallback buttons exist if the app doesn't open; with no other
  // scripts on the page this still runs before stylesheets finish loading
  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('open-app').href = intent;
    window.location.href = intent;
  });
})();
