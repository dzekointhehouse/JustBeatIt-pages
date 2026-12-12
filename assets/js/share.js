/* Share hand-off pages. Loaded first in <head> so Android heads for the app without waiting on CSS.
   Sets <html data-platform> (android, ios or desktop); site.css shows each [data-show] element only
   on the platforms it lists. Pages with a deep link name its path in <html data-deeplink>. */
(function () {
  var ua = navigator.userAgent || '';
  // iPadOS 13+ reports itself as a Mac, so a touch "Mac" is an iPad
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);
  // Android tablets in Chrome's default desktop mode report plain Linux, as do touchscreen laptops.
  // Those get the desktop page plus an Open in App button, and no automatic redirect
  var maybeAndroid = !isAndroid && /Linux/.test(ua) && !/CrOS/.test(ua) && navigator.maxTouchPoints > 0;
  var platform = isAndroid ? 'android' : isIOS ? 'ios' : 'desktop';
  var root = document.documentElement;
  root.setAttribute('data-platform', platform);

  var path = root.getAttribute('data-deeplink');
  if (!path) return;

  // Let the Smart App Banner's Open button carry the shared item, not just the page
  var banner = document.querySelector('meta[name="apple-itunes-app"]');
  // (commas separate the tag's fields, so they are escaped in the query)
  var argument = 'app-argument=https://dancingfeet.app' + path + window.location.search.replace(/,/g, '%2C');
  if (banner) banner.content = banner.content.replace(/app-argument=[^,]*/, function () { return argument; });

  if (!isAndroid && !maybeAndroid) return;
  var intent = 'intent://dancingfeet.app' + path + window.location.search
    + '#Intent;scheme=https;package=com.elvirdzeko.dancingfeet;S.browser_fallback_url='
    + encodeURIComponent('https://play.google.com/store/apps/details?id=com.elvirdzeko.dancingfeet') + ';end';
  // Wait for the markup so the fallback buttons exist if the app doesn't open; with no other
  // scripts on the page this still runs before stylesheets finish loading
  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('open-app');
    // In-app browsers (WebView, "; wv)") can't open intent:// and show an error page instead,
    // so there Google Play becomes the main button
    if (/; wv\)/.test(ua)) {
      var play = document.getElementById('play-link');
      if (button) button.remove();
      if (play) play.className = play.className.replace('btn-ghost', 'btn-primary');
      return;
    }
    if (button) button.href = intent;
    if (maybeAndroid) {
      if (button) {
        button.className = button.className.replace('btn-primary', 'btn-ghost');
        button.setAttribute('data-show', 'android desktop');
      }
      return;
    }
    // Redirect once per tab, so Back from the Play Store doesn't bounce the user out again.
    // Storage can be blocked; then always redirect
    var key = path + window.location.search;
    try {
      if (sessionStorage.getItem('df-redirected') === key) return;
      sessionStorage.setItem('df-redirected', key);
    } catch (e) {}
    window.location.href = intent;
  });
})();
