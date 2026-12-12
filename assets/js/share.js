/* Share hand-off pages. Loaded first in <head> so Android heads for the app without waiting on CSS.
   Sets <html data-platform> (android, ios or desktop); site.css shows each [data-show] element only
   on the platforms it lists. Pages with a deep link name its path in <html data-deeplink>. */
(function () {
  var ua = navigator.userAgent || '';
  var touch = navigator.maxTouchPoints > 0;
  // iPadOS 13+ reports itself as a Mac, and Android tablets in Chrome's default desktop mode as
  // plain Linux, so both are told apart from real desktops by touch support
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua) || (/Linux/.test(ua) && !/CrOS/.test(ua) && touch);
  var platform = isAndroid ? 'android' : isIOS ? 'ios' : 'desktop';
  var root = document.documentElement;
  root.setAttribute('data-platform', platform);

  var path = root.getAttribute('data-deeplink');
  if (!path) return;

  // Let the Smart App Banner's Open button carry the shared item, not just the page
  var banner = document.querySelector('meta[name="apple-itunes-app"]');
  if (banner) banner.content = banner.content.replace(/app-argument=[^,]*/, 'app-argument=https://dancingfeet.app' + path + window.location.search);

  if (platform !== 'android') return;
  var intent = 'intent://dancingfeet.app' + path + window.location.search
    + '#Intent;scheme=https;package=com.elvirdzeko.dancingfeet;end';
  // Wait for the markup so the fallback buttons exist if the app doesn't open; with no other
  // scripts on the page this still runs before stylesheets finish loading
  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('open-app');
    if (button) button.href = intent;
    // In-app browsers (WebView, "; wv)") can't open intent:// and would show an error page,
    // so there the user taps Open in App instead
    if (!/; wv\)/.test(ua)) window.location.href = intent;
  });
})();
