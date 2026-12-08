import { narrationFromAssistantText } from "../shared/live-narration.ts";

const cases = [
  {
    label: "one sentence before a shell action",
    text: "I'll list the current folder and tell you what changed.",
    action: { name: "execute" },
  },
  {
    label: "a result is never narrated",
    text: "Done. The folder has four files.",
    action: { name: "execute" },
  },
  {
    label: "a second action with no new sentence stays silent",
    text: "",
    action: { name: "execute" },
  },
];

for (const item of cases) {
  console.log(`\n${item.label}`);
  console.log("  ->", narrationFromAssistantText(item.text, item.action) ?? "(silent)");
}
