# Adspirer Advertising Agents for Kimi

A Kimi plugin that creates, analyzes and optimizes ad campaigns on Google Ads, Microsoft
Advertising, Meta Ads, TikTok Ads, LinkedIn Ads, Amazon Ads, Walmart Connect and ChatGPT Ads.
It bundles the hosted Adspirer MCP server (`https://mcp.adspirer.com/mcp`, browser OAuth) and
Agent Skills. Campaigns are created paused, and changes need your approval.

| Path | Purpose |
| --- | --- |
| `kimi.plugin.json` | Plugin manifest |
| `skills/` | 24 Agent Skills |
| `icon.png`, `assets/` | Icons |

## Install

- **Kimi Work:** ask Plugin Builder to import this repository, then install it from the Personal tab.
- **Kimi Code:** `/plugins install <path or GitHub URL>`, then `/reload`.

Sign in with your Adspirer account when prompted, then connect ad accounts at
https://adspirer.ai/connections. An Adspirer account and an applicable plan are required.

## Develop

    node scripts/validate.mjs
    mkdir -p dist && zip -rq dist/adspirer-ads.zip kimi.plugin.json icon.png skills LICENSE

## Support

support@adspirer.com · [Docs](https://www.adspirer.com/docs) ·
[Privacy](https://www.adspirer.com/privacy) · [Terms](https://www.adspirer.com/terms) ·
[Security](SECURITY.md)
