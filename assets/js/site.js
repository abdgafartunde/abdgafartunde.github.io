(function () {
    'use strict';

    var root = document.documentElement;
    var menu = document.getElementById('navbarNav');
    var menuToggle = document.getElementById('menuToggle');
    var desktop = window.matchMedia('(min-width: 992px)');

    function closeMenu() {
        menu.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
    }

    menuToggle.addEventListener('click', function () {
        var open = menu.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', function (event) {
        if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !desktop.matches && menu.classList.contains('is-open')) {
            closeMenu();
            menuToggle.focus();
        }
    });
    desktop.addEventListener('change', closeMenu);
    menuToggle.hidden = false;
    root.setAttribute('data-navigation-ready', 'true');

    var themeToggle = document.getElementById('themeToggle');
    var systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

    function isDark() {
        var theme = root.getAttribute('data-theme');
        return theme === 'dark' || (!theme && systemTheme.matches);
    }

    function updateThemeToggle() {
        var dark = isDark();
        var label = dark ? 'Switch to light mode' : 'Switch to dark mode';
        // Keep the toggle's name stable; its pressed state means dark mode is on.
        themeToggle.setAttribute('aria-pressed', String(dark));
        themeToggle.title = label;
    }

    themeToggle.addEventListener('click', function () {
        var next = isDark() ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        // A blocked or full storage area must not disable the current theme.
        try {
            localStorage.setItem('theme', next);
        } catch (error) {
            // The selected theme still applies for this page.
        }
        updateThemeToggle();
    });
    systemTheme.addEventListener('change', updateThemeToggle);
    updateThemeToggle();
    themeToggle.hidden = false;

    document.querySelectorAll('.citation').forEach(function (details) {
        var button = details.querySelector('button');
        var status = details.querySelector('[role="status"]');
        var code = details.querySelector('code');
        if (!navigator.clipboard || !navigator.clipboard.writeText) return;
        button.hidden = false;
        button.addEventListener('click', async function () {
            try {
                await navigator.clipboard.writeText(code.textContent);
                status.textContent = 'Copied';
            } catch (error) {
                var range = document.createRange();
                range.selectNodeContents(code);
                var selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
                status.textContent = 'Text selected. Use your device’s Copy command.';
            }
        });
        details.addEventListener('toggle', function () { status.textContent = ''; });
    });

    var progress = document.querySelector('.reading-progress');
    var longRead = document.querySelector('[data-long-read] .post-content');
    if (longRead && progress) {
        var updateProgress = function () {
            var bounds = longRead.getBoundingClientRect();
            var distance = bounds.height - window.innerHeight;
            progress.hidden = distance <= 0;
            var fraction = Math.min(1, Math.max(0, -bounds.top / Math.max(1, distance)));
            progress.style.transform = 'scaleX(' + fraction + ')';
        };
        window.addEventListener('scroll', updateProgress, { passive: true });
        window.addEventListener('resize', updateProgress);
        if (window.ResizeObserver) new ResizeObserver(updateProgress).observe(longRead);
        updateProgress();
    }

    var blogControls = document.getElementById('blogControls');
    if (blogControls) {
        var cover = document.querySelector('.essay-cover');
        if (cover) {
            var showCover = function () {
                if (cover.naturalWidth) cover.hidden = false;
            };
            cover.addEventListener('load', showCover);
            showCover();
        }
        var feature = document.getElementById('writing');
        var featureLink = document.querySelector('.blog-page-nav a[href="#writing"]');
        var search = document.getElementById('blogSearch');
        var topicButtons = Array.from(blogControls.querySelectorAll('[data-topic]'));
        var entries = Array.from(document.querySelectorAll('[data-blog-entry]'));
        var resultCount = document.getElementById('blogResultCount');
        var noResults = document.getElementById('blogNoResults');
        var seeMore = document.getElementById('blogMore');
        var activeTopic = 'all';
        var pageSize = 5;
        var visibleLimit = pageSize;

        function normalizeSearch(value) {
            return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
        }

        var searchIndex = entries.map(function (entry) {
            return normalizeSearch(entry.getAttribute('data-search'));
        });

        function filterEssays() {
            var terms = normalizeSearch(search.value).trim().split(/\s+/).filter(Boolean);
            var filtered = activeTopic !== 'all' || terms.length > 0;
            var searchTop = blogControls.contains(document.activeElement)
                ? search.getBoundingClientRect().top : null;
            if (feature && feature.hidden !== filtered) {
                feature.hidden = filtered;
                if (featureLink) featureLink.hidden = filtered;
            }
            var matchingEntries = [];
            entries.forEach(function (entry, index) {
                // The latest essay already appears above the unfiltered archive.
                if (!filtered && entry.hasAttribute('data-featured')) {
                    entry.hidden = true;
                    return;
                }
                var topics = entry.getAttribute('data-topics').split(/\s+/);
                var matches = (activeTopic === 'all' || topics.indexOf(activeTopic) !== -1) &&
                    terms.every(function (term) { return searchIndex[index].indexOf(term) !== -1; });
                if (matches) matchingEntries.push(entry);
                entry.hidden = !matches || matchingEntries.length > visibleLimit;
            });
            topicButtons.forEach(function (button) {
                button.setAttribute('aria-pressed', String(button.getAttribute('data-topic') === activeTopic));
            });
            var count = matchingEntries.length;
            var hasMore = count > visibleLimit;
            resultCount.textContent = hasMore
                ? 'Showing ' + visibleLimit + ' of ' + count + (filtered ? ' essays' : ' earlier essays')
                : count + (count === 1 ? ' essay' : ' essays');
            seeMore.hidden = !hasMore;
            noResults.hidden = count !== 0;

            // Wait until both the feature and results have their final height.
            if (searchTop !== null) {
                var shift = search.getBoundingClientRect().top - searchTop;
                if (Math.abs(shift) >= 1) window.scrollBy({ top: shift, behavior: 'instant' });
            }
            return matchingEntries;
        }

        function saveBrowseState() {
            var url = new URL(window.location.href);
            if (activeTopic === 'all') url.searchParams.delete('topic');
            else url.searchParams.set('topic', activeTopic);
            if (search.value.trim()) url.searchParams.set('q', search.value.trim());
            else url.searchParams.delete('q');
            // Keep the expanded count with this history entry without changing shareable links.
            var state = Object.assign({}, window.history.state, { blogVisibleLimit: visibleLimit });
            try { window.history.replaceState(state, '', url); } catch (error) {}
        }

        function applyFilters() {
            visibleLimit = pageSize;
            filterEssays();
            saveBrowseState();
        }

        function restoreBrowseState() {
            var parameters = new URL(window.location.href).searchParams;
            var requestedTopic = parameters.get('topic');
            activeTopic = topicButtons.some(function (button) {
                return button.getAttribute('data-topic') === requestedTopic;
            }) ? requestedTopic : 'all';
            search.value = parameters.get('q') || '';
            var savedLimit = window.history.state && window.history.state.blogVisibleLimit;
            visibleLimit = Number.isSafeInteger(savedLimit) && savedLimit >= pageSize ? savedLimit : pageSize;
            filterEssays();
        }

        topicButtons.forEach(function (button) {
            button.addEventListener('click', function () {
                activeTopic = button.getAttribute('data-topic');
                applyFilters();
            });
        });
        search.addEventListener('input', applyFilters);
        seeMore.addEventListener('click', function () {
            var firstNewIndex = visibleLimit;
            visibleLimit += pageSize;
            var firstNewEntry = filterEssays()[firstNewIndex];
            saveBrowseState();
            if (firstNewEntry) firstNewEntry.querySelector('h3 a').focus();
        });
        document.getElementById('blogReset').addEventListener('click', function () {
            search.value = '';
            activeTopic = 'all';
            search.focus({ preventScroll: true });
            applyFilters();
            search.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        });
        window.addEventListener('popstate', restoreBrowseState);
        restoreBrowseState();
        blogControls.hidden = false;
    }

    var contents = document.getElementById('postToc');
    if (contents) {
        var headings = Array.from(document.querySelectorAll('.post-content h2[id]'));
        if (headings.length >= 4) {
            var contentsList = contents.querySelector('ol');
            headings.forEach(function (heading) {
                var item = document.createElement('li');
                var link = document.createElement('a');
                link.href = '#' + encodeURIComponent(heading.id);
                link.textContent = heading.textContent;
                item.appendChild(link);
                contentsList.appendChild(item);
            });
            contents.open = !window.matchMedia('(max-width: 620px)').matches;
            contents.hidden = false;
        }
    }

    var backToTop = document.getElementById('backToTop');
    function updateBackToTop() {
        backToTop.classList.toggle('visible', window.scrollY > 400);
    }
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener('click', function (event) {
        event.preventDefault();
        var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        document.getElementById('main-content').focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
})();
