(function ($) {
    "use strict";

    // Initiate wow.js (scroll animations), respecting reduced motion preferences
    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof WOW !== 'undefined' && !prefersReducedMotion) {
        new WOW().init();
    }

    // Sticky navbar shadow + back-to-top button
    $(window).on('scroll', function () {
        var scrolled = $(this).scrollTop() > 100;
        $('.sticky-top').toggleClass('shadow-sm', scrolled);
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });

    $('.back-to-top').on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, prefersReducedMotion ? 0 : 600);
    });
})(jQuery);


// Contact / quote form (Web3Forms). Only runs on pages that have the form.
(function () {
    var form = document.getElementById('form');
    if (!form) return;

    var submitBtn = form.querySelector('button[type="submit"]');
    var status = form.querySelector('.form-status');

    function showStatus(message, ok) {
        if (!status) return;
        status.textContent = message;
        status.className = 'form-status mt-3 text-center fw-semibold ' + (ok ? 'text-success' : 'text-danger');
    }

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        var formData = new FormData(form);
        formData.append("subject", "New enquiry from eurolivestock.com");
        formData.append("from_name", "EuroLivestock Website");

        var originalText = submitBtn.textContent;
        submitBtn.textContent = "Sending...";
        submitBtn.disabled = true;
        showStatus('', true);

        try {
            var response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });
            var data = await response.json();

            if (response.ok) {
                showStatus("Thank you! Your message has been sent. We will get back to you shortly.", true);
                form.reset();
            } else {
                showStatus("Error: " + (data.message || "Message could not be sent."), false);
            }
        } catch (error) {
            showStatus("Something went wrong. Please try again or contact us on WhatsApp.", false);
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
})();


// Scrollable & playable YouTube channel playlist on home page
(function () {
    var section = document.getElementById('yt-channel-section');
    var player = document.getElementById('yt-channel-player');
    if (!section || !player) return;

    var listEl = section.querySelector('.yt-playlist-scroll');
    var channelId = section.getAttribute('data-channel-id');
    var playlistId = section.getAttribute('data-playlist-id');
    if (!listEl || !channelId) return;

    function setActive(btn) {
        var buttons = listEl.querySelectorAll('.yt-playlist-item');
        buttons.forEach(function (item) {
            var isTarget = item === btn;
            item.classList.toggle('active', isTarget);
            item.setAttribute('aria-pressed', isTarget ? 'true' : 'false');
        });
    }

    listEl.addEventListener('click', function (e) {
        var btn = e.target.closest('.yt-playlist-item');
        if (!btn) return;

        var videoId = btn.getAttribute('data-video-id');
        var listId = btn.getAttribute('data-playlist');
        if (videoId) {
            player.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId) + '?autoplay=1&rel=0';
        } else if (listId) {
            player.src = 'https://www.youtube-nocookie.com/embed/videoseries?list=' + encodeURIComponent(listId) + '&autoplay=1&rel=0';
        }
        setActive(btn);
    });

    function extractVideoId(item) {
        if (item.guid && item.guid.indexOf('yt:video:') === 0) {
            return item.guid.slice(9).trim();
        }
        if (item.link) {
            var match = item.link.match(/(?:v=|\/shorts\/|youtu\.be\/)([A-Za-z0-9_-]{11})/);
            if (match) return match[1];
        }
        return '';
    }

    function createVideoButton(videoId, title, pubDate) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'yt-playlist-item';
        btn.setAttribute('data-video-id', videoId);
        btn.setAttribute('aria-pressed', 'false');

        var img = document.createElement('img');
        img.className = 'yt-thumb';
        img.src = 'https://i.ytimg.com/vi/' + encodeURIComponent(videoId) + '/mqdefault.jpg';
        img.alt = title + ' thumbnail';
        img.width = 96;
        img.height = 54;
        img.loading = 'lazy';

        var meta = document.createElement('span');
        meta.className = 'yt-playlist-meta';

        var titleEl = document.createElement('span');
        titleEl.className = 'yt-playlist-title';
        titleEl.textContent = title;

        var dateEl = document.createElement('span');
        dateEl.className = 'yt-playlist-date';
        if (pubDate) {
            var parsed = new Date(pubDate);
            dateEl.textContent = isNaN(parsed.getTime()) ? '' : parsed.toLocaleDateString('en-KE', { year: 'numeric', month: 'short', day: 'numeric' });
        }

        meta.appendChild(titleEl);
        meta.appendChild(dateEl);
        btn.appendChild(img);
        btn.appendChild(meta);
        return btn;
    }

    // Load public channel uploads feed when available; keeps fallback entries if blocked/offline
    var feedUrl = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + encodeURIComponent(channelId);
    fetch('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(feedUrl))
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (data) {
            if (!data || data.status !== 'ok' || !Array.isArray(data.items) || !data.items.length) return;

            var seen = {};
            var added = [];
            data.items.forEach(function (item) {
                var id = extractVideoId(item);
                if (!id || seen[id]) return;
                seen[id] = true;
                added.push(createVideoButton(id, item.title || 'YouTube Video', item.pubDate));
            });

            if (!added.length) return;

            // Keep the "All Videos" playlist button at top, then replace fallback with live feed items
            var playlistBtn = listEl.querySelector('[data-playlist="' + playlistId + '"]');
            listEl.innerHTML = '';
            if (playlistBtn) listEl.appendChild(playlistBtn);
            added.forEach(function (btn) { listEl.appendChild(btn); });
        })
        .catch(function () {
            // Silently keep fallback playable items
        });
})();
