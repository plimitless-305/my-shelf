# My Shelf

A personal tracker for games, shows, movies, anime, books and anything else. Everything you add stays in your own browser; nothing is stored here.

It is plain HTML with no build step. The only outside requests are title and artwork lookups (TVmaze, AniList, Open Library, Wikipedia), and they can be turned off in Settings. If you connect PlayStation, the app also reads your own private GitHub repository, which a small twice-daily job there keeps up to date.

Sync between devices is off until you turn it on. It keeps an encrypted copy on the `shelf` branch of your own private repository; the app encrypts everything with a key only your sync passcode opens, before anything is sent. GitHub can see when something was saved, but not what.

The TrimUI Brick is optional too. It leaves one encrypted file, `brick.bin`, in its own private repository, and the app reads it when opened. Pairing makes a 256-bit key on your device and a small `my-shelf-pair.txt` for the Brick's card with three lines: `repo=`, `token=` and `key=` (hex). The file is `BRK1`, a 12-byte nonce, then AES-256-GCM ciphertext and tag with `brick1` as the additional data. Inside is one line of text, padded with spaces: `brick1~1.1.0.TODAY~g!TAG!FILE!DAY.MINUTES.MOOD.LINES!e.DAY.MINUTES!r.RATING!s.STATUS~t.TROPHY.DAY`, with days counted from 1 January 2026. `e` is a game's play time without a day of its own; its `DAY` is roughly when the game was first played, so the app shows that time on no particular day. Trophies won inside games follow as `~a!TAG!FILE!ID.DAY.POINTS.TITLE!…`, one block per game after the `g` blocks: `ID` is RetroAchievements' number (1 to 10 digits), `DAY` may be `-`, `POINTS` is up to 4 digits, and `TITLE` is percent-encoded UTF-8 with `!`, `~`, `.`, `%` and white space escaped too. The app shows them once the game has play time, keeps a trophy that a later file leaves out, and never contacts RetroAchievements.

To install on an iPhone, open the page in Safari, then Share, Add to Home Screen.

When any file changes, raise the cache name in `sw.js` so installed copies pick up the new version.
