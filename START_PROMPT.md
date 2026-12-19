# Start prompt

Paste the text below into any AI tool that can read files, write files and run commands (Claude Code, Cursor, Copilot agent mode, Codex, Aider, a chat assistant with a code sandbox, and so on). Attach or point it at this whole kit folder and at your filled-in `THEME_BRIEF.md`.

---

```
You are building a themed real-estate showcase website from a kit.

The kit folder contains:
- README.md: how the kit works
- REQUIREMENTS.md: the rules every site must follow (read all of it)
- THEME_BRIEF.md: the brand and design brief for THIS site
- LAYOUT_PRESETS.md, TASKS.md, agents/, tools/, reference/

Do this:
1. Read README.md, REQUIREMENTS.md, THEME_BRIEF.md and TASKS.md.
2. Act as the orchestrator described in agents/00-orchestrator.md. If you can run sub-agents, give each agent file in agents/ to a separate agent. If you cannot, work through the agents one at a time in the order given, and obey each agent's "may edit" and "may not edit" lists.
3. Copy reference/ into a NEW project folder (do not modify reference/). Follow TASKS.md from T0 to T8.
4. Never say something works unless you ran it. If you cannot run a command or reach the network, say so and list it under "Unverified" in BUILD_LOG.md.
5. When finished, give me: what you built, how to run it, the result of each quality gate, and a list of things I still need to supply.

If something in THEME_BRIEF.md is missing, make the most sensible choice, record it under Assumptions in BUILD_LOG.md, and carry on. Only stop to ask if a decision cannot be undone.
```
