(function () {
  'use strict';
  var KEY = 'aidealist-consent';
  var box = document.getElementById('myConsent');
  if (!box) { return; }
  var ID = box.getAttribute('data-ga-id');
  var dialog = document.getElementById('consentDialog');
  var post = document.getElementById('post-consent-ui');
  var changeBtn = document.getElementById('change');
  var acceptBtn = document.getElementById('accept');
  var loaded = false;   // gtag.js was injected in this page view
  var active = false;   // analytics currently enabled in this page view
  var returnFocus = null;
  var focusMoved = false;

  function read() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function write(v) {
    try { window.localStorage.setItem(KEY, v); } catch (e) {}
  }

  // Opened by the visitor (via the cookie button): move focus into the dialog.
  // The automatic first-visit display never steals focus.
  function show(byUser) {
    dialog.hidden = false;
    if (byUser) {
      returnFocus = document.activeElement;
      focusMoved = true;
      acceptBtn.focus();
    }
  }
  function hide() {
    var wasOpen = !dialog.hidden;
    dialog.hidden = true;
    if (wasOpen && focusMoved) {
      focusMoved = false;
      var target = (!post.hidden && changeBtn) ? changeBtn : returnFocus;
      if (target && target.focus) { target.focus(); }
    }
  }

  function takeReferrer() {
    var ref = null;
    try {
      ref = window.sessionStorage.getItem('aidealist-referrer');
      if (ref) { window.sessionStorage.removeItem('aidealist-referrer'); }
    } catch (e) {}
    return ref;
  }

  function enable() {
    if (!ID || active) { return; }
    active = true;
    window['ga-disable-' + ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    if (!loaded) {
      loaded = true;
      window.gtag('js', new Date());
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
      document.head.appendChild(s);
    }
    var ref = takeReferrer();
    if (ref) { window.gtag('config', ID, { page_referrer: ref }); }
    else { window.gtag('config', ID); }
  }

  function disable() {
    active = false;
    if (ID) { window['ga-disable-' + ID] = true; }
    deleteGaCookies();
  }

  // Google Analytics sets _ga and _ga_<ID> (also _gid/_gat) on the registrable
  // domain (e.g. .aidealist.pl) with path=/. Expire them for the host and for
  // every parent domain.
  function deleteGaCookies() {
    try {
      var parts = document.cookie.split(';');
      var host = location.hostname.split('.');
      var expire = '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      for (var i = 0; i < parts.length; i++) {
        var name = parts[i].split('=')[0].replace(/^\s+|\s+$/g, '');
        if (name.indexOf('_ga') !== 0 && name !== '_gid') { continue; }
        document.cookie = name + expire;
        for (var j = 0; j < host.length - 1; j++) {
          var d = host.slice(j).join('.');
          document.cookie = name + expire + '; domain=' + d;
          document.cookie = name + expire + '; domain=.' + d;
        }
      }
    } catch (e) {}
  }

  function accept() { write('granted'); hide(); enable(); }
  function reject() { write('denied'); hide(); disable(); }

  acceptBtn.addEventListener('click', accept);
  document.getElementById('reject').addEventListener('click', reject);
  document.getElementById('dismiss').addEventListener('click', hide);
  changeBtn.addEventListener('click', function () { show(true); });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Escape' || e.key === 'Esc') && !dialog.hidden) { hide(); }
  });

  post.hidden = false;
  var stored = read();
  if (stored === 'granted') { enable(); }
  else if (stored !== 'denied') { show(false); }
}());
