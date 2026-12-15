// The public roadmap's entries. Prose, licensed CC BY 4.0 (see REUSE.toml); the
// code that groups and renders them is MPL-2.0 and lives in ./roadmap.ts.
// The writing rules are in CONTENT.md.
import type { RoadmapEntry } from "./roadmap";

// Review dates record an editorial check, never a build timestamp.
export const LAST_REVIEWED = "2026-12-15";

export const ROADMAP: readonly RoadmapEntry[] = [
  {
    id: "cross-agent-handoff",
    title: "Continue in another agent",
    description: "When one agent hits its usage limit, carry the same task on in a different agent without losing its context.",
    area: "Agent sessions",
    status: "done",
    update: "Completed: you can fork a session into any installed agent. The new session gets the original's full transcript and a short task summary in its own workspace, kept out of git.",
    updatedAt: "2026-10-24",
    releaseUrl: "https://antgrid.ai/changelog#v1.20750.1036",
  },
  {
    id: "scheduler",
    title: "Scheduled agent sessions",
    description: "Run recurring prompts on your desktop and manage schedules from connected devices.",
    area: "Agent sessions",
    status: "done",
    update: "Completed: run recurring prompts on your desktop and manage them from any connected device. Unsaved edits survive, run history points to the next step, and each schedule keeps its own workspace.",
    updatedAt: "2026-10-06",
    releaseUrl: "https://antgrid.ai/changelog#v1.20732.1032",
  },
  {
    id: "public-roadmap",
    title: "Public roadmap",
    description: "Follow what Antgrid is building and what is done.",
    area: "Website",
    status: "done",
    update: "Completed: this page, live on antgrid.ai.",
    updatedAt: "2026-10-05",
  },
  {
    id: "tasks",
    title: "Backlog",
    description: "Give a project's Lead a list of tasks; it orders them, asks what it needs and works through them.",
    area: "Projects & tasks",
    status: "now",
    update: "Building as part of the Project Lead. You'll be able to approve a whole plan with one OK, reorder or drop items, and let the Lead keep going through them until something needs you.",
    updatedAt: "2026-12-14",
  },
  {
    id: "project-lead",
    title: "Project Lead",
    description: "Talk to one planning agent per project that runs other agents for you, checks their work and merges what passes.",
    area: "Projects & tasks",
    status: "now",
    update: "Building. You'll be able to give a project's Lead a task, approve anything it holds back and see what's proven before it's merged, from your desktop or your phone. You'll also choose how much its agents may do without asking. It has had a first run with real Claude Code sessions.",
    updatedAt: "2026-12-13",
  },
  {
    id: "voice-input",
    title: "Voice input",
    description: "Dictate instructions to agents.",
    area: "Agent input",
    status: "next",
    update: "Planned. On-device dictation is built for Windows and Linux and was being tested on Android; work on the rest resumes later. It doesn't cover macOS or iOS yet.",
    updatedAt: "2026-10-05",
  },
  {
    id: "cross-agent-memory",
    title: "Memory",
    description: "Let every agent on your machine remember what earlier sessions in the same project learned, whichever agent learned it.",
    area: "Project context",
    status: "done",
    update: "Completed: the agents on one machine share a memory for each project, and you can search, edit and forget what's in it from the Memory screen. It's off until you turn it on and works in Claude Code, Codex, OpenCode, Cursor, Copilot and Kilo terminal sessions, and in Claude Code, Codex and OpenCode chat.",
    updatedAt: "2026-11-09",
    releaseUrl: "https://antgrid.ai/changelog#v1.20763.1039",
  },
  {
    id: "cross-agent-cross-machine-memory",
    title: "Memory across your machines",
    description: "Carry a project's memory to your other machines, so sessions there can build on earlier work too.",
    area: "Project context",
    status: "next",
    update: "Planned. Memory stays on the machine that saved it until this is built.",
    updatedAt: "2026-10-31",
  },
  {
    id: "native-app-preview",
    title: "Native app preview",
    description: "View native application windows inside Antgrid’s previewer.",
    area: "Preview · Desktop",
    status: "next",
    update: "Planned. Streaming a window works and remote control is built for Windows; work on the rest resumes later.",
    updatedAt: "2026-10-24",
  },
];
