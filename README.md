<div align="center">

<img src="brand/seeds-readme-banner.png" alt="Seeds - your own team of AI agents, in a chat app" width="100%" />

**Your own team of AI agents, in a chat app.**

Local-first · desktop + Android companion · voice calls that describe real actions

![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Electron](https://img.shields.io/badge/Electron-desktop-2B2E3A?logo=electron&logoColor=9FEAF9)
![Android](https://img.shields.io/badge/Android-companion-3DDC84?logo=android&logoColor=white)
![License](https://img.shields.io/badge/license-Apache--2.0-blue)
[![Quality](https://github.com/VishruthSai123/seeds-hackathon/actions/workflows/quality.yml/badge.svg)](https://github.com/VishruthSai123/seeds-hackathon/actions/workflows/quality.yml)

[Evaluation guide](EVALUATION.md) · [Architecture](ARCHITECTURE.md) · [Code map](CODE_MAP.md) · [Testing](TESTING.md) · [Accessibility](ACCESSIBILITY.md) · [Security](SECURITY.md) · [Live site](https://seeds-ai.vercel.app/)

</div>

---

## What this repository is

**The evaluated core of Seeds**, with the hackathon feature — **real voice narration of real agent actions** — laid out as directly readable code.

Seeds is a local-first chat app where every contact is a real AI agent. Each bot runs through Claude Code, Codex, Grok, Cursor, a custom ACP agent, or a local/OpenAI-compatible model. It has its own model, memory, working folder, tools, computer, and approval rules.

The complete buildable desktop + Android application lives in the main repository:

**https://github.com/VishruthSai123/seeds**

This repository contains the exact code the evaluator needs to judge the hackathon feature, plus two runnable checks. It is intentionally small so the narration implementation and its integration points are visible without scrolling through generated assets, tests, or documentation media.

## The hackathon feature: truthful call narration

During a call, Seeds speaks the assistant's **own pre-tool sentence** for the action it is about to take. There is no extra model call, no canned progress loop, and no generic "working on it" line.

- The server extracts the sentence from the assistant text that streams before a tool call.
- The sentence is attached to the tool activity as `narration`.
- The call speaks it once, at the action, then reads the real terminal answer.
- A second tool with no new sentence stays silent.
- Result sentences, URLs, commands, JSON, and leaked secrets are rejected.
- Phone and desktop use the same field; chat and voice stay synchronized.

### Read the feature in this order

| Step | File | What it does |
|---|---|---|
| 1 | [`shared/live-narration.ts`](shared/live-narration.ts) | Extracts the model's own line, rejects results/unsafe text, infers the action kind from the tool name, and builds the dedupe key. |
| 2 | [`server/live-narration.ts`](server/live-narration.ts) | Keeps the last assistant text per thread as it streams and consumes one sentence per action. |
| 3 | [`server/index.ts`](server/index.ts) | Attaches the narration and stable `itemId` to the activity at `item.started`. |
| 4 | [`server/live-call-controller.ts`](server/live-call-controller.ts) | Speaks narration as `commentary` once per action; closes narration on the final answer; no 4-second/30-second loops. |
| 5 | [`src/components/CallView.tsx`](src/components/CallView.tsx) | Desktop call: speaks and displays the same line; terminal-only replies. |
| 6 | [`src/lib/live-activity.ts`](src/lib/live-activity.ts) · [`src/lib/friendly-activity.ts`](src/lib/friendly-activity.ts) | Live/working status prefers the model's sentence. |
| 7 | [`src/components/ToolActivity.tsx`](src/components/ToolActivity.tsx) · [`src/lib/tool-step-label.ts`](src/lib/tool-step-label.ts) | Chat activity chip uses the narration. |
| 8 | [`android/app/src/main/kotlin/com/openmausbot/companion/ui/CallRules.kt`](android/app/src/main/kotlin/com/openmausbot/companion/ui/CallRules.kt) | Phone call rules: prefer narration, dedupe by action, wait for the terminal answer, stay silent when there is no line. |
| 9 | [`android/app/src/main/kotlin/com/openmausbot/companion/ui/CallScreen.kt`](android/app/src/main/kotlin/com/openmausbot/companion/ui/CallScreen.kt) | Phone call UI and TTS display. |
| 10 | [`android/app/src/main/kotlin/com/openmausbot/companion/ui/MessageRow.kt`](android/app/src/main/kotlin/com/openmausbot/companion/ui/MessageRow.kt) | Phone chat activity chip. |

## Run the checks

No install is needed. Node 24+:

```sh
node --experimental-strip-types scripts/verify-narration.ts
node --experimental-strip-types scripts/verify-tracker.ts
```

Or both:

```sh
npm run verify
```

Expected output:

```text
narration verified: 6 cases, 2 keys
tracker verified: 4 cases
```

The first check imports the same `shared/live-narration.ts` used by the server. The second drives the real per-thread `AssistantNarrationTracker`. The evaluator runs the actual extraction and dedupe logic, not a copy.

## Screenshot

<img src="screenshot.png" alt="Seeds desktop app with a real agent at work" width="100%" />

<sub><b>Desktop:</b> a real agent at work, with the model's own sentence describing the action and the real result below it.</sub>

## Architecture

```mermaid
flowchart LR
  Desktop["Desktop<br/>Electron + React"] --> Server["Seeds server<br/>local TypeScript harness"]
  Phone["Android companion<br/>Kotlin + Compose"] --> Sidecar["Companion sidecar"]
  Sidecar --> Server
  Server --> Providers["Agent models<br/>Claude · Codex · Grok · Cursor · local"]
  Server --> Tools["Tools<br/>files · browser · computer · apps"]
  Server --> Voice["Speech<br/>device TTS or realtime voice"]
  Server --> Data["Your data<br/>on your computer"]
```

The desktop app owns the local server. The Android app connects to a companion sidecar that relays the same conversations and approvals. The narration field travels with the activity, so the chat chip and the spoken line come from the same sentence.

See [`ARCHITECTURE.md`](ARCHITECTURE.md) for the sequence and module boundaries.

## Testing, security, and accessibility

- **Testing:** two zero-dependency checks and a CI workflow. See [`TESTING.md`](TESTING.md).
- **Security:** approvals, secret redaction, paired devices, and local-first data. See [`SECURITY.md`](SECURITY.md).
- **Accessibility:** live regions for narration/status, accessible call controls, keyboard and focus handling, and TalkBack semantics. See [`ACCESSIBILITY.md`](ACCESSIBILITY.md).

## Evaluation

The rubric-aligned evidence map is in [`EVALUATION.md`](EVALUATION.md). It covers Code Quality, Security, Efficiency, Testing, Accessibility, and Problem Statement Alignment.

## License

Seeds is open source under the [Apache License 2.0](LICENSE). Required copyright and component notices are in [NOTICE](NOTICE). Seeds is not affiliated with xAI, Meta, OpenAI, or Manus.
