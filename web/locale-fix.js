// Force Russian locale - runs before SPA loads
(function() {
  if (typeof window === 'undefined') return;

  // 1. Set localStorage language keys to 'ru'
  try {
    var keys = Object.keys(localStorage);
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].match(/lang|locale|i18n/i)) {
        localStorage.setItem(keys[i], 'ru');
      }
    }
    // Set common Vuexy language keys
    localStorage.setItem('language', 'ru');
    localStorage.setItem('i18nLanguage', 'ru');
    localStorage.setItem('vuexy-initial-loader-bg', localStorage.getItem('vuexy-initial-loader-bg') || 'rgb(248,247,250)');
  } catch(e) {}

  // 2. Set cookie
  try {
    document.cookie = 'language=ru; path=/; max-age=604800; SameSite=Lax';
  } catch(e) {}

  // 3. Override navigator.language to return 'ru'
  try {
    Object.defineProperty(navigator, 'language', { get: function() { return 'ru-RU'; }, configurable: true });
    Object.defineProperty(navigator, 'languages', { get: function() { return ['ru-RU', 'ru']; }, configurable: true });
  } catch(e) {}

  // 4. After SPA loads, force i18n locale to 'ru'
  function forceRussian() {
    try {
      // Try Vue i18n global
      var app = document.getElementById('app');
      if (app && app.__vue_app__) {
        var i18n = app.__vue_app__.config.globalProperties.$i18n;
        if (i18n && i18n.global) {
          i18n.global.locale.value = 'ru';
          console.log('[locale] Forced i18n to ru');
        }
      }
    } catch(e) {}

    // Try again via window.__vueApp__
    try {
      if (window.__vueApp__ && window.__vueApp__.config) {
        var i18n = window.__vueApp__.config.globalProperties.$i18n;
        if (i18n && i18n.global) {
          i18n.global.locale.value = 'ru';
        }
      }
    } catch(e) {}
  }

  // Run after DOM ready and SPA mount
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      setTimeout(forceRussian, 100);
      setTimeout(forceRussian, 500);
      setTimeout(forceRussian, 2000);
    });
  } else {
    setTimeout(forceRussian, 100);
    setTimeout(forceRussian, 500);
    setTimeout(forceRussian, 2000);
  }

  // Also observe DOM changes and re-apply
  try {
    var observer = new MutationObserver(function() {
      forceRussian();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    // Stop observing after 10 seconds
    setTimeout(function() { observer.disconnect(); }, 10000);
  } catch(e) {}

  console.log('[locale] Russian locale fix loaded');
})();
