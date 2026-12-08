# Testing

This repository contains two zero-dependency checks that run the real narration code, plus the demo.

## Run everything

```sh
npm run verify
```

Or directly, with Node 24+:

```sh
node --experimental-strip-types scripts/verify-narration.ts
node --experimental-strip-types scripts/verify-tracker.ts
```

No install is needed.

## What the checks prove

`scripts/verify-narration.ts` imports the real `shared/live-narration.ts` and asserts:

- the model's own pre-tool sentence is kept;
- a result sentence is rejected;
- a URL is rejected;
- an unrelated sentence is rejected;
- a tool event with no step infers the action from the tool name;
- empty text stays silent;
- the dedupe key is stable with an `itemId`, and falls back to the action key without one.

`scripts/verify-tracker.ts` drives the real `AssistantNarrationTracker`:

- a streamed pre-tool sentence becomes the narration;
- the same sentence is consumed once, so a second action is silent;
- a result item is not narration;
- a completed turn leaves nothing behind.

## Demo

```sh
npm run demo
```

Expected output:

```text
one sentence before a shell action
  -> I'll list the current folder and tell you what changed.
a result is never narrated
  -> (silent)
a second action with no new sentence stays silent
  -> (silent)
```

## CI

`.github/workflows/quality.yml` runs both checks on Node 24 for every push and pull request. It is install-free, so the badge reflects real assertions about the feature code.

## Environment

The checks use Node's built-in TypeScript stripping and need no packages. The full application's desktop, server, and Android suites live in the main repository, [`VishruthSai123/seeds`](https://github.com/VishruthSai123/seeds).
