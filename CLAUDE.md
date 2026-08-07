# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Claude Code workflow notes

- For any UI/visual change (layout, styling, new component, page), verify with the Playwright MCP browser tools (`browser_navigate`, `browser_snapshot`, `browser_take_screenshot`) against the local dev server — don't stop at `curl`/HTML string checks, they don't catch layout or rendering issues. Start the dev server, drive the affected route, then stop the server when done.
- After the verification pass, and before saying a task is done, run through this order: `pnpm exec next typegen` (if routes changed) → `pnpm exec tsc --noEmit` → `pnpm lint` → `pnpm build`. Fix failures before reporting completion.
