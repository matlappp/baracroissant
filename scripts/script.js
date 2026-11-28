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

// Carrousel (menu des Fêtes)
document.querySelectorAll('.carousel').forEach(function (carousel) {
    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const prevBtn = carousel.querySelector('.carousel-btn.prev');
    const nextBtn = carousel.querySelector('.carousel-btn.next');
    const dotsWrap = carousel.querySelector('.carousel-dots');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let dots = [];

    const behavior = () => (reduceMotion.matches ? 'auto' : 'smooth');
    const step = () => {
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        return slides[0].getBoundingClientRect().width + gap;
    };
    const maxScroll = () => track.scrollWidth - track.clientWidth;
    const positions = () => Math.max(1, slides.length - Math.round(track.clientWidth / step()) + 1);

    const currentIndex = () => {
        if (track.scrollLeft >= maxScroll() - 2) return dots.length - 1;
        return Math.min(dots.length - 1, Math.round(track.scrollLeft / step()));
    };

    const goTo = (index) => {
        if (index >= dots.length - 1) {
            track.scrollTo({ left: maxScroll(), behavior: behavior() });
            return;
        }
        const slide = slides[index];
        const centered = getComputedStyle(slide).scrollSnapAlign.includes('center');
        const left = centered
            ? slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2
            : slide.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft);
        track.scrollTo({ left: Math.max(0, left), behavior: behavior() });
    };

    const update = () => {
        const index = currentIndex();
        dots.forEach((dot, i) => dot.setAttribute('aria-current', i === index ? 'true' : 'false'));
        prevBtn.disabled = track.scrollLeft <= 2;
        nextBtn.disabled = track.scrollLeft >= maxScroll() - 2;
    };

    const buildDots = () => {
        const count = positions();
        if (count === dots.length) return;
        dotsWrap.innerHTML = '';
        dots = [];
        for (let i = 0; i < count; i++) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'carousel-dot';
            dot.setAttribute('aria-label', 'Aller à la position ' + (i + 1) + ' sur ' + count);
            dot.addEventListener('click', () => goTo(i));
            dotsWrap.appendChild(dot);
            dots.push(dot);
        }
        dotsWrap.hidden = count < 2;
    };

    prevBtn.addEventListener('click', () => goTo(Math.max(0, currentIndex() - 1)));
    nextBtn.addEventListener('click', () => goTo(Math.min(dots.length - 1, currentIndex() + 1)));

    let ticking = false;
    track.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            update();
            ticking = false;
        });
    }, { passive: true });

    window.addEventListener('resize', () => {
        buildDots();
        update();
    });

    buildDots();
    update();
});
