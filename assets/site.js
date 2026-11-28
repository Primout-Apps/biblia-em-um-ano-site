(function () {
  var STORAGE_KEY = 'biblia1ano-site-theme';
  var VALID_THEMES = ['light', 'sepia', 'dark'];

  function resolveInitialTheme() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && VALID_THEMES.indexOf(saved) !== -1) {
        return saved;
      }
    } catch (_err) {
      // Ignore storage access errors in private mode
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var buttons = document.querySelectorAll('[data-theme-option]');
    for (var i = 0; i < buttons.length; i += 1) {
      var btn = buttons[i];
      var isCurrent = btn.getAttribute('data-theme-option') === theme;
      btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    }
  }

  applyTheme(resolveInitialTheme());

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(document.documentElement.getAttribute('data-theme') || resolveInitialTheme());

    var buttons = document.querySelectorAll('[data-theme-option]');
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener('click', function (event) {
        var nextTheme = event.currentTarget.getAttribute('data-theme-option');
        if (VALID_THEMES.indexOf(nextTheme) === -1) return;
        applyTheme(nextTheme);
        try {
          window.localStorage.setItem(STORAGE_KEY, nextTheme);
        } catch (_err) {
          // Ignore storage write errors
        }
      });
    }

    var copyButtons = document.querySelectorAll('[data-copy-text]');
    for (var j = 0; j < copyButtons.length; j += 1) {
      copyButtons[j].addEventListener('click', function (event) {
        var btn = event.currentTarget;
        var text = btn.getAttribute('data-copy-text');
        var feedbackId = btn.getAttribute('data-copy-feedback');
        var feedbackEl = feedbackId ? document.getElementById(feedbackId) : null;
        if (!text || !navigator.clipboard) return;

        navigator.clipboard.writeText(text).then(function () {
          if (feedbackEl) {
            feedbackEl.textContent = 'E-mail copiado!';
            window.setTimeout(function () {
              feedbackEl.textContent = '';
            }, 2500);
          }
        });
      });
    }
  });
})();
