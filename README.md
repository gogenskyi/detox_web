# Detox Web
 
Userscripts that make noisy websites calmer. Detox Web currently covers the web versions of YouTube and YouTube Music.
 
The scripts only change how a page looks and behaves in your own browser. Your account, subscriptions and the player keep working as before.
 
This is an unofficial project, not affiliated with YouTube or Google.
 
| File | Site | Version |
| --- | --- | --- |
| `youtube-clean.user.js` | www.youtube.com | 1.7 |
| `youtube-music-clean.user.js` | music.youtube.com | 1.2 |
 
## Features
 
### YouTube
 
- Removes Shorts and opens direct Shorts links in the regular player.
- Shows videos as a single list without thumbnails or avatars.
- Hides filter chips, inserted shelves and loading placeholders.
- Simplifies the sidebar, the top bar and search results.
 
### YouTube Music
 
- Shows sections as a single-column list.
- Hides covers in lists and the floating miniplayer cover. The player bar keeps its cover.
- Uses a flat dark background and removes menu icons and mood filters.
 
## Installation
 
You need Firefox 121+ or another modern browser with the Tampermonkey extension.
 
1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. In Chrome or Edge, turn on "Allow User Scripts" in the extension settings.
3. Open Tampermonkey and choose "Create a new script".
4. Replace the template with the contents of a `.user.js` file and save.
5. Reload the page.
 
Create a separate script for each site.
 
## Configuration
 
Edit the `CONFIG` object at the top of each file.
 
### YouTube
 
| Option | Default | Description |
| --- | --- | --- |
| `noShorts` | `true` | Remove Shorts |
| `noChips` | `true` | Hide topic filter chips |
| `noShelves` | `true` | Hide inserted shelves on the home page |
| `simpleMenu` | `false` | Replace the sidebar menu with 5 links |
| `minimal` | `true` | Minimalist design |
| `noRelated` | `false` | Hide recommendations next to the video |
| `noComments` | `false` | Hide comments |
| `noThumbnails` | `true` | Hide video thumbnails |
| `noSkeleton` | `true` | Hide loading placeholders |
| `columns` | `1` | Videos per row on the home page |
| `listWidth` | `900` | List width, px |
| `topPadding` | `24` | Gap below the top bar, px |
 
### YouTube Music
 
| Option | Default | Description |
| --- | --- | --- |
| `listView` | `true` | Single-column list |
| `noThumbnails` | `true` | Hide covers in lists |
| `minimal` | `true` | Flat background, fewer icons and buttons |
| `noMiniplayer` | `true` | Hide the floating cover |
| `listWidth` | `900` | List width, px |
 
## Troubleshooting
 
1. Disable the script in Tampermonkey and reload the page to check whether it is the cause.
2. On YouTube Music, try `listView: false`.
3. Temporarily disable your ad blocker to rule out a conflict.
 
The scripts depend on each site's markup, so selectors need updating when YouTube changes it. 
