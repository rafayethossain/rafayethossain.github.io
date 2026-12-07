(function () {
  var root = document.documentElement;
  var themeToggle = document.getElementById('darkModeToggle');
  var themeLabel = themeToggle ? themeToggle.querySelector('.dark-mode-label') : null;
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  var savedTheme = null;

  try {
    savedTheme = localStorage.getItem('theme');
  } catch (e) {
    savedTheme = null;
  }

  function setTheme(isDark, persist) {
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      themeToggle.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
    if (themeLabel) {
      themeLabel.textContent = isDark ? 'Light' : 'Dark';
    }
    document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: isDark ? 'dark' : 'light' } }));
    if (persist) {
      try {
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
      } catch (e) {
        /* storage unavailable: keep the in-page theme only */
      }
    }
  }

  // The head script already set data-theme before paint; re-apply for correctness.
  if (savedTheme) {
    setTheme(savedTheme === 'dark', false);
  } else {
    setTheme(prefersDark.matches, false);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var isDark = root.getAttribute('data-theme') === 'dark';
      setTheme(!isDark, true);
    });
  }

  var onSystemChange = function (event) {
    var hasSaved = false;
    try {
      hasSaved = Boolean(localStorage.getItem('theme'));
    } catch (e) {
      hasSaved = false;
    }
    if (!hasSaved) {
      setTheme(event.matches, false);
    }
  };

  if (typeof prefersDark.addEventListener === 'function') {
    prefersDark.addEventListener('change', onSystemChange);
  } else if (typeof prefersDark.addListener === 'function') {
    prefersDark.addListener(onSystemChange);
  }
})();
