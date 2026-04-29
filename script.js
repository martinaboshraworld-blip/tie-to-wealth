(function () {
    'use strict';

    // ----- Year stamp -----
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ----- Sticky nav shadow on scroll -----
    var nav = document.getElementById('nav');
    var onScroll = function () {
        if (!nav) return;
        if (window.scrollY > 8) nav.classList.add('is-scrolled');
        else nav.classList.remove('is-scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // ----- Mobile nav toggle -----
    var navToggle = document.getElementById('navToggle');
    var navLinks = document.querySelector('.nav__links');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            var open = navLinks.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('is-open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ----- Reveal on scroll -----
    var revealEls = document.querySelectorAll(
        '.section-head, .about__lead, .pillar, .video-card, .trust-bar, .signup__copy, .signup__form, .closing__quote, .hero__stats'
    );
    revealEls.forEach(function (el) { el.classList.add('reveal'); });

    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-in');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(function (el) { io.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('is-in'); });
    }

    // ----- Video modal -----
    var modal = document.getElementById('videoModal');
    var modalPlayer = document.getElementById('videoModalPlayer');
    var lastTrigger = null;

    function openVideo(id, trigger) {
        if (!modal || !modalPlayer || !id) return;
        lastTrigger = trigger || null;
        modalPlayer.innerHTML =
            '<iframe src="https://www.youtube.com/embed/' + encodeURIComponent(id) +
            '?autoplay=1&rel=0&modestbranding=1" ' +
            'title="Tie To Wealth video player" ' +
            'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
            'referrerpolicy="strict-origin-when-cross-origin" ' +
            'allowfullscreen></iframe>';
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        var closeBtn = modal.querySelector('.video-modal__close');
        if (closeBtn) closeBtn.focus();
    }

    function closeVideo() {
        if (!modal || !modalPlayer) return;
        modalPlayer.innerHTML = ''; // stops playback
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastTrigger && typeof lastTrigger.focus === 'function') {
            lastTrigger.focus();
            lastTrigger = null;
        }
    }

    document.querySelectorAll('.video-card').forEach(function (card) {
        var btn = card.querySelector('.video-card__media');
        if (!btn) return;
        btn.addEventListener('click', function () {
            var id = card.getAttribute('data-video-id');
            if (id) openVideo(id, btn);
            else window.open('https://www.youtube.com/@TieToWealth/videos', '_blank', 'noopener');
        });
    });

    if (modal) {
        modal.querySelectorAll('[data-modal-close]').forEach(function (el) {
            el.addEventListener('click', closeVideo);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && modal.classList.contains('is-open')) closeVideo();
        });
    }

    // ----- Email signup → Formspree (AJAX) -----
    var form = document.getElementById('signupForm');
    var note = document.getElementById('signupNote');
    if (form && note) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var emailInput = form.querySelector('input[type="email"]');
            var email = emailInput ? emailInput.value.trim() : '';

            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                note.textContent = 'Please enter a valid email address.';
                note.className = 'signup__note is-error';
                return;
            }

            var submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.disabled = true;
            note.textContent = 'Sending…';
            note.className = 'signup__note';

            fetch(form.action, {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: new FormData(form)
            }).then(function (res) {
                if (res.ok) {
                    form.reset();
                    note.textContent = '✓ Welcome. The blueprint is on its way.';
                    note.className = 'signup__note is-success';
                } else {
                    return res.json().then(function (data) {
                        var msg = (data && data.errors && data.errors[0] && data.errors[0].message)
                            ? data.errors[0].message
                            : 'Something went wrong. Try again in a moment.';
                        throw new Error(msg);
                    });
                }
            }).catch(function (err) {
                note.textContent = err.message || 'Network error. Check your connection and try again.';
                note.className = 'signup__note is-error';
            }).finally(function () {
                if (submitBtn) submitBtn.disabled = false;
            });
        });
    }

})();
