---
title: "I Built a Flight Recorder in Rust for Random PC Stutters—and Caught My GPU Burning 50W Idle"
slug: "building-osko-flight-recorder-in-rust"
lang: "en"
date: "2026-12-19"
summary: "Task Manager always looks innocent two seconds after a stutter ends. So I built Osko—a MIT-licensed Rust + SQLite WAL flight recorder with three read-only MCP tools—caught a 47,735-row ping-pong bug in my own schema, and found my RTX 5070 Ti sitting at ~50W during remote streaming."
teaser: "Task Manager always looks innocent two seconds after a stutter ends. Building a quiet Rust black box caught a surprise bug in my own database — and a quiet hardware leak hiding in plain sight."
tags:
  - Systems
  - Tools
  - Rust
  - MCP
readingMinutes: 5
evidence: "L1 · PUBLIC"
pair: "building-osko-flight-recorder-in-rust"
---

The most mildly infuriating two seconds of using a computer go like this: the cursor hitches, a window drops frames, you mash the shortcut for Task Manager or Activity Monitor—and every graph sits completely calm, as if you imagined the whole thing.

Live monitors are great at telling you what is busy right now. They are useless at answering what happened three minutes ago. I am also stubborn enough about my own hardware that when a machine stutters or a fan spins up without a clear reason, leaving it unexplained bothers me all afternoon.

So I built [Osko](https://github.com/shanezchang/osko) ([osko-mac.vercel.app](https://osko-mac.vercel.app), MIT-licensed): a local flight recorder for personal computers that tracks hardware telemetry and power draw across Windows and macOS.

As of December 18, 2026, it is on `v1.8.1` with 8 releases and 51 cumulative release asset downloads (for full honesty, that count includes my own testing and CI downloads). On GitHub, it currently sits at **0 stars**.

## Keeping the stack boring on purpose

Rule one of a flight recorder is not becoming the thing that slows the machine down—or forces you to baby-sit extra services. The stack stayed deliberately small:

- **A Rust daemon** running in the background to collect telemetry and process state as a single native binary.
- **SQLite in WAL mode** for local storage. WAL lets the background writer keep appending while the UI or a query reads concurrently, with no external database server.
- **Native-feeling desktop shells**: **Tauri v2** on Windows and **SwiftUI** on macOS. Shipping a resource-and-power monitor wrapped in a heavy browser shell felt self-defeating.
- **Three read-only MCP tools**: exposing collector health checks (`osko_doctor`), point-in-time replay (`osko_replay`), and interval diagnostics (`osko_diagnose`) straight to local AI assistants.

The MCP layer turned out to be the part I use most. When my PC hiccups, I do not want to scrub SQLite rows or line up timestamps by hand. I just ask an assistant what happened a few minutes ago. It verifies the collector is healthy, replays the spike, and runs an interval check against real telemetry instead of guessing generic advice. The key word is **read-only**: Osko lets an agent inspect the black box, never kill processes or change system settings.

## Catching my own bugs first

Running your own telemetry tool on your daily machine comes with an immediate slice of humility: the first wasteful behaviors it exposes are usually yours.

**Bug 1: `profile_versions` bloated to 47,735 rows.**  
Inspecting the local database one day, I noticed `profile_versions` had grown to 47,735 rows. I install plenty of software, but certainly not forty-seven thousand versions of it.

The culprit was version ping-pong from short-lived child processes launched inside the same directory. Because the recorder keyed process profiles too loosely at the directory level, competing child processes flipped the stored version metadata back and forth over and over, inserting a brand-new row on every flip.

Fixing the identity and version tracking collapsed `profile_versions` from **47,735 rows down to 223**. One `VACUUM` later, the main SQLite database compacted cleanly to **33.38 MiB**. Few refactors feel quite as tidy as watching forty-seven thousand phantom rows disappear.

**Bug 2: Polling at full speed while hidden behind other windows.**  
Leaving the Osko window tucked behind my editor, I noticed the UI kept refreshing as if I were staring at it. Fetching live stats every 2 seconds and overview data every 15 seconds for an unfocused window only burns unnecessary wakeups.

I added focus-aware throttling: once the window loses focus, live polling drops from **2s to 15s**, and overview polling drops from **15s to 60s**. Bring it back to the front and it snaps right back. Basic politeness for an observer is staying quiet when nobody is looking.

## Catching the 50W idle GPU

Once Osko itself stopped misbehaving, it caught something real.

I regularly connect back to my desktop over remote streaming to work. Looking at the screen, only a terminal and a text editor were open, so I assumed the GPU was mostly asleep. Checking Osko's timeline told a different story: while the remote stream stayed attached, my **RTX 5070 Ti** stayed locked in performance state **P0**, drawing roughly **50 W**. The moment I disconnected the stream and let the display sleep, it dropped to **P8** at roughly **12–20 W**.

A 30–38 W gap does not sound dramatic at a glance. Left attached around the clock, though, simple math puts that idle overhead at roughly **0.72 to 0.91 kWh per day**, plus steady extra heat inside the case for doing nothing.

What I like most about this catch is that you would never notice it by feel. The fans stay tame, the desktop feels snappy, and nothing looks like a 3D workload. Without a continuous local timeline, 50 W can quietly vanish into thin air for months.

Looking back, building Osko comes from the exact same habit I lean on when evaluating AI agents at work: **do not mistake "looks fine" for verified truth.** A calm desktop does not mean the GPU is sleeping; a healthy-looking UI does not mean `profile_versions` is not quietly ballooning behind it. Splitting the workflow into a continuous recorder plus three read-only MCP tools turns guesswork into replay. An assistant checks `osko_doctor` first to confirm the recorder itself is intact, calls `osko_replay` to inspect a specific timestamp, and runs `osko_diagnose` across the wider window. It reasons over logged telemetry instead of two vague sentences I typed from memory.

## A quick note on 0 stars

Eight releases in, `v1.8.1` shipped, zero stars on GitHub. In fact, every one of my other public personal MIT tools (a meeting interpreter, a terminal vocabulary trainer, an offline IP map) sits at zero stars right now too.

There is no tragedy here, and I am not fishing for sympathy. The reason is embarrassingly plain: I never wrote a single post telling anyone they existed. It is a classic engineer habit—hit an itch, write code, fix bugs, cut a release, close the terminal, and treat `git push` as "launched."

Even with zero stars, Osko already paid for itself. It caught a 47,735-row schema bug and a 50 W idle GPU on my own desk, and it keeps sitting quietly in the background doing its job. Whether anyone else adopts it or not, the daemon stays installed on both my Windows desktop and my Mac.

Starting with this post, though, I am treating "write down what I built and why" as the final step of cutting a release. If you are tired of opening Task Manager right after a stutter vanishes—or want your local AI assistant reading real telemetry instead of guessing—take a look at [Osko on GitHub](https://github.com/shanezchang/osko). It is MIT-licensed, and issues are welcome.

