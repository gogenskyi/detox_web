// ==UserScript==
// @name         Спокійний YouTube Music
// @namespace    local.youtube.clean
// @version      1.7
// @description  Мінімалістичний вигляд music.youtube.com
// @match        https://music.youtube.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
    'use strict';

    // true = enabled, false = leave as is
    const CONFIG = {
        listView: true,      // one-column list with thin dividers
        noThumbnails: false, // hide covers in lists
        minimal: true,       // flat background, fewer icons and buttons
        noMiniplayer: true,  // floating cover in the bottom right corner
        simpleSearch: true,  // flat search page without tabs and filters
        noPlayOverlay: true, // play triangle on top of covers
        niceSidebar: true,   // compact sidebar with colour dots
        listWidth: 900       // list width, px
    };

    const hide = s => `${s.join(',\n')} { display: none !important; }\n`;
    let css = '';

    if (CONFIG.noThumbnails) {
        css += hide([
            'ytmusic-two-row-item-renderer .image-wrapper',
            'ytmusic-responsive-list-item-renderer ytmusic-thumbnail-renderer',
            'ytmusic-carousel-shelf-basic-header-renderer ytmusic-thumbnail-renderer'
        ]);
    }

    if (CONFIG.minimal) {
        css += hide([
            'ytmusic-guide-renderer yt-icon',
            'ytmusic-guide-renderer yt-icon-shape',
            'ytmusic-nav-bar ytmusic-cast-button',
            'ytmusic-browse-response ytmusic-chip-cloud-renderer'
        ]);
        // invisible rather than removed, so the page layout stays intact
        css += `
      ytmusic-browse-response #background { opacity: 0 !important; }
      ytmusic-app-layout #nav-bar-background {
        background: #0f0f0f !important;
        opacity: 1 !important;
      }
      ytmusic-tabs, ytmusic-tabbed-search-results-renderer ytmusic-tabs {
        background: #0f0f0f !important;
      }
      #guide-wrapper { border: none !important; }
      html, body, ytmusic-app, #guide-wrapper { background: #0f0f0f !important; }
      ytmusic-carousel-shelf-basic-header-renderer .title {
        font-size: 18px !important;
        line-height: 24px !important;
      }\n`;
    }

    if (CONFIG.minimal) {
        css += hide([
            // "More" button in section headers
            'ytmusic-carousel-shelf-basic-header-renderer #more-content-button',
            'ytmusic-carousel-shelf-basic-header-renderer ytmusic-thumbnail-renderer',
            // sidebar: playlist names only
            'ytmusic-guide-renderer yt-button-renderer',
            'ytmusic-guide-renderer yt-button-view-model',
            'ytmusic-guide-renderer .subtitle',
            'ytmusic-guide-renderer #divider'
        ]);
    }

    if (CONFIG.listView && !CONFIG.noThumbnails) {
        // small cover on the left, text on the right
        css += `
      ytmusic-carousel-shelf-renderer ytmusic-two-row-item-renderer {
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        gap: 16px;
      }
      ytmusic-carousel-shelf-renderer ytmusic-two-row-item-renderer .image-wrapper {
        flex: 0 0 48px !important;
        width: 48px !important;
        height: 48px !important;
        margin: 0 !important;
        padding: 0 !important;     /* the original aspect-ratio padding stretches the row */
        max-height: 48px !important;
        position: relative !important;
        overflow: hidden !important;
      }
      ytmusic-carousel-shelf-renderer ytmusic-two-row-item-renderer .image-wrapper ytmusic-thumbnail-renderer {
        width: 48px !important;
        height: 48px !important;
        padding: 0 !important;
      }
      ytmusic-carousel-shelf-renderer ytmusic-two-row-item-renderer .details {
        margin: 0 !important;
        flex: 1;
        min-width: 0;
      }\n`;
    }

    if (CONFIG.listView) {
        css += `
      ytmusic-carousel-shelf-renderer {
        width: 100% !important;
        max-width: ${CONFIG.listWidth}px !important;
        margin-left: auto !important;
        margin-right: auto !important;
        margin-bottom: 32px !important;
      }
      ytmusic-carousel-shelf-renderer #items {
        display: flex !important;
        flex-direction: column !important;
        width: 100% !important;
        height: auto !important;
        transform: none !important;
      }
      ytmusic-carousel-shelf-renderer ytmusic-two-row-item-renderer,
      ytmusic-carousel-shelf-renderer ytmusic-responsive-list-item-renderer {
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        min-height: 56px;
        margin: 0 !important;
        padding-block: 8px !important;
        border-bottom: 1px solid rgba(128, 128, 128, 0.2) !important;
      }\n`;
        // arrows make no sense in a vertical list
        css += hide([
            'ytmusic-carousel-shelf-basic-header-renderer #previous-items-button',
            'ytmusic-carousel-shelf-basic-header-renderer #next-items-button'
        ]);
    }

    if (CONFIG.simpleSearch) {
        css += hide([
            'ytmusic-search-page ytmusic-tabs',
            'ytmusic-search-page ytmusic-chip-cloud-renderer',
            // extra videos next to the top result
            'ytmusic-card-shelf-renderer #contents',
            'ytmusic-card-shelf-renderer button[aria-label="Зберегти"]',
            'ytmusic-card-shelf-renderer button[aria-label="Save"]'
        ]);
        css += `
      ytmusic-search-page ytmusic-card-shelf-renderer,
      ytmusic-search-page ytmusic-shelf-renderer,
      ytmusic-search-page ytmusic-item-section-renderer {
        width: 100% !important;
        max-width: ${CONFIG.listWidth}px !important;
        margin-left: auto !important;
        margin-right: auto !important;
      }
      ytmusic-card-shelf-renderer,
      ytmusic-card-shelf-renderer .card-container {
        background: transparent !important;
        border: none !important;
      }
      ytmusic-card-shelf-renderer ytmusic-fullbleed-thumbnail-renderer { opacity: 0 !important; }
      ytmusic-search-page ytmusic-responsive-list-item-renderer {
        border-bottom: 1px solid rgba(128, 128, 128, 0.2) !important;
      }\n`;
    }

    if (CONFIG.noPlayOverlay) {
        css += hide([
            'ytmusic-two-row-item-renderer ytmusic-item-thumbnail-overlay-renderer',
            'ytmusic-responsive-list-item-renderer ytmusic-item-thumbnail-overlay-renderer'
        ]);
    }

    if (CONFIG.niceSidebar) {
        const ENTRY = 'ytmusic-guide-renderer ytmusic-guide-entry-renderer';
        const LISTS = 'ytmusic-guide-renderer #sections > ytmusic-guide-section-renderer:nth-of-type(n+2)';
        const COLOURS = ['#e5675f', '#e0a458', '#9bbf65', '#55b6a6', '#6c9be0', '#b085d6'];

        css += `
      ${ENTRY} tp-yt-paper-item {
        height: 38px !important;
        min-height: 38px !important;
        border-radius: 8px !important;
        transition: padding-left 0.15s;
      }
      ${ENTRY}:hover tp-yt-paper-item { padding-left: 20px !important; }
      ${ENTRY}[active] tp-yt-paper-item { box-shadow: inset 3px 0 0 #e5675f; }
      ${LISTS}::before {
        content: 'Плейлисти';
        display: block;
        padding: 16px 28px 8px;
        border-top: 1px solid rgba(128, 128, 128, 0.2);
        color: #8a8a8a;
        font: 500 12px Roboto, Arial, sans-serif;
      }
      ${LISTS} ytmusic-guide-entry-renderer .title::before {
        content: '';
        display: inline-block;
        width: 8px;
        height: 8px;
        margin-right: 12px;
        border-radius: 50%;
        background: var(--dot);
      }
      @media (prefers-reduced-motion: reduce) {
        ${ENTRY} tp-yt-paper-item { transition: none; }
      }\n`;
        COLOURS.forEach((colour, i) => {
            css += `${LISTS} ytmusic-guide-entry-renderer:nth-of-type(6n+${i + 1}) { --dot: ${colour}; }\n`;
        });
    }

    if (CONFIG.noMiniplayer) {
        // only hidden visually, playback continues
        css += `
      ytmusic-player[player-ui-state="MINIPLAYER"] {
        visibility: hidden !important;
        pointer-events: none !important;
      }\n`;
    }

    const style = document.createElement('style');
    style.textContent = css;
    document.documentElement.appendChild(style);

    // Song titles are often plain text and the cover is the play target.
    // Pass a title click on to the play button.
    {
        const ITEM = 'ytmusic-two-row-item-renderer, ytmusic-responsive-list-item-renderer';

        document.addEventListener('click', e => {
            // real links and controls keep their own behaviour
            if (e.target.closest('a[href], button, ytmusic-play-button-renderer')) return;
            const item = e.target.closest('.title, .image-wrapper, .left-items')?.closest(ITEM);
            if (!item) return;
            const target = item.querySelector('ytmusic-play-button-renderer')
                || item.querySelector('a.image-wrapper');
            target?.click();
        }, true);

        style.textContent += `
      ytmusic-two-row-item-renderer .title,
      ytmusic-responsive-list-item-renderer .title { cursor: pointer; }`;
    }
})();
