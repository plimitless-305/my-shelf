# My Shelf

A personal tracker for games, shows, movies, anime, books and anything else. Everything you add stays in your own browser; nothing is stored here.

It is plain HTML with no build step. The only outside requests are title and artwork lookups (TVmaze, AniList, Open Library, Wikipedia), and they can be turned off in Settings. If you connect PlayStation, the app also reads your own private GitHub repository, which a small twice-daily job there keeps up to date.

Sync between devices is off until you turn it on. It keeps an encrypted copy on the `shelf` branch of your own private repository; the app encrypts everything with a key only your sync passcode opens, before anything is sent. GitHub can see when something was saved, but not what.

To install on an iPhone, open the page in Safari, then Share, Add to Home Screen.

When any file changes, raise the cache name in `sw.js` so installed copies pick up the new version.
