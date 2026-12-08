import assert from "node:assert/strict";

import { AssistantNarrationTracker } from "../server/live-narration.ts";

const tracker = new AssistantNarrationTracker();
const action = { name: "Bash", step: { activity: "command", target: "notepad.exe" } };

tracker.note({ type: "turn.started", threadId: "thread-1", turnId: "turn-1" } as never);
tracker.note({ type: "content.delta", threadId: "thread-1", streamKind: "assistant_text", delta: "I'll open Notepad for you." } as never);
assert.equal(tracker.forTool("thread-1", "turn-1", action), "I'll open Notepad for you.", "the streamed pre-tool sentence is narration");
assert.equal(tracker.forTool("thread-1", "turn-1", action), null, "one sentence narrates one action");

tracker.note({ type: "item.completed", threadId: "thread-1", turnId: "turn-1", itemType: "assistant_text", text: "Done. Notepad is open." } as never);
assert.equal(tracker.forTool("thread-1", "turn-1", action), null, "a result is not narration");

tracker.note({ type: "turn.completed", threadId: "thread-1" } as never);
assert.equal(tracker.forTool("thread-1", "turn-1", action), null, "a finished turn leaves nothing behind");

console.log("tracker verified: 4 cases");
