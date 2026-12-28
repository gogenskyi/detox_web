// ==UserScript==
// @name         Спокійний YouTube Music
// @namespace    local.youtube.clean
// @version      1.2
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
        noThumbnails: true,  // covers in lists (the player bar keeps its cover)
        minimal: true,       // flat background, fewer icons and buttons
        noMiniplayer: true,  // floating cover in the bottom right corner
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
      ytmusic-browse-response #background,
      ytmusic-app-layout #nav-bar-background { opacity: 0 !important; }
      html, body, ytmusic-app, #guide-wrapper { background: #0f0f0f !important; }
      ytmusic-carousel-shelf-basic-header-renderer .title {
        font-size: 18px !important;
        line-height: 24px !important;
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
})();