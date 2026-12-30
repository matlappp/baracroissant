document.querySelector('.mobile-menu').addEventListener('click', function () {
    this.classList.toggle('active');
    document.querySelector('nav').classList.toggle('open');
});

document.querySelectorAll('nav a').forEach(function (link) {
    link.addEventListener('click', function () {
        document.querySelector('.mobile-menu').classList.remove('active');
        document.querySelector('nav').classList.remove('open');
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('popup-overlay');
    const yearSpan = document.getElementById('year');

    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    if (overlay) {
        const closeBtn = overlay.querySelector('.popup-close');

        if (closeBtn) {
            closeBtn.addEventListener('click', () =>
                overlay.classList.add('hidden')
            );
        }

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.add('hidden');
            }
        });
    }
});

// Les avis expirent à minuit, heure de Beloeil.
document.querySelectorAll('[data-expires]').forEach((notice) => {
    if (Date.now() >= Date.parse(notice.dataset.expires)) {
        notice.remove();
    }
});
