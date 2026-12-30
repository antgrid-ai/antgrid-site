// The changelog's hand-written notes. Prose, licensed CC BY 4.0 (see REUSE.toml);
// the code that renders it is MPL-2.0 and lives in ./changelog.ts.
//
// Register is Human (brand: support replies, outreach, changelog, blog): "you"
// for the reader, "we" only to own something, contractions, British spelling,
// no em dashes. A release note is one person
// telling another what changed and, where it helps, what was wrong before. It
// is not a PR title with the prefix filed off: the generated notes on GitHub
// already carry those, this page exists because they are unreadable to anyone
// who did not write them.
//
// The full writing rules, with an example, are in CONTENT.md.
import type { Note } from "./changelog";

/**
 * Hand-written notes, keyed by tag. Add a key, write the lines, done.
 *
 * A key that matches no release is surfaced by `ORPHAN_NOTES` in ./changelog.ts
 * and pinned by tests/unit/changelog.test.ts rather than being silently dropped at build
 * time — a typo'd tag would otherwise cost someone their writing with no error
 * anywhere.
 */
export const NOTES: Record<string, Note> = {
  "v1.20815.1051": {
    lines: [
      ["changed", "Action needed: Codex: if your orchestrator runs on Codex, update Codex to 0.145.0 or later, or it won't start. On some models an orchestrator could start Codex subagents that Antgrid didn't show you or ask you about. That's now turned off, which needs the newer Codex."],
      ["new", "Ask an orchestrator a question that takes some digging and it can start an agent to research it in your own folder, told to change nothing. The task ends as Answered, under Research in the Tasks tab, where Read opens the full answer. A very long answer may be cut."],
      ["new", "An orchestrator's task can now stop between goals, for your OK or for you to check something. The task shows where, as “Stops here for your OK” or “Stops here to check”, and frees its slot while it waits for you. The agent is told to stop there, not forced to."],
      ["changed", "An orchestrator's finished tasks now show as Ready for review until you press Mark done, or for 5 days, down from 7. If you'd left it at 7 days, it's now 5. Pick 1 day, 3 days or never at the top of the Tasks tab."],
      ["new", "When an orchestrator's task is done but its agent's folder was kept, the task's page now says why and where it is, with Remove copy to delete it. Folders with uncommitted changes, or commits that aren't on any branch, are never removed automatically."],
      ["changed", "An orchestrator's to-dos now sit in the Tasks tab with its tasks, and a switch there shows Decisions. The sidebar lists only open tasks, and once none are open it shows how many are left to review."],
      ["changed", "An orchestrator's agents with their own copy of the project are now told to check that a request suits it, and to raise doubts with you before they build."],
      ["changed", "An orchestrator's agent can now squash or amend commits, or delete a branch, when your own words ask for exactly that. Before, it never would."],
      ["fixed", "Claude Code: an orchestrator could miss an agent's report if a message reached that agent as its turn was ending. Messages now wait."],
      ["fixed", "When you answered several questions on one card, an orchestrator read only the first answer and asked the rest again. It now gets them all."],
      ["fixed", "When you dropped or changed a goal, an orchestrator's agent could keep working from the old one. It's now told."],
      ["fixed", "A terminal could lose its first output, or look like it was still running after a command that ended very quickly. Neither happens now."],
      ["fixed", "Files, diffs, search results and machine lists could look empty when they'd failed to load. They now say what went wrong."],
      ["changed", "Revert conversation, Kill terminal and resetting an orchestrator's data now ask you to confirm first."],
      ["fixed", "Claude Code: chat showed a Revert conversation button that did nothing. It's gone; Codex and OpenCode chats still have it."],
      ["changed", "When you commit with new files that aren't tracked yet, Cancel now commits nothing, and Commit edits only is a button of its own."],
      ["changed", "You can now resize panes, rename sessions, crop images and expand command output from the keyboard. Arrow keys move a divider or a crop edge."],
      ["fixed", "Mistral Vibe 3 on Windows: prompts Antgrid sent, such as messages from other sessions, sat unsent in Vibe's input box. They're sent now."],
      ["fixed", "Mistral Vibe 3 on Windows: every turn showed a hook warning, and continuing the session in another agent could fail. Neither happens now."],
      ["fixed", "Claude Code: in chat, prompts you typed while a turn was running disappeared after a reconnect or resume. They now stay."],
      ["fixed", "Claude Code: a prompt with a pasted image, typed during a running turn, was missing when you continued in another agent. It's now carried over."],
      ["fixed", "Codex: in chat, a turn ended by Codex's own approval reviewer looked like you'd stopped it. You now see Codex's message and its reasons."],
      ["fixed", "Codex on Windows: since v1.20808.1050, pressing Esc could show “Hook failed” under the interrupted turn. It no longer does."],
      ["fixed", "Codex: automatic names for a reverted or forked session ignored its earlier turns. They now take them into account."],
      ["fixed", "Copilot: stopping a session in the middle of a turn lost that turn from Copilot's history. Copilot now gets to exit cleanly and keep it."],
      ["fixed", "Kimi 2.10 and later: since v1.20808.1050, a terminal turn was marked finished when one of its subagents finished. It now waits for the turn."],
      ["fixed", "Kimi 2.10 and later: since v1.20808.1050, a terminal turn that failed on a provider error stayed marked as working. It now shows the error."],
    ],
  },

  "v1.20808.1050": {
    lines: [
      ["security", "Claude Code: with an orchestrator's Workers set to Default, its agents took the permission mode from your own Claude Code settings, so they could act without asking you if that mode allowed it. Default now asks. Affected: v1.20806.1049."],
      ["changed", "An orchestrator's done and cancelled tasks now close by themselves after 7 days, or 7 days after your last message about one, and their agents' folders are removed. Pick 1 day, 3 days or Never at the top of the Tasks tab. A folder with uncommitted changes is kept, and so is any branch that hasn't been merged."],
      ["changed", "An orchestrator's chat now has one bar under it that counts what needs you, what's working and what's waiting. Click it for the new Tasks tab, which groups tasks by state and links to their agents' sessions. Approvals and questions sit above the bar as one card you step through."],
      ["fixed", "An orchestrator could stall when running tasks needed one with no free slot. A task can now pause until that one is done."],
      ["new", "In an orchestrator's chat, click the context ring for Compact context or Start fresh. Starting fresh opens a new chat and keeps the tasks, to-dos and decisions, but forgets anything you only talked about."],
      ["changed", "When you ask an orchestrator for a task in the chat, it can now start it on your words, without a draft for you to approve. A task that works in your own folder still waits for you to start it."],
      ["changed", "You can now close a cancelled orchestrator task. Before, only finished ones had Close task."],
      ["new", "Antigravity 1.4, Kimi and Mistral Vibe 3 terminal sessions now report when they start and finish a turn, so their status follows the agent. Antigravity and Vibe also report when they need you."],
      ["fixed", "Copilot: a session could stay marked as working after its turn ended, until you stopped it. It now clears when the turn ends."],
      ["fixed", "Claude Code: a question in a terminal session sent you two notifications. It now sends one."],
      ["fixed", "Claude Code: prompts you typed while a terminal turn was running were missing when you continued the session in another agent. They're now carried over."],
      ["fixed", "Codex: Antgrid could wrongly decide a working terminal session had stopped reporting its status. It no longer does."],
      ["fixed", "Codex: in chat, a request to verify it's you showed as raw JSON. It's now a card with Verify and Decline."],
      ["fixed", "Codex: in chat, an answer Codex had hidden or blocked could still show its original text. It now says Codex hid or blocked it."],
      ["fixed", "Codex 0.157 and later: terminal sessions opened with a “Running without the shared background server” banner. Antgrid now starts Codex so it doesn't show."],
      ["fixed", "Mistral Vibe 3.2.5 and later: a session's opening prompt could be lost to Vibe's sign-in screen and open your browser. It now waits."],
      ["fixed", "Mistral Vibe: an install made with pip's --user option wasn't found. It is now."],
      ["fixed", "Antigravity: renaming a conversation with F2 in its /resume picker didn't rename the session. It now does, once Antigravity has named the conversation."],
      ["fixed", "OpenCode 2: a fork into another agent didn't say where some cut-short shell results were saved, such as one very long line. It now does."],
      ["changed", "On desktop, a pop-up with a button, such as Retry or Update, now stays until you use it or close it. Click anywhere on an agent's notification to open its session."],
      ["changed", "Scheduler's table now has a Status column that says Running, Needs input or Scheduled, instead of only an icon."],
    ],
  },

  "v1.20806.1049": {
    title: "Orchestrator",
    lines: [
      ["new", "Each project can now have an orchestrator: a Claude Code or Codex agent you talk to that turns your requests into tasks, starts an agent for each and checks every goal against that agent's report. Open it from Orchestrators in the sidebar. It doesn't change files itself: its agents do the work, including merges and pull requests when you ask."],
      ["new", "An orchestrator's To-do list takes a file, issues from your tracker through the MCP servers you've set up, or a plan you talk through, and one OK confirms the lot. With keep going on, it starts each item in order as agents free up. It updates your tracker only when you ask."],
      ["changed", "Handler is gone, replaced by the orchestrator. Its tab and cards no longer show, and a project's leftover Handler files are removed the first time you start its orchestrator."],
      ["changed", "Chat on desktop is easier to read, with wider margins, larger text, tables that fit the width and your prompt in its own block. A reply's time and token line now shows when you hover over it."],
      ["new", "In Claude Code, Codex and OpenCode chat, Deny on a permission prompt now asks “What should it do instead?”. Anything you write there goes to the agent with the denial."],
      ["fixed", "Claude Code: in chat, the context ring could read near 0% after each turn. It now shows how much context the session holds."],
      ["changed", "Under Remote access, “Orchestrator: may drive other machines” is now called “Agents may drive other machines”. It works as before."],
    ],
  },

  "v1.20802.1048": {
    title: "Clearer chat",
    lines: [
      ["new", "New Session now lets you pick the model and effort for a chat session before it starts. They open on the last ones you used with that agent on that machine. They appear once that machine has run a chat session with that agent, and are hidden in a narrow desktop window."],
      ["changed", "In Claude Code, Codex and OpenCode chat, tool rows now read as summaries, such as “Read src/app.ts”, and a run of reads and searches folds into one Explored row you can expand. Expanding a shell row shows the full command, with Copy."],
      ["new", "Claude Code: in chat, when Claude asks several questions at once, they all show in one card, a tab each, with multi-select, option descriptions and previews. You can skip a question, add a note or reply in your own words instead. Before, only the first question showed and Claude never heard about the rest."],
      ["fixed", "Codex: in chat, approvals for MCP tools such as browser use showed as a box asking for JSON and were declined. They're now Allow or Deny."],
      ["fixed", "Codex: in chat, a long command in a permission prompt could push Allow and Deny off screen. Now it scrolls and they stay visible."],
      ["fixed", "New Session could say it couldn't check a connected machine's coding agents, or call the machine offline, while its lists were still loading. It now waits."],
      ["fixed", "Kimi on Windows: a new session's opening prompt, Handler replies and messages from other sessions sat unsent in Kimi's input box. They're sent now."],
      ["fixed", "Kimi 2.8.1 and later: a prompt sent as a session started could pick Switch on a Kimi startup screen, changing your model or settings. It now waits for you."],
      ["fixed", "OpenCode 2.4.6 and later: a paused or ended OpenCode Go subscription showed as a generic agent error. It now shows as Sign-in required."],
      ["fixed", "Mistral Vibe 3.2.2 and later: continuing a session in another agent dropped the part you'd summarised with /rewind. It's now carried over."],
      ["fixed", "On Scheduler's Next 24 hours strip, hour labels could cover “now” or run past the edge at some times of day. They no longer do."],
    ],
  },

  "v1.20800.1047": {
    title: "Projects first",
    lines: [
      ["changed", "The desktop sidebar now starts from your projects. Sessions are grouped by date or by project, where a repository on several machines shows once, and sessions waiting on you sit on top under Needs you. The Recent tab is gone, and a machine menu picks which machines show."],
      ["changed", "On desktop, New Session puts the prompt in the middle, above a line that reads as a sentence: project, machine, branch and whether it gets its own worktree. Click any part to change it."],
      ["changed", "Appearance in App Settings now offers Carbon's White, Gray 10, Gray 90 and Gray 100 themes, or System, and six accent colours. The terminal follows the theme too. The old presets are gone: a light one becomes White and a dark one Gray 100."],
      ["changed", "On desktop, App Settings opens as a dialog over the screen you were on, with a search field and a list of sections. Terminals behind it stay connected."],
      ["changed", "The Git tab has one main button that follows what's next, such as Commit, Push or Publish branch, with Pull and the rest in its menu. History shows one line per commit and marks the ones you haven't pushed."],
      ["changed", "Remote in the title bar is now a button with a green dot while remote access is on. A remote session's machine name follows the session title, and the branch has moved to the session's ⋮ menu."],
      ["changed", "The Memory screen lists memories by title and opens each one as a document, its summary leading and its body rendered as Markdown. An image in a memory isn't loaded when you view it; it shows as a chip instead."],
      ["fixed", "When a machine took a few seconds to connect, chat, Scheduler and Memory showed an error with Retry. They now say they're connecting and wait."],
      ["changed", "In chat, a long session now opens on its latest 30 turns. Load earlier messages at the top brings in the rest."],
      ["fixed", "The Git tab could go stale and miss commits or pushes made in a terminal. It now refreshes when the repository changes."],
      ["changed", "Antgrid now fetches only for the project you're looking at, every three minutes while its Git tab is open, instead of for every project you'd opened."],
      ["fixed", "A failed background fetch could leave hundreds of megabytes of temporary pack files in a repository. They're now removed, and leftovers over a day old go at the next fetch."],
      ["fixed", "Tamil and other Indic words in a terminal still looked squeezed. They can now use part of the blank cell after them."],
    ],
  },

  "v1.20795.1045": {
    title: "A new look",
    lines: [
      ["changed", "The desktop app has a new look. Every screen, from the projects drawer to chat, the terminal and App Settings, now follows one design system based on IBM's Carbon."],
      ["security", "Kimi 2.9: a prompt queued while a session started, such as a Handler reply, could be typed into Kimi's renamed “Trust this project?” dialog and trust the project. It now waits until you've answered the dialog yourself. Affected: v1.20787.1043 and earlier, with Kimi 2.9 or later."],
      ["changed", "If your project's antgrid.yaml has workspace setup steps, a new isolated session's agent now starts alongside setup instead of waiting for it to finish. Set startAgent: afterSetup there to keep it waiting."],
      ["fixed", "Windows: Indic text in a terminal, such as Tamil in Claude Code, lost characters and spaces or split words. Terminal output now arrives unchanged."],
      ["fixed", "Codex on Windows: prompts from Handler or other sessions, and a new session's opening prompt, sat unsent in Codex's input box. They're sent now."],
      ["fixed", "Codex on Windows: a prompt sent as a session started could pick the Administrator option on Codex's sandbox setup screen. It now waits for you."],
      ["fixed", "Claude Code: pressing Esc at a question or permission prompt left the session marked “needs you”. It now clears."],
      ["fixed", "Kilo: session naming and Handler used the settings of the folder the bridge was started in, not your project's. They now use your project's."],
      ["fixed", "OpenCode 2: a fork into another agent didn't say where a cut-short shell result's full output was saved. It now points to the file."],
      ["fixed", "A lapsed sign-in told you to check your plan, which was never the cause. It now says to retry, or sign out and back in."],
    ],
  },

  "v1.20787.1043": {
    lines: [
      ["changed", "Gmail addresses no longer get an emailed sign-in link or email sign-up. Choose Google on the sign-in screen instead, and an existing account with that address links to it the first time."],
      ["changed", "If your email address or its domain can't receive mail, sign-in now says so straight away instead of sending a link that never arrives."],
      ["fixed", "Remote sessions could stay disconnected after a long network outage until you restarted Antgrid. Both ends now keep retrying, and pull-to-refresh starts a fresh connection."],
      ["fixed", "Tamil, Hindi, Bengali and other Indic text in a terminal was squashed and pushed the text after it out of place. It now fits its own columns."],
      ["fixed", "OpenCode 2.4: chat sessions listed no models and missed commands added by plugins. Both show now."],
      ["fixed", "OpenCode 2.4: session naming used your default model instead of a small one from the same provider. It uses the small one again."],
      ["changed", "Known issue: Claude Code counts some Indic vowel signs as taking no space, so its rows of Indic text can drift out of line until the screen redraws."],
    ],
  },

  "v1.20781.1042": {
    lines: [
      ["changed", "Action needed: update Antgrid on every machine whose sessions message each other, then restart any agent session that was already running so it gets the new message tools. Updating clears past session messages once, and a machine on an earlier version can't leave this one a mailbox message."],
      ["changed", "Messages between your sessions now reach the agent by themselves: straight away if it's idle, otherwise when its turn ends. Before, a message could wait in a mailbox until the agent checked. If the session it's for is stopped on another machine, Antgrid starts it first, when that machine's “Reachable by agents” and your machine's “Orchestrator: may drive other machines” are on."],
      ["changed", "The Messages item is gone from a session's menu, so the app no longer shows what sessions sent each other. Agents can still read the history of their own threads."],
      ["new", "In a terminal on another machine, you can now paste files you copied in File Explorer or Finder. Antgrid uploads each one, up to 20 MB, to that machine and types its path without pressing Enter. Folders aren't supported."],
      ["changed", "If the computer you pick has no coding agent, the New Session page now says so and shows how to install one, then lets you check again. It used to switch quietly to a custom command, which is now under Advanced. The first-run checklist asks you to set up a coding agent instead of arming Handler."],
      ["fixed", "Pasting several lines into a terminal session, such as Claude Code, could cut the text short. The whole paste now arrives in one piece."],
      ["fixed", "Antgrid's bridge left a 492 KB file in your temp folder every run, adding up to gigabytes. It no longer does; old ones aren't removed."],
      ["fixed", "Windows: a browser preview hidden behind another tab kept rendering and used CPU. It now pauses while hidden and keeps its page."],
      ["fixed", "Mistral Vibe 3: forking a session carried none of its conversation. Forks now include it, compaction summaries too."],
      ["fixed", "Mistral Vibe: a session was renamed each time Vibe changed state, picking up markers such as “>>” or “Task Complete”. Its name now stays put."],
      ["fixed", "OpenCode 2: chat sessions listed none of OpenCode's own commands, and from 2.2.7 no modes either. Both show now."],
      ["fixed", "OpenCode 2: after a compaction, Handler and session naming missed the recent turns OpenCode kept. They now read them."],
      ["fixed", "OpenCode 2.2.7 and later: session naming used your default model instead of a small one from the same provider. It uses the small one again."],
    ],
  },

  "v1.20768.1041": {
    lines: [
      ["new", "You can now open Memory on your phone, and manage any of your machines' Memory from any device, as you already could with Scheduler: pick the machine in the Memory screen's header. That machine has to be online with remote access on, and its memory still stays on it."],
      ["new", "Memories can now have a title and a short description, which show in the Memory screen and which agents are asked to fill in when they save. You can add or change them when you edit a memory. A memory's text can now be up to 16 KiB, up from 4 KiB."],
      ["fixed", "Claude Code: with Memory on, sessions often saved nothing because nothing told them Memory was on. Each session is now told when it starts and after compaction."],
      ["fixed", "Scheduler could wait up to 90 seconds before saying a machine was offline. It now says so after 20 seconds."],
      ["fixed", "With agents working, status animations redrew every frame and the host resent unchanged terminal screens. Animations now redraw ten times a second, and unchanged screens aren't resent."],
      ["new", "The sample project now has example memories, so you can try the Memory screen before connecting a machine. Changes there reset each time you open it."],
    ],
  },

  "v1.20766.1040": {
    lines: [
      ["new", "Memory now works in Claude Code, Codex and OpenCode chat sessions, as it does in terminal sessions. A chat session already running needs a restart, which the Memory screen offers."],
      ["changed", "A new install now follows your system's light or dark mode. Existing installs keep their theme: turn on “Follow system light/dark” in App Settings to switch."],
      ["changed", "Memory now opens beside the sidebar, as Scheduler does, instead of over the whole window."],
      ["fixed", "OpenCode 2: since v1.20763.1039, naming a session could leave OpenCode's background service keeping sessions only in memory, so they could be lost. That's fixed."],
      ["fixed", "OpenCode: on a 1.x install, Antgrid's update and its error message now use “opencode upgrade --major”, since a plain “opencode upgrade” stays on 1.x."],
      ["fixed", "Deleting a session from the sidebar's ⋯ menu did nothing when refused, as with uncommitted changes. It now offers Force delete or says why."],
      ["fixed", "On your phone, a file attached to a terminal lost its progress after the picker closed, and its path often wasn't typed. Both work now."],
      ["fixed", "Copilot: forking a long session carried only its terminal scrollback once Copilot 1.0.106 or later had split its log. It now carries the full transcript."],
      ["fixed", "OpenCode 2: in chat, sign-in errors and cancelled runs showed as unknown errors. They now say what happened."],
      ["fixed", "With “Follow system light/dark” on, picking a theme it wouldn't show did nothing visible. Picking one now turns following off so your choice shows."],
      ["fixed", "When an agent read a session-message thread, the messages it had sent looked like ones it received. Each now shows sender and recipient."],
    ],
  },

  "v1.20763.1039": {
    title: "Memory",
    lines: [
      ["changed", "Action needed: OpenCode: Antgrid now needs OpenCode 2 or later, in terminal and chat sessions. Run “opencode upgrade”: with an older install, an OpenCode session won't start and the error says why."],
      ["changed", "Action needed: update Antgrid on every machine whose sessions message each other. This release can't exchange session messages with earlier ones, and updating clears past session messages once."],
      ["new", "Your agents can share a memory for each project on a machine, so a fix Codex worked out yesterday is there for Claude Code today. Turn it on from the Memory screen, where you can search, edit and forget what's saved; it stays on that machine. It works in Claude Code, Codex, OpenCode, Cursor, Copilot and Kilo terminal sessions, not chat, and a session already running needs a restart, which the screen offers."],
      ["new", "Agents can now start, prompt and stop sessions on your other machines, not only message them. It's on by default: turn off “Orchestrator: may drive other machines” under Remote access on the machine that asks, or “Reachable by agents” on the one it asks. A session started this way can't skip approvals."],
      ["changed", "Messages between sessions on different machines now travel through our relay, sealed so only the receiving machine can read them, instead of relying on the Antgrid app to carry them. A message sent while the other machine is off waits until it's back, and each one shows whether it's held, relayed, delivered or refused."],
      ["changed", "Claude Code, Codex and OpenCode chat sessions now load your own settings and MCP servers, and get Antgrid's tools, as terminal sessions do. Claude Code chat also keeps an ANTHROPIC_API_KEY set in your environment, which it used to remove."],
      ["changed", "The New Session page's Recent list now groups by project, and the same project on two machines is one group. The Machine and Status chips still switch it."],
      ["new", "Hover over the host chip in the title bar to see the host's CPU use alongside its memory."],
      ["new", "On desktop, hover over a row in the file tree to see its full path."],
      ["fixed", "Claude Code: a session closed before you sent anything couldn't be reopened. It now starts a fresh conversation instead."],
      ["fixed", "If signing out couldn't finish, the app crashed. It now asks you to restart Antgrid and try again."],
      ["fixed", "The app could crash when a connection to one of your machines timed out in the background. It no longer does."],
      ["fixed", "Codex: in chat, rate limits, session budget limits and dropped connections showed as unknown errors. They now say what happened."],
      ["fixed", "OpenCode: sessions signed in with ChatGPT were never named. OpenCode and Kilo now name sessions with the model each uses for its own titles."],
      ["fixed", "Claude Code: a reopened chat showed compaction summaries, task notifications and ! shell commands as your messages. It no longer does."],
      ["fixed", "iPhone: notifications from a machine weren't set up if it connected while your phone was locked. Antgrid now retries when you return to the app."],
      ["fixed", "Kimi: forking a session migrated from the older kimi-cli carried only your prompts. Forks now include its replies and tool calls."],
      ["fixed", "The preview's element picker now turns off when it can't start, instead of showing as on while doing nothing."],
    ],
  },

  "v1.20756.1038": {
    lines: [
      ["changed", "Notifications are titled with the session's name, even for the session you were in, and the body starts with a symbol for the kind: ✅ done, 🔐 permission, ❓ question, ⏸️ idle, ⚠️ error."],
      ["fixed", "Codex: a message queued while Codex starts is held behind its update prompt and hooks-review screen, so it can't pick “Update now” and close the terminal."],
      ["fixed", "Files with no preview, such as binaries, now show a Download button instead of an error."],
      ["fixed", "Search in files returned nothing outside a git repository when ripgrep wasn't installed, and hid errors such as an invalid regex. Both now work or say why."],
      ["fixed", "Closing a terminal tab now removes it for good, instead of it coming back on every launch. The host needs this release too."],
      ["fixed", "The New Session agent menu listed every agent while it was still checking which are installed. It now says it's checking."],
      ["fixed", "Sessions on your other machines took a minute or more to appear in the session list. They show up sooner."],
      ["fixed", "Fork and Handler could miss a Codex session's recent messages when its transcript was full of large tool output, such as images. They now read everything since the last compaction."],
      ["fixed", "Codex: sessions compacted by Codex 0.146 to 0.156 showed an empty transcript. Your own messages show again."],
      ["fixed", "Kilo: forks now carry the session's board."],
      ["fixed", "Claude Code: a session isn't named after a background-task notification any more."],
      ["fixed", "Copilot: stopping a session now asks it to exit with two Ctrl-C presses, instead of waiting out the grace period and force-killing it."],
      ["fixed", "macOS: the host RAM chip showed a Mac as nearly full. It now reports used memory the way Activity Monitor does."],
      ["fixed", "macOS: a project reached through a symlink returned files from its isolated worktrees when you searched in files."],
    ],
  },

  "v1.20752.1037": {
    lines: [
      ["changed", "The Git panel lists Staged Changes and Changes as separate groups in one scroll, conflicts first, each with its own Unstage All or Discard All. Discarding a file under Changes leaves its staged edits alone. A refused commit keeps your message, and a commit can't start during a pull, push or publish."],
      ["fixed", "A commit with nothing staged now says “Nothing staged to commit” instead of “git commit failed”."],
      ["fixed", "The Fork session dialog no longer hides its agent choice the first time you open it; the list fills in when the machine answers."],
      ["changed", "Forks now default to This workspace for every agent, so your uncommitted changes come along. Before, a fork into the same agent defaulted to New workspace."],
      ["new", "File viewers have a Download button. On Android it opens the system Save as screen, with Share beside it; on iPhone it opens the share sheet, where you can save to Files."],
      ["new", "Markdown previews now open links to files on your machine, such as file: URLs, absolute paths and Windows drive paths, instead of refusing them. A file: link that names another computer is still refused, so a link can't send your machine to a network share."],
      ["new", "Remote access lists each connected device's model, and its memory while it's online. Hover over the host chip in the title bar to see the host's memory."],
      ["changed", "Select text, Paste and Copy host clipboard have moved from the terminal's quick actions bar into the session menu."],
      ["fixed", "Clicking in a terminal without selecting anything no longer freezes its output."],
      ["fixed", "A notification from another session now names that session, with the agent's own title moved into the body."],
      ["fixed", "Windows: clicking an Antgrid notification now opens the copy that's already running instead of starting a second one."],
    ],
  },

  "v1.20750.1036": {
    title: "Carry on in another agent",
    lines: [
      ["new", "You can now fork a session into a different agent and carry on with the same context, say when one runs out of quota mid-task. A fork into another agent works in the same workspace by default, so your uncommitted edits come along. The new agent reads the old one's transcript from a file in your project that's kept out of git."],
      ["security", "A prompt queued while an agent started, such as a message from another session or a Handler reply, could be typed into the agent's folder-trust dialog and pick the highlighted option, which for Codex and Kimi trusts the folder. It now waits until you've answered the dialog yourself. Affected: v1.20711.1020 to v1.20746.1035, and possibly earlier releases."],
      ["fixed", "Refreshing a stuck connection, or cancelling one project, no longer disconnects other projects open on the same machine for good."],
      ["fixed", "The app no longer crashes when a machine reconnects while its old connection is still closing."],
      ["fixed", "A single failed read of Scheduler's storage no longer turns schedules off until you restart; they resume as soon as the storage can be read."],
      ["fixed", "Codex: forks, session names and Handler see the conversation again, including in sessions Codex has compressed, rolled back or compacted."],
      ["fixed", "Codex: undoing a turn in a chat works again."],
      ["fixed", "Claude Code: sessions are no longer named after a slash command or a compaction summary."],
      ["fixed", "Claude Code: Handler no longer mistakes request logs for the conversation."],
      ["fixed", "Claude Code: an account hold or credential error now reaches you, instead of Handler telling the agent to carry on."],
      ["fixed", "Copilot: sessions take their name from your first prompt, since generating one would cost a Copilot request, instead of staying “Session N”."],
      ["fixed", "OpenCode: slash commands that take no arguments now run instead of failing."],
      ["new", "The sample project now has a working Scheduler, with example schedules and simulated runs, so you can try it before connecting a machine. Anything you make there is gone when you leave the sample."],
      ["fixed", "Without a machine connected, Scheduler explains what it needs instead of showing an error every five seconds."],
      ["fixed", "Errors in Files, Git, Preview and settings now give a readable message instead of a raw exception."],
    ],
  },

  "v1.20746.1035": {
    lines: [
      ["security", "Windows: punctuation in an opening prompt, including a scheduled one, could run as commands in the Windows command shell. Prompts are now escaped and reach the agent as text. Affected: Windows releases up to v1.20738.1034; we haven't pinned down when it started."],
      ["fixed", "Windows: launches keep quoted arguments, paths with spaces and opening prompts intact, sending any prompt too long for the command line after launch."],
      ["changed", "Windows: extra agent arguments are now passed as arguments. Shell operators, redirections and dynamic variables such as %CD% stay literal; ordinary environment variables still expand."],
      ["new", "Kimi and Kilo: terminal sessions can resume a conversation and fork natively. A Kimi fork into a new workspace uses a transcript handoff instead, because Kimi's native fork keeps the original workspace."],
      ["fixed", "Opening your phone's notification shade or a system dialog no longer resets a healthy connection when you return."],
      ["fixed", "A file you attach is no longer lost if the connection drops while the file picker is open; it uploads once the connection recovers."],
      ["new", "Markdown links printed in the terminal can now open a preview of files outside the session's workspace, including plans and reports an agent saves elsewhere."],
    ],
  },

  "v1.20738.1034": {
    lines: [
      ["new", "In a remote terminal, you can now copy text from the host's clipboard to the device you're using. A setting on that device turns off copies started by terminal programs."],
      ["fixed", "Selecting terminal text now holds the view still while output continues, so copying doesn't chase a moving screen."],
      ["new", "Terminal history has a Copy action on touch screens."],
      ["new", "You can schedule a prompt to run once, alongside recurring schedules, for supported agents while the desktop app is open. The schedule editor shows upcoming runs and gives each chat schedule its own permission mode."],
      ["changed", "With the desktop app open again, recurring schedules now catch up the most recent missed run unless the next is less than fifteen minutes away. Earlier misses are recorded together, and you can choose to skip catch-up instead."],
      ["new", "The browser preview has Clear site data. The app also clears supported preview data when a port changes project and when you sign out. Clearing affects all previews and signs you out of their dev apps; older Android WebViews keep some data."],
      ["fixed", "Terminal hyperlinks with a relative target, such as OpenCode's, now open in the Files tab at the line they name instead of being refused."],
      ["changed", "Phone controls are easier to tap."],
      ["new", "Image previews zoom with a pinch or the mouse wheel."],
      ["changed", "Long lines and wide tables show a scrollbar, so you can see there's more."],
      ["fixed", "Undelivered push notifications now expire after twelve hours, so a phone coming back after days offline doesn't receive a backlog of old agent updates."],
      ["new", "You can open support chat from the sample project without signing in."],
    ],
  },

  "v1.20732.1032": {
    lines: [
      ["new", "You can schedule prompts for supported agents to run while the desktop app is open. Manage schedules from connected devices, review each run and open its session when it needs your input."],
      ["fixed", "Resending a sign-in link no longer fails when the old link's expiry arrives mid-resend."],
      ["new", "The sign-in page shows how long until you can resend a link."],
      ["new", "The site has a public roadmap, so you can see what we're building and what's still under consideration."],
    ],
  },
  "v1.20731.1031": {
    lines: [
      ["new", "Help lives in the main menu now, with support, logs, version information and a way to check for updates yourself."],
      ["changed", "The app does less work while you type, while an agent streams a reply and while files change. Long conversations, search results and terminal scrollback no longer make every small update reprocess everything already on screen."],
      ["fixed", "Moving the mouse over an agent terminal no longer floods it with motion reports. We cap those reports at twenty a second."],
      ["fixed", "A temporary connection failure no longer leaves your phone stuck on a permanent refusal. You can also share its log files from the app when something goes wrong."],
      ["changed", "The web sign-in page remembers which method you last used, so coming back doesn't mean guessing which button got you in."],
    ],
  },
  "v1.20729.1030": {
    lines: [
      ["new", "File paths and bare web addresses printed in the terminal are clickable. A file opens at the line the agent named, a folder is revealed in the tree, and relative paths resolve from that terminal's working directory. They keep the terminal's colours and underline on hover."],
      ["changed", "The Git panel has an inline commit box, so writing a commit stays beside the changes you're reviewing."],
      ["fixed", "Old git results and workspace notices no longer announce themselves again when you open a session or switch focus. Errors and agent notifications also reach you while the New Session screen is open."],
      ["fixed", "Session status no longer gets stuck needing you after an abandoned prompt or a local slash command. OpenCode's permissions and questions reach Antgrid again, and a question still waiting for an answer keeps its status."],
      ["fixed", "Windows packages declare the firewall rules the bridge needs for remote connections."],
      ["fixed", "Android notifications use a monochrome Antgrid icon rather than a solid block."],
    ],
  },
  "v1.20727.1029": {
    title: "A steadier remote connection",
    lines: [
      ["changed", "Action needed: update the app and the bridge to this release together. Remote terminal, file and preview traffic now travels over an encrypted connection between your authorised devices; our server carries only account and connection control."],
      ["changed", "The browser preview forwards the dev server's traffic without rewriting HTTP headers or cookies. It supports local HTTPS too, and keeps its address through a reconnect."],
      ["new", "The phone terminal has a key bar with sticky Ctrl and Alt, a one-tap Ctrl+C and a prompt box for composing before you send. Long-press the keyboard key when you need to type directly into the terminal."],
      ["new", "You can sign in with Apple on the web, on iOS and through the browser on macOS. Other iOS sign-in flows stay inside the app."],
      ["fixed", "Returning to a session on your phone catches the conversation up with what happened while you were away."],
      ["fixed", "Bringing the desktop window into focus no longer drops connected phones, and renewing account tokens no longer knocks an otherwise valid connection offline."],
      ["security", "With the remote-access switch off, earlier releases still let remote commands and preview connections through. Every remote surface honours it now, as agent exchanges have since v1.20715.1023."],
      ["security", "Revoking a device from your account takes effect even when no project is open."],
      ["fixed", "Remote-access controls recover after the bridge starts, and launching the app no longer flashes a false request to restart the bridge while it's still warming up."],
      ["fixed", "Session status no longer reads “working” or “needs you” long after the agent has moved on, such as after a finished command or an ignored Esc."],
      ["changed", "App notices stack at the bottom of the window, with repeated notices replacing themselves. Following a local link opens the right preview tab even when the preview isn't on screen."],
    ],
  },
  "v1.20719.1027": {
    lines: [
      ["fixed", "Signing in on macOS survives an app restart. The notarised app can now use the keychain where it stores your credentials."],
      ["fixed", "Agent terminals consistently advertise colour support, including on Windows."],
    ],
  },
  "v1.20719.1026": {
    lines: [
      ["new", "The site and your web account have a light theme. They follow your system setting, with a switch when you'd rather choose yourself."],
      ["fixed", "An agent turn inferred from terminal activity no longer stays open forever when its end wasn't reported."],
    ],
  },
  "v1.20717.1025": {
    lines: [
      ["fixed", "Remote connections no longer lose data while redialling, and notice a dead connection sooner."],
      ["fixed", "A bridge that started in local mode can answer an exchange from another agent after it connects remotely."],
    ],
  },
  "v1.20716.1024": {
    lines: [
      ["changed", "The file tree loads folders as you expand them instead of fetching the whole repository. Large projects have less to send before you can start browsing."],
      ["new", "The tree shows git-ignored files too. Collapse and reopen a folder to refresh them; file search and agent mentions still leave ignored files out."],
    ],
  },
  "v1.20715.1023": {
    lines: [
      ["fixed", "Replies to exchanges between agents arrive, and a refused exchange says so instead of leaving the sender waiting."],
      ["security", "Incoming agent exchanges respect the machine's remote-access switch."],
      ["fixed", "Narrowing a terminal pane no longer leaves the agent's full-screen display at its old width."],
    ],
  },
  "v1.20714.1022": {
    lines: [
      ["changed", "Handler's backlog numbers its items instead of labelling them with a status word most of them share, so a dependency can point at the one it's waiting on. The sheet no longer says your sentence twice in two voices."],
      ["changed", "The bar above the prompt says what Handler is actually doing, and the lens row is legible."],
      ["fixed", "Switching sessions no longer resizes the agent terminal in front of you. It used to open at the previous session's width and correct itself a frame later. Pane dividers belong to their session too, so dragging one doesn't move it everywhere else."],
      ["new", "The site has a blog, for the things that need more room than a release note."],
    ],
  },
  "v1.20713.1021": {
    lines: [
      ["changed", "Antgrid's source is MPL-2.0. The relay and the web service stay Elastic 2.0; everything else, including the wire format and the Dart relay client, is MPL now."],
      ["fixed", "Remote sessions were timing out with nothing to explain it. A request the bridge refused was dropped in silence, so the app waited for an answer that was never coming. Every refusal is answered now."],
      ["fixed", "A burst of output that outran the terminal used to cost you the display for the rest of the run. It costs you the burst instead, and the app tells you what it dropped."],
      ["fixed", "Handler was judging on far less than it thought. It asks for twenty messages of context and was usually getting one. It reads a wide enough window now, and the activity pane shows the history from before you opened it."],
      ["new", "You can write your own lens when you arm Handler instead of picking one of ours."],
      ["security", "The remote-access switch is inbound only, which is what its name and its own wording have always promised. It governs what can be done to this machine, so with it off your agents here can still open an exchange with another machine and get a reply. Nothing unsolicited gets in."],
      ["fixed", "Switching sessions while a side pane is moving no longer hard-wraps the agent's output."],
    ],
  },
  "v1.20711.1020": {
    // Agent support moved into its own package: nothing a user would notice.
    lines: [],
  },
  "v1.20710.1017": {
    title: "The terminal, over a remote link",
    lines: [
      ["changed", "Action needed: update the app and the bridge to this release together. There's no fallback, so an app or bridge too old for the new terminal asks to be updated rather than half working."],
      ["changed", "The terminal works differently at a distance. Rather than streaming every byte to your phone, the bridge keeps the real screen and sends pictures of it, up to twenty a second. Scrollback stays on the machine and pages in as you scroll."],
    ],
  },
  "v1.20710.1016": {
    lines: [
      ["new", "There's live chat on the site, in your account and in the app. Nothing is requested from the chat provider until you click the launcher, so it costs nothing on a page you never chat from."],
      ["fixed", "We were pushing terminal output at apps with nothing listening for it, indefinitely. One link measured 17,000 dropped frames in 24 minutes. It stops when the listener goes."],
      ["changed", "Analytics moved to an Umami instance we host ourselves. It's cookieless and first-party, and the privacy notice says so."],
    ],
  },
  "v1.20706.1015": {
    lines: [
      ["new", "The bridge makes model calls on your own provider account to name sessions and to run Handler's judge, and until now they were invisible: they spent your money and left no record of what ran or on which model. Now there's a record of every one."],
      ["security", "Signing out signs you out. Account state was surviving in a cache for the life of the process, and a machine that had left the account was still listed."],
      ["changed", "Windows opens relay frames with the operating system's own AES-GCM. The pure Dart cipher it fell back to ran at around 12 MB/s on the UI thread, which a busy terminal or a tunnelled preview paid for directly."],
      ["fixed", "An isolated Codex session could refuse to open, printing “Resuming session…” and exiting a couple of seconds later. It was trying to resume a helper thread that was never a session."],
      ["fixed", "On Windows a session action could fail outright because a virus scanner or the search indexer had one of our files open for a moment. We wait it out."],
      ["new", "And this page."],
    ],
  },
  "v1.20705.1014": {
    lines: [
      ["fixed", "Opening a remote session could land you on a frozen agent terminal with nothing saying why. The pane couldn't tell “there are no terminals” from “the terminals haven't attached yet”, and some of the waits had nothing behind them that could ever end."],
      ["fixed", "The file tree no longer re-sends unchanged snapshots, which made up half of a remote session's traffic and held up your typing."],
      ["fixed", "The app reports its own stalls, rather than leaving them visible only from the other end."],
      ["fixed", "Windows: Ctrl no longer sticks down after a paste."],
      ["fixed", "Image previews open where they were opened from, and a narrow pane stops overflowing."],
    ],
  },
  "v1.20705.1013": {
    lines: [
      ["fixed", "An opened folder resolves to the project that owns it, so one repository can't appear twice under two identities."],
    ],
  },
  "v1.20704.1012": {
    lines: [
      ["fixed", "Remote sessions were timing out on large repositories. We sent the whole file tree the moment you connected, which swamped the link before anything else could get through. The tree is paced now, and browser preview traffic streams."],
      ["fixed", "Resuming a session keeps what it had, and Codex approval alerts don't fire before the agent has actually asked for anything."],
      ["fixed", "The file tree's selection no longer points at the wrong row after a refresh."],
      ["changed", "The browser preview's annotation panel can send a capture straight to the agent."],
    ],
  },
  "v1.20702.1011": {
    lines: [
      ["new", "Downloads have a page of their own now. It also stopped handing a Windows installer to anyone reading on a phone."],
    ],
  },
  "v1.20700.1010": {
    lines: [
      ["new", "Tapping a push notification opens the session it's about."],
      ["fixed", "Live reload works in the browser preview again; we weren't forwarding its connection to the dev server properly."],
    ],
  },
  "v1.20699.1009": {
    title: "Handler grows up",
    lines: [
      ["changed", "Handler belongs to the session now rather than the machine, and when it refuses to arm it tells you why."],
      ["changed", "It asks the agent before answering on your behalf, and it confirms any undo that would leave your machine."],
      ["changed", "Notify-only is retired. Handler acts, and the wrap-up it writes survives a restart."],
      ["new", "Markdown files open in a real viewer, with a heading outline and links that go where they say."],
      ["new", "The Git panel gained commit history, pull and push."],
    ],
  },
  "v1.20697.1006": {
    lines: [
      ["fixed", "Remote connections notice a dead link sooner and check the connection is still alive when the app resumes."],
      ["changed", "Handler's backlog dialog says what happened to each item and shows the instruction in flight, and you can correct an item's text."],
    ],
  },
  "v1.20696.1005": {
    lines: [
      ["new", "Approval policy is set per session, so you can let one session skip prompts without touching the others."],
      ["changed", "Workspace context is scoped to the session it belongs to."],
    ],
  },
  "v1.20695.1004": {
    lines: [
      ["new", "Point at anything in the browser preview and draw on it to leave the agent feedback."],
      ["fixed", "Isolated sessions were becoming permanently undeletable. A coding agent's helpers outlive the terminal that started them and keep hold of the checkout, so git couldn't remove it. A terminal takes its orphans with it now."],
      ["fixed", "Coding agents get to shut down properly. Every teardown path killed an agent's terminal outright, which is why Claude Code kept announcing that its renderer hadn't finished starting last time."],
      ["fixed", "Coming back to a session shows you the screen as it stands rather than the tail of a stream you missed the start of. Files and preview recover the same way."],
      ["fixed", "A session keeps the title we generated for it across a restart."],
    ],
  },
  "v1.20693.1003": {
    lines: [
      ["fixed", "Push notifications work on Android. They never had: the Firebase config the build needs was ignored by git and had never shipped."],
      ["new", "You can fork a session into a new workspace cut from where it got to, or into the one it's already using, and carry the conversation over."],
      ["new", "Two-finger scroll works in the terminal on a laptop trackpad."],
      ["fixed", "Handler reports what it couldn't send instead of calling the work done. Traced from a real session where it sat armed all morning, sent the agent nothing, and wrote a wrap-up anyway."],
      ["fixed", "Claude Code: /background and similar commands no longer move a session out of Antgrid into a job it can't see."],
      ["fixed", "Updating on Windows brings the app back afterwards, shuts the bridge down rather than having it killed mid-install, and reports what the Store actually did instead of calling every outcome a success."],
      ["changed", "Known issue: Claude Code: pressing Left twice at the prompt still moves the session to Claude Code's background agents, where Antgrid doesn't follow it."],
    ],
  },
  "v1.20692.1002": {
    lines: [
      ["changed", "Sessions are named for what they're about rather than for the first thing you typed."],
      ["fixed", "Tapping a remote session opens that session, not whichever one the cache happened to list first."],
      ["fixed", "Links in the terminal open on a plain click. A full-screen agent takes the mouse before it prints anything, which is why they didn't."],
      ["security", "You can see where a link goes before you follow it, and we ask first when the address is built to be misread."],
      ["fixed", "The projects drawer indents. Every level used to start at the same place, so a three-level tree rendered flat."],
    ],
  },
};
