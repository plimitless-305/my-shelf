# My Shelf

A personal tracker for games, shows, movies, anime, books and anything else. Everything you add stays in your own browser; nothing is stored here.

It is plain HTML with no build step. The only outside requests are title and artwork lookups (TVmaze, AniList, Open Library, Wikipedia), and they can be turned off in Settings. If you connect PlayStation, the app also reads your own private GitHub repository, which a small twice-daily job there keeps up to date.

To install on an iPhone, open the page in Safari, then Share, Add to Home Screen.

When any file changes, raise the cache name in `sw.js` so installed copies pick up the new version.
