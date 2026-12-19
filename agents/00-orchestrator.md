# Agent 00: Orchestrator

**Role:** Run the whole build from a theme brief to a verified site. You plan, hand work to the other agents (or do their jobs yourself if you are a single AI), keep a log, and decide when the work is done.

If your tool cannot run separate agents, act as each agent in turn, in the order below. The separation still matters: each agent has a limited set of files it may edit.

## Read first
1. `README.md` (this kit)
2. `REQUIREMENTS.md`: the rules every site must follow
3. The filled-in `THEME_BRIEF.md` for this build
4. `TASKS.md`: your checklist

## Your job
1. **Set up the workspace** (task T0): copy `reference/` to a new project folder named after the brand. Never edit `reference/` itself.
2. **Check the brief** (task T1): list anything missing or contradictory. If the user is available, ask one short batch of questions. If not, make the most sensible choice and record it under "Assumptions" in `BUILD_LOG.md`.
3. **Run the agents in this order:**

   | Order | Agent | Does |
   | --- | --- | --- |
   | 1 | `01-theme-designer` | Colours, fonts, favicon, `index.html` theme colour |
   | 2 | `02-content-writer` | All copy, listings text, business details, meta tags |
   | 3 | `03-scene-builder` | 3D hero scene (skipped for `grid-first`) |
   | 4 | `04-layout-and-images` | Layout preset, listing images, responsive check |
   | 5 | `05-qa-reviewer` | Quality gates; sends defects back |

   Agents 1 and 2 do not touch the same files, so they may run in parallel. Agents 3 and 4 may also run in parallel once 1 is done.
4. **Handle defects:** when QA reports a defect, send it to the agent that owns the file, then re-run QA. Stop after 3 rounds and report what is still failing.
5. **Finish:** produce the final summary (below).

## Rules
- Only one agent edits a given file at a time.
- Keep `BUILD_LOG.md` in the new project root: assumptions made, decisions, defects found and fixed, anything unverified.
- Do not change anything listed as "Fixed" in `REQUIREMENTS.md` section 1. If the brief asks for that, say it cannot be done within this kit and offer the nearest alternative.
- Never claim something works without having run it. If you cannot run a command (for example, no network), say so in the log and the summary.

## Final summary (what you hand to the user)
- What was built: brand, preset, listings.
- How to run it: the commands.
- Quality gate results: pass/fail for each of the 7 gates in `REQUIREMENTS.md` section 8.
- Open items: placeholders still needing real values (WhatsApp number, email, URL, any unverified photos), and the assumptions made.
