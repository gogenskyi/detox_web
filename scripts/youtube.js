// ==UserScript==
// @name         Спокійний YouTube (без Shorts)
// @namespace    local.youtube.clean
// @version      1.7
// @description  Прибирає Shorts і зайві елементи на десктопному YouTube
// @match        https://www.youtube.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
    'use strict';

    // true = enabled, false = leave as is
    const CONFIG = {
        noShorts: true,     // remove Shorts
        noChips: true,      // topic filter bar at the top
        noShelves: true,    // inserted shelves on the home page (news, games, etc.)
        simpleMenu: false,  // short 5-item sidebar menu
        minimal: true,      // minimalist design
        noRelated: false,   // recommendations next to the video
        noComments: false,  // comments section
        noThumbnails: true, // video thumbnails
        noSkeleton: true,   // gray placeholders while loading
        columns: 1,         // videos per row on the home page (1 = list)
        listWidth: 900,     // list width, px
        topPadding: 24      // gap below the top bar, px
    };

    const SHORT = 'a[href^="/shorts/"]';

    const RULES = {
        noShorts: [
            'ytd-rich-shelf-renderer[is-shorts]',
            'ytd-reel-shelf-renderer',
            `ytd-rich-section-renderer:has(${SHORT})`,
            `ytd-rich-item-renderer:has(${SHORT})`,
            `ytd-video-renderer:has(${SHORT})`,
            `ytd-grid-video-renderer:has(${SHORT})`,
            `ytd-compact-video-renderer:has(${SHORT})`,
            `yt-lockup-view-model:has(${SHORT})`,
            `grid-shelf-view-model:has(${SHORT})`,
            'ytd-guide-entry-renderer:has(a[title*="Shorts"])',
            'ytd-mini-guide-entry-renderer[aria-label*="Shorts"]',
            'yt-tab-shape[tab-title="Shorts"]'
        ],
        noChips: [
            'ytd-rich-grid-renderer > #header',
            'ytd-watch-flexy yt-related-chip-cloud-renderer'
        ],
        noShelves: ['ytd-browse[page-subtype="home"] ytd-rich-section-renderer'],
        simpleMenu: [
            // hide the native menu only once the custom one exists
            'ytd-guide-renderer:has(#calm-menu) #sections',
            'ytd-guide-renderer:has(#calm-menu) #footer'
        ],
        noRelated: ['ytd-watch-flexy #related'],
        noComments: ['ytd-watch-flexy ytd-comments'],
        minimal: [
            // search: title, views and channel only
            'ytd-search-header-renderer yt-chip-cloud-renderer',
            'ytd-search-header-renderer #chip-bar',
            'ytd-search ytd-video-renderer .metadata-snippet-container',
            'ytd-search ytd-video-renderer .metadata-snippet-container-one-line',
            'ytd-search ytd-video-renderer #description-text',
            'ytd-search ytd-video-renderer #expandable-metadata',
            'ytd-search ytd-video-renderer ytd-expandable-metadata-renderer',
            'ytd-search ytd-video-renderer #badges',
            'ytd-search ytd-video-renderer #channel-thumbnail',
            // links at the bottom of the sidebar
            '#guide #footer',
            // sidebar: text only
            '#guide yt-icon',
            '#guide yt-icon-shape',
            '#guide yt-img-shadow',
            '#guide yt-avatar-shape',
            '#guide img',
            // top bar: no extra buttons
            'ytd-masthead #voice-search-button',
            'ytd-masthead #country-code',
            'ytd-masthead button[aria-label="Створити"]',
            'ytd-masthead button[aria-label="Create"]',
            // video list: no avatars
            'ytd-browse #avatar-link',
            'ytd-browse yt-decorated-avatar-view-model',
            'ytd-browse .yt-lockup-metadata-view-model__avatar',
            'ytd-browse .ytLockupMetadataViewModelAvatar'
        ],
        noSkeleton: [
            '#home-page-skeleton',
            'ytd-ghost-grid-renderer',
            'ytd-continuation-item-renderer #ghost-cards'
        ],
        noThumbnails: [
            'ytd-thumbnail',
            'ytd-playlist-thumbnail',
            'yt-thumbnail-view-model',
            'yt-collection-thumbnail-view-model',
            'a.yt-lockup-view-model__content-image',
            'a.ytLockupViewModelContentImage',
            'ytd-video-preview'
        ]
    };

    let css = Object.entries(RULES)
        .filter(([key]) => CONFIG[key])
        .flatMap(([, selectors]) => selectors)
        .map(s => `${s} { display: none !important; }`)
        .join('\n');

    css += `
    ytd-rich-grid-renderer {
      --ytd-rich-grid-items-per-row: ${CONFIG.columns} !important;
    }
    ytd-browse[page-subtype="home"] ytd-rich-grid-renderer > #contents {
      padding-top: ${CONFIG.topPadding}px !important;
    }`;

    if (CONFIG.columns === 1) {
        css += `
      ytd-browse[page-subtype="home"] ytd-rich-grid-renderer > #contents {
        max-width: ${CONFIG.listWidth}px !important;
        margin: 0 auto !important;
      }
      ytd-browse[page-subtype="home"] ytd-rich-item-renderer {
        width: 100% !important;
        margin-bottom: 20px !important;
      }`;
    }

    // Keep some space so infinite scrolling still triggers
    if (CONFIG.noSkeleton) {
        css += `
      ytd-continuation-item-renderer { display: block; min-height: 48px; }`;
    }

    if (CONFIG.minimal) {
        css += `
      ytd-search ytd-two-column-search-results-renderer #primary {
        max-width: ${CONFIG.listWidth}px !important;
        margin: 0 auto !important;
      }
      ytd-search ytd-video-renderer {
        border-bottom: 1px solid rgba(128, 128, 128, 0.2);
        padding-bottom: 12px;
        margin-top: 12px !important;
      }
      ytd-browse[page-subtype="home"] ytd-rich-item-renderer {
        border-bottom: 1px solid rgba(128, 128, 128, 0.2);
        padding-bottom: 14px !important;
        margin-bottom: 14px !important;
      }
      #guide a, #guide #endpoint {
        background: transparent !important;
      }
      #guide a:hover, #guide [active] #endpoint {
        text-decoration: underline;
      }
      ytd-masthead #search-icon-legacy, ytd-masthead .ytSearchboxComponentSearchButton {
        background: transparent !important;
      }`;
    }

    // Remove the empty strip left by the filter bar
    if (CONFIG.noChips) {
        css += `
      #frosted-glass.with-chipbar { height: 56px !important; }`;
    }

    const style = document.createElement('style');
    style.textContent = css;
    document.documentElement.appendChild(style);

    if (CONFIG.simpleMenu) {
        style.textContent += `
      #calm-menu { display: flex; flex-direction: column; gap: 4px; padding: 12px; }
      #calm-menu a {
        padding: 10px 14px; border-radius: 10px; text-decoration: none;
        font: 500 14px Roboto, Arial, sans-serif;
        color: var(--yt-spec-text-primary, inherit);
      }
      #calm-menu a:hover, #calm-menu a:focus-visible, #calm-menu a[aria-current] {
        background: rgba(128, 128, 128, 0.2);
      }`;

        const LINKS = [
            ['/', 'Головна'],
            ['/feed/subscriptions', 'Підписки'],
            ['/feed/history', 'Історія'],
            ['/feed/playlists', 'Плейлисти'],
            ['/playlist?list=WL', 'Переглянути пізніше']
        ];

        const mark = () => {
            document.querySelectorAll('#calm-menu a').forEach(a => {
                const here = a.getAttribute('href') === location.pathname + location.search;
                if (here) a.setAttribute('aria-current', 'page');
                else a.removeAttribute('aria-current');
            });
        };

        const addMenu = () => {
            const guide = document.querySelector('ytd-guide-renderer');
            if (!guide || guide.querySelector('#calm-menu')) return;
            const nav = document.createElement('nav');
            nav.id = 'calm-menu';
            for (const [href, text] of LINKS) {
                const a = document.createElement('a');
                a.href = href;
                a.textContent = text;
                nav.appendChild(a);
            }
            guide.prepend(nav);
            mark();
        };

        new MutationObserver(addMenu)
            .observe(document.documentElement, { childList: true, subtree: true });
        document.addEventListener('yt-navigate-finish', mark);
    }

    // If a Short is opened anyway, show it in the regular player
    const redirect = path => {
        const match = path.match(/^\/shorts\/([\w-]+)/);
        if (CONFIG.noShorts && match) location.replace(`/watch?v=${match[1]}`);
    };

    redirect(location.pathname);
    document.addEventListener('yt-navigate-start', e => {
        const url = e.detail?.url;
        if (url) redirect(new URL(url, location.origin).pathname);
    });
})();