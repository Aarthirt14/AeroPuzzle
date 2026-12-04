# AeroPuzzle — Reddit Edition

A separate Devvit Web adaptation of the Python/PyPI game. Daily deterministic sliding-image challenges, three board sizes, touch/mouse and keyboard-accessible tile buttons, practice mode, image preview, server-timed runs and per-difficulty Redis leaderboards. The artwork is generated locally; no camera or personal images are collected.

## Local setup

From this directory, using a Node version supported by the current Devvit CLI:

```sh
npm install
npm test
npm run build
npx devvit login
npx devvit playtest YOUR_TEST_SUBREDDIT
```

Use the subreddit moderator menu to create a challenge post. The app name in devvit.json is provisional; choose an available name in the developer portal. Check package and config versions against the current official starter template before uploading.

## Release gates

- Confirm dependencies install, tests pass and bundle compiles.
- Verify real Reddit playtest on mobile and desktop, moderator post creation, authenticated start/finish, Redis persistence and score ordering.
- Test expired sessions, simultaneous submissions, repeated submissions, midnight rollover and malformed input.
- Improve abuse prevention (move replay proves a legal solution, not that a human solved it; concurrent writes can overwrite a better score).
- Add privacy policy and moderation/support details before review. Scores show Reddit usernames publicly within the app. Define retention and deletion handling.
- Submit for review only after successful playtest; enroll separately in any eligible monetization program.

No paid goods, gesture controls or streak persistence are implemented in this initial edition. No revenue is guaranteed. No production deployment has been performed.

Official documentation: https://developers.reddit.com/docs/
