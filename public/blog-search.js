(function () {
  var cachePromise = null;

  function loadIndex() {
    if (!cachePromise) {
      cachePromise = fetch('/blogs-index.json')
        .then(function (r) {
          if (!r.ok) throw new Error('Failed to load blog index');
          return r.json();
        })
        .catch(function () {
          return [];
        });
    }
    return cachePromise;
  }

  function scorePost(post, query) {
    if (!query) return 1;
    var q = query.trim().toLowerCase();
    if (!q) return 1;
    var tokens = q.split(/\s+/).filter(Boolean);
    var titleHay = (post.h1 + ' ' + post.title).toLowerCase();
    var tagHay = [post.category].concat(post.tags || [], post.keywords || []).join(' ').toLowerCase();
    var headHay = (post.headings || []).join(' ').toLowerCase();
    var descHay = (post.description || '').toLowerCase();
    var allHay = titleHay + ' ' + tagHay + ' ' + headHay + ' ' + descHay;

    for (var i = 0; i < tokens.length; i++) {
      if (allHay.indexOf(tokens[i]) === -1) return 0;
    }

    var score = titleHay.indexOf(q) !== -1 ? 12 : 0;
    for (var j = 0; j < tokens.length; j++) {
      var t = tokens[j];
      if (titleHay.indexOf(t) !== -1) score += 5;
      if (tagHay.indexOf(t) !== -1) score += 4;
      if (headHay.indexOf(t) !== -1) score += 3;
      if (descHay.indexOf(t) !== -1) score += 2;
    }
    return score;
  }

  function matchPosts(posts, query, limit) {
    var q = (query || '').trim();
    if (!q) return posts.slice(0, limit || 4);
    return posts
      .map(function (p) {
        return { post: p, score: scorePost(p, q) };
      })
      .filter(function (x) {
        return x.score > 0;
      })
      .sort(function (a, b) {
        return b.score - a.score;
      })
      .slice(0, limit || 6)
      .map(function (x) {
        return x.post;
      });
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderResults(container, posts, query, activeIdx) {
    if (!container) return;
    var matches = matchPosts(posts, query, 6);
    var q = (query || '').trim();
    if (!matches.length) {
      container.innerHTML =
        '<p class="search-no-hit">No matching articles for &ldquo;' +
        esc(q) +
        '&rdquo;. Press Enter to browse all posts.</p>';
      return;
    }
    var itemsHtml = matches
      .map(function (post, idx) {
        var selected = idx === activeIdx ? ' aria-selected="true"' : '';
        return (
          '<a class="search-item" href="/blog/' +
          esc(post.slug) +
          '"' +
          selected +
          '>' +
          '<img src="' +
          esc(post.image) +
          '" alt="" width="64" height="36" loading="lazy" />' +
          '<span><span class="search-item-title">' +
          esc(post.h1) +
          '</span><span class="search-item-meta">' +
          esc(post.category) +
          ' &middot; ' +
          esc(post.readingTime) +
          '</span></span></a>'
        );
      })
      .join('');
    var footerHref = q ? '/blog?q=' + encodeURIComponent(q) : '/blog';
    var footerLabel = q ? 'See all results for "' + esc(q) + '" on Pride Blog &rarr;' : 'Browse all Pride Blog articles &rarr;';
    container.innerHTML = itemsHtml + '<a class="search-footer-link" href="' + footerHref + '">' + footerLabel + '</a>';
  }

  function initHeaderSearch() {
    var root = document.querySelector('[data-blog-search]');
    if (!root) return;
    var toggle = root.querySelector('[data-search-toggle]');
    var popover = root.querySelector('[data-search-popover]');
    var form = root.querySelector('[data-search-form]');
    var input = root.querySelector('[data-search-input]');
    var closeBtn = root.querySelector('[data-search-close]');
    var resultsEl = root.querySelector('[data-search-results]');
    var activeIdx = -1;
    var postsCache = null;

    function openPopover() {
      popover.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      loadIndex().then(function (posts) {
        postsCache = posts;
        renderResults(resultsEl, posts, input.value, activeIdx);
      });
      setTimeout(function () {
        input.focus();
      }, 10);
    }

    function closePopover() {
      popover.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      activeIdx = -1;
    }

    toggle.addEventListener('click', function () {
      if (popover.hidden) openPopover();
      else closePopover();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        closePopover();
        toggle.focus();
      });
    }

    input.addEventListener('input', function () {
      activeIdx = -1;
      loadIndex().then(function (posts) {
        postsCache = posts;
        renderResults(resultsEl, posts, input.value, activeIdx);
      });
    });

    input.addEventListener('keydown', function (e) {
      var links = resultsEl.querySelectorAll('.search-item');
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (links.length) {
          activeIdx = (activeIdx + 1) % links.length;
          if (postsCache) renderResults(resultsEl, postsCache, input.value, activeIdx);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (links.length) {
          activeIdx = activeIdx <= 0 ? links.length - 1 : activeIdx - 1;
          if (postsCache) renderResults(resultsEl, postsCache, input.value, activeIdx);
        }
      } else if (e.key === 'Enter' && activeIdx >= 0 && links[activeIdx]) {
        e.preventDefault();
        window.location.href = links[activeIdx].getAttribute('href');
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closePopover();
        toggle.focus();
      }
    });

    form.addEventListener('submit', function (e) {
      var q = input.value.trim();
      if (!q) {
        e.preventDefault();
        window.location.href = '/blog';
      }
    });

    document.addEventListener('click', function (e) {
      if (!popover.hidden && !root.contains(e.target)) closePopover();
    });

    document.addEventListener('keydown', function (e) {
      if (
        e.key === '/' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement && document.activeElement.tagName) || '')
      ) {
        e.preventDefault();
        openPopover();
      }
    });
  }

  function initMobileSearch() {
    var box = document.querySelector('[data-blog-search-mobile]');
    if (!box) return;
    var input = box.querySelector('[data-search-input-mobile]');
    var resultsEl = box.querySelector('[data-search-results-mobile]');
    var form = box.querySelector('[data-search-form-mobile]');

    input.addEventListener('focus', function () {
      loadIndex().then(function (posts) {
        renderResults(resultsEl, posts, input.value, -1);
      });
    });

    input.addEventListener('input', function () {
      loadIndex().then(function (posts) {
        renderResults(resultsEl, posts, input.value, -1);
      });
    });

    form.addEventListener('submit', function (e) {
      var q = input.value.trim();
      if (!q) {
        e.preventDefault();
        window.location.href = '/blog';
      }
    });
  }

  function initBlogIndexPage() {
    var input = document.getElementById('blog-filter-input');
    if (!input) return;
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-blog-card]'));
    var chips = Array.prototype.slice.call(document.querySelectorAll('[data-category-btn]'));
    var clearBtn = document.getElementById('blog-filter-clear');
    var resetBtn = document.getElementById('blog-reset-all');
    var countEl = document.getElementById('blog-result-count');
    var emptyEl = document.getElementById('blog-empty');
    var pageForm = document.querySelector('[data-blog-page-search]');
    var activeCategory = 'All';

    function applyFilter(updateUrl) {
      var q = input.value.trim().toLowerCase();
      var tokens = q ? q.split(/\s+/).filter(Boolean) : [];
      var shown = 0;

      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var cat = card.getAttribute('data-category') || '';
        var hay = card.getAttribute('data-search') || '';
        var catMatch = activeCategory === 'All' || cat === activeCategory;
        var textMatch = true;
        for (var j = 0; j < tokens.length; j++) {
          if (hay.indexOf(tokens[j]) === -1) {
            textMatch = false;
            break;
          }
        }
        var visible = catMatch && textMatch;
        card.hidden = !visible;
        if (visible) shown++;
      }

      if (clearBtn) clearBtn.hidden = !input.value.trim();
      if (countEl) countEl.textContent = 'Showing ' + shown + ' of ' + cards.length + ' articles';
      if (emptyEl) emptyEl.hidden = shown > 0;

      if (updateUrl && window.history && window.history.replaceState) {
        var nextUrl = q ? '/blog?q=' + encodeURIComponent(input.value.trim()) : '/blog';
        window.history.replaceState({}, '', nextUrl);
      }
    }

    var params = new URLSearchParams(window.location.search);
    var initialQ = params.get('q') || '';
    if (initialQ) input.value = initialQ;

    input.addEventListener('input', function () {
      applyFilter(true);
    });

    if (pageForm) {
      pageForm.addEventListener('submit', function (e) {
        e.preventDefault();
        applyFilter(true);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        input.value = '';
        applyFilter(true);
        input.focus();
      });
    }

    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener('click', function () {
        activeCategory = this.getAttribute('data-category-btn') || 'All';
        for (var k = 0; k < chips.length; k++) {
          chips[k].classList.toggle('is-active', chips[k] === this);
        }
        applyFilter(false);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        input.value = '';
        activeCategory = 'All';
        for (var k = 0; k < chips.length; k++) {
          chips[k].classList.toggle('is-active', chips[k].getAttribute('data-category-btn') === 'All');
        }
        applyFilter(true);
      });
    }

    applyFilter(false);
  }

  function init() {
    initHeaderSearch();
    initMobileSearch();
    initBlogIndexPage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
