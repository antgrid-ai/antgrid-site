// The public roadmap's entries. Prose, licensed CC BY 4.0 (see REUSE.toml); the
// code that groups and renders them is MPL-2.0 and lives in ./roadmap.ts.
// The writing rules are in CONTENT.md.
import type { RoadmapEntry } from "./roadmap";

// Review dates record an editorial check, never a build timestamp.
export const LAST_REVIEWED = "2026-12-19";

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
    title: "To-do list",
    description: "Give a project's orchestrator your own to-do list, from a file or your tracker; it orders the work, asks what it needs and works through it.",
    area: "Projects & tasks",
    status: "done",
    update: "Completed: as part of the Orchestrator, you can approve a whole plan with one OK, link items to your tracker's issues and let the orchestrator work through them until something needs you. It imports from or updates your tracker only when you ask.",
    updatedAt: "2026-12-19",
    releaseUrl: "https://antgrid.ai/changelog#v1.20806.1049",
  },
  {
    id: "project-lead",
    title: "Orchestrator",
    description: "Talk to one planning agent per project that runs other agents for you and checks their work against what you asked for.",
    area: "Projects & tasks",
    status: "done",
    update: "Completed: give a project's orchestrator a task from your desktop or phone, answer what it asks and see each goal's proof in the agent's own report. Agents do the work, including merges and pull requests when you ask, and you choose how much they may do without asking.",
    updatedAt: "2026-12-19",
    releaseUrl: "https://antgrid.ai/changelog#v1.20806.1049",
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
