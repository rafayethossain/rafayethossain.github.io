// Reading progress bar + back-to-top control.
// The progress bar only appears on article pages; the button is global.
document.addEventListener('DOMContentLoaded', function () {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isPost = Boolean(document.querySelector('.blog-post'));

    // Create and append the reading progress bar
    const progressBar = document.createElement('div');
    progressBar.id = 'reading-progress-bar';
    progressBar.setAttribute('role', 'progressbar');
    progressBar.setAttribute('aria-label', 'Reading progress');
    progressBar.setAttribute('aria-valuemin', '0');
    progressBar.setAttribute('aria-valuemax', '100');
    progressBar.setAttribute('aria-valuenow', '0');
    if (!isPost) {
        progressBar.hidden = true;
    }
    document.body.appendChild(progressBar);

    // Create and append the back to top button
    const backToTopButton = document.createElement('button');
    backToTopButton.type = 'button';
    backToTopButton.id = 'back-to-top-btn';
    backToTopButton.setAttribute('aria-label', 'Scroll back to top');
    backToTopButton.innerHTML = '&uarr;';
    document.body.appendChild(backToTopButton);

    function updateReadingProgress() {
        const docElement = document.documentElement;
        const body = document.body;
        const windowHeight = window.innerHeight;

        const scrollable = Math.max(
            body.scrollHeight,
            body.offsetHeight,
            docElement.clientHeight,
            docElement.scrollHeight,
            docElement.offsetHeight
        ) - windowHeight;

        const scrolled = window.scrollY || docElement.scrollTop || 0;
        const progressPercentage = scrollable > 0 ? (scrolled / scrollable) * 100 : 0;
        const clamped = Math.min(100, Math.max(0, progressPercentage));

        if (isPost) {
            progressBar.style.width = clamped + '%';
            progressBar.setAttribute('aria-valuenow', String(Math.round(clamped)));
        }

        // Show/hide back to top button (CSS keeps the flex centering).
        backToTopButton.style.display = scrolled > windowHeight / 2 ? 'flex' : 'none';
    }

    backToTopButton.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        const main = document.getElementById('main-navbar');
        if (main) {
            main.focus({ preventScroll: true });
        }
    });

    let ticking = false;
    document.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                updateReadingProgress();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    updateReadingProgress();
});
