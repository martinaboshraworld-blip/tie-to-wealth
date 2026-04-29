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

    function bindVideoCardClicks(scope) {
        (scope || document).querySelectorAll('.video-card').forEach(function (card) {
            if (card.dataset.bound === '1') return;
            card.dataset.bound = '1';
            var btn = card.querySelector('.video-card__media');
            if (!btn) return;
            btn.addEventListener('click', function () {
                var id = card.getAttribute('data-video-id');
                if (id) openVideo(id, btn);
                else window.open('https://www.youtube.com/@TieToWealth/videos', '_blank', 'noopener');
            });
        });
    }
    bindVideoCardClicks();

    // ----- Auto-load latest videos from YouTube RSS (via rss2json — free, no key) -----
    // To enable: replace YT_CHANNEL_ID below with your channel ID (starts with "UC").
    // Find it: YouTube Studio → Settings → Channel → Advanced settings → Channel ID.
    // Until set, the page falls back to the hardcoded video cards above.
    var YT_CHANNEL_ID = '';      // e.g. 'UCxxxxxxxxxxxxxxxxxxxxxx'
    var YT_VIDEO_COUNT = 6;      // how many of your latest videos to display

    function extractVideoId(item) {
        if (item.guid && /:video:([\w-]{11})/.test(item.guid)) {
            return item.guid.match(/:video:([\w-]{11})/)[1];
        }
        if (item.link && /[?&]v=([\w-]{11})/.test(item.link)) {
            return item.link.match(/[?&]v=([\w-]{11})/)[1];
        }
        return null;
    }

    function escHTML(s) {
        return String(s || '').replace(/[&<>"']/g, function (c) {
            return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c];
        });
    }

    function renderLatestVideos(items) {
        var grid = document.getElementById('videoGrid');
        if (!grid || !items || !items.length) return;

        var html = items.slice(0, YT_VIDEO_COUNT).map(function (item, i) {
            var id = extractVideoId(item);
            if (!id) return '';
            var title = escHTML(item.title);
            var ep = 'EP&nbsp;' + String(items.length - i).padStart(2, '0');
            return [
                '<article class="video-card" data-video-id="' + id + '">',
                '  <button class="video-card__media" aria-label="Play video: ' + title + '">',
                '    <img class="video-card__thumb-img" ',
                '         src="https://img.youtube.com/vi/' + id + '/maxresdefault.jpg" ',
                '         onerror="this.onerror=null;this.src=\'https://img.youtube.com/vi/' + id + '/hqdefault.jpg\';" ',
                '         alt="' + title + ' — thumbnail" loading="lazy" width="1280" height="720" />',
                '    <span class="video-card__ep-badge">' + ep + '</span>',
                '    <div class="video-card__play" aria-hidden="true">',
                '      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
                '    </div>',
                '  </button>',
                '  <div class="video-card__meta">',
                '    <span class="video-card__verse">New</span>',
                '    <span class="video-card__dot">&bull;</span>',
                '    <span class="video-card__duration">Watch now</span>',
                '  </div>',
                '  <h3 class="video-card__title">' + title + '</h3>',
                '</article>'
            ].join('\n');
        }).join('\n');

        if (!html) return;

        // Pick layout: 2-up if exactly 2 videos, otherwise 3-up grid
        var actualCount = items.slice(0, YT_VIDEO_COUNT).filter(extractVideoId).length;
        grid.classList.toggle('video-grid--two', actualCount === 2);

        grid.innerHTML = html;
        bindVideoCardClicks(grid);
    }

    function loadLatestVideos() {
        if (!YT_CHANNEL_ID || !/^UC[\w-]{20,}/.test(YT_CHANNEL_ID)) return;
        var feedUrl = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + encodeURIComponent(YT_CHANNEL_ID);
        var apiUrl = 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(feedUrl) + '&count=' + YT_VIDEO_COUNT;
        fetch(apiUrl)
            .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
            .then(function (data) {
                if (data && data.status === 'ok' && data.items) renderLatestVideos(data.items);
            })
            .catch(function () { /* silently keep static fallback cards */ });
    }
    loadLatestVideos();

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
    var success = document.getElementById('signupSuccess');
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
                    note.textContent = '✓ You\'re in. Your blueprint is ready below.';
                    note.className = 'signup__note is-success';
                    if (success) {
                        success.hidden = false;
                        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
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
