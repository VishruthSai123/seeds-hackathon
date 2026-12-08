<div align="center">

<img src="brand/seeds-readme-banner.png" alt="Seeds — your own team of AI agents, in a chat app" width="100%" />

**Your own team of AI agents, in a chat app.**

Local-first · desktop + Android companion · voice calls that describe real actions

![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Electron](https://img.shields.io/badge/Electron-desktop-2B2E3A?logo=electron&logoColor=9FEAF9)
![Android](https://img.shields.io/badge/Android-companion-3DDC84?logo=android&logoColor=white)
![License](https://img.shields.io/badge/license-Apache--2.0-blue)
![Hackathon](https://img.shields.io/badge/hackathon-2026-8A2BE2)

[Live site](https://seeds-ai.vercel.app/) · [Full buildable source](https://github.com/VishruthSai123/seeds-source) · [License](LICENSE)

</div>

---

## What this repository is

**The evaluated core of Seeds**, with the hackathon feature — **real voice narration of real agent actions** — laid out as directly readable code.

Seeds is a local-first chat app where every contact is a real AI agent. Each bot runs through Claude Code, Codex, Grok, Cursor, a custom ACP agent, or a local/OpenAI-compatible model. It has its own model, memory, working folder, tools, computer, and approval rules.

The complete buildable desktop + Android application lives in the companion repository:

**https://github.com/VishruthSai123/seeds-source**

This repository contains the exact code the evaluator needs to judge the hackathon feature, plus a runnable demo. It is intentionally small so the narration implementation and its integration points are visible without scrolling through generated assets, tests, or documentation media.

## The hackathon feature: truthful call narration

During a call, Seeds speaks the assistant's **own pre-tool sentence** for the action it is about to take. There is no extra model call, no canned progress loop, and no generic “working on it” line.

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

## Run the narration demo

No install is needed. Node 24+:

```bash
node --experimental-strip-types demo/narration-demo.ts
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

This demo imports the same `shared/live-narration.ts` used by the server, so the evaluator runs the real extraction logic, not a copy.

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

## What the full app adds

The companion repository includes the complete desktop app, local server, Electron shell, companion sidecar, Android project, build scripts, icons, and site. This repository keeps the evaluated feature code and its integration points directly readable.

## License

Seeds is open source under the [Apache License 2.0](LICENSE). Required copyright and component notices are in [NOTICE](NOTICE). Seeds is not affiliated with xAI, Meta, OpenAI, or Manus.
