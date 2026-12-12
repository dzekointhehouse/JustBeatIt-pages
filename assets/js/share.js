/* Share hand-off pages. Loaded first in <head> so Android heads for the app without waiting on CSS.
   Sets <html data-platform> (android, ios or desktop); site.css shows each [data-show] element only
   on the platforms it lists. Pages with a deep link name its path in <html data-deeplink>. */
(function () {
  var ua = navigator.userAgent || '';
  // iPadOS 13+ reports itself as a Mac, and Android tablets in Chrome's default desktop mode as
  // plain Linux. Tell them from computers by touch, and for Linux by having no mouse or trackpad
  // (touchscreen laptops have one)
  var touchOnly = navigator.maxTouchPoints > 0 && window.matchMedia('(pointer: coarse)').matches
    && !window.matchMedia('(any-pointer: fine)').matches;
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua) || (/Linux/.test(ua) && !/CrOS/.test(ua) && touchOnly);
  var platform = isAndroid ? 'android' : isIOS ? 'ios' : 'desktop';
  var root = document.documentElement;
  root.setAttribute('data-platform', platform);

  var path = root.getAttribute('data-deeplink');
  if (!path) return;

  // Let the Smart App Banner's Open button carry the shared item, not just the page
  var banner = document.querySelector('meta[name="apple-itunes-app"]');
  // (commas separate the tag's fields, so they are escaped in the query)
  if (banner) banner.content = banner.content.replace(/app-argument=[^,]*/,
    'app-argument=https://dancingfeet.app' + path + window.location.search.replace(/,/g, '%2C'));

  if (platform !== 'android') return;
  var intent = 'intent://dancingfeet.app' + path + window.location.search
    + '#Intent;scheme=https;package=com.elvirdzeko.dancingfeet;end';
  // Wait for the markup so the fallback buttons exist if the app doesn't open; with no other
  // scripts on the page this still runs before stylesheets finish loading
  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('open-app');
    // In-app browsers (WebView, "; wv)") can't open intent:// and show an error page instead,
    // so there only the Google Play button is offered
    if (/; wv\)/.test(ua)) {
      if (button) button.remove();
      return;
    }
    if (button) button.href = intent;
    window.location.href = intent;
  });
})();
