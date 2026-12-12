# Running on Kimi

Based on Kimi's plugin help pages, read on 2026-12-12. Menu labels and plan rules change;
re-check before relying on them.

## Install and sign-in

- This plugin bundles the Adspirer MCP server (`https://mcp.adspirer.com/mcp`) and these skills.
- Sign-in is browser OAuth with the user's Adspirer account. Never ask for a token in chat.
- In Kimi Code, `/mcp-config login adspirer-ads` starts sign-in if it did not start by itself.
- If the Adspirer tools are missing, ask the user to enable the plugin and sign in. Do not invent data.

## Scheduled and background work

Runs the user is not watching are read-only. Follow the approvals and purchases rules in the
main skill.
