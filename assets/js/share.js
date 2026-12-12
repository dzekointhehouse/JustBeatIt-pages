/* Share hand-off pages. Loaded first in <head> so Android heads for the app without waiting on CSS.
   Sets <html data-platform> (android, ios or desktop); site.css shows each [data-show] element only
   on the platforms it lists. Pages with a deep link name its path in <html data-deeplink>. */
(function () {
  var ua = navigator.userAgent || '';
  // iPadOS 13+ reports itself as a Mac, so a touch "Mac" is an iPad
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  // Android tablets in Chrome's default desktop mode report plain Linux. A touch Linux device gets the
  // Android buttons but no automatic redirect, since it may also be a touchscreen laptop
  var sureAndroid = /Android/i.test(ua);
  var maybeAndroid = !sureAndroid && /Linux/.test(ua) && !/CrOS/.test(ua) && navigator.maxTouchPoints > 0;
  var platform = sureAndroid || maybeAndroid ? 'android' : isIOS ? 'ios' : 'desktop';
  var root = document.documentElement;
  root.setAttribute('data-platform', platform);

  var path = root.getAttribute('data-deeplink');
  if (!path) return;

  // Let the Smart App Banner's Open button carry the shared item, not just the page
  var banner = document.querySelector('meta[name="apple-itunes-app"]');
  // (commas separate the tag's fields, so they are escaped in the query)
  var argument = 'app-argument=https://dancingfeet.app' + path + window.location.search.replace(/,/g, '%2C');
  if (banner) banner.content = banner.content.replace(/app-argument=[^,]*/, function () { return argument; });

  if (platform !== 'android') return;
  var intent = 'intent://dancingfeet.app' + path + window.location.search
    + '#Intent;scheme=https;package=com.elvirdzeko.dancingfeet;end';
  // Wait for the markup so the fallback buttons exist if the app doesn't open; with no other
  // scripts on the page this still runs before stylesheets finish loading
  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('open-app');
    // In-app browsers (WebView, "; wv)") can't open intent:// and show an error page instead,
    // so there Google Play becomes the main button
    if (/; wv\)/.test(ua)) {
      var play = document.querySelector('[data-show~="android"].btn-ghost');
      if (button) button.remove();
      if (play) play.className = play.className.replace('btn-ghost', 'btn-primary');
      return;
    }
    if (button) button.href = intent;
    // Redirect once per tab, so Back from the Play Store doesn't bounce the user out again
    if (maybeAndroid || sessionStorage.getItem('df-redirected') === path + window.location.search) return;
    sessionStorage.setItem('df-redirected', path + window.location.search);
    window.location.href = intent;
  });
})();
