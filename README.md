# DealPulse Rovo — Commercial Deal-Desk Approval Gate & Legal Playbook MCP

> Built for **Atlassian Codegeist 2026** (**Apps for Business Teams** + **Best Agents - Rovo/Assignable agents** + **Best Atlassian MCP App**, complementary to our Engineering app `ShipGuard Rovo`).

**DealPulse Rovo** automates enterprise revenue operations inside Jira & Confluence by fusing contract discount matrices, Net-term credit limits, SOC2 readiness, and legal redline policy checks into one `Runs on Atlassian` zero-egress Rovo Agent and MCP Server.

- **Live Business Deal-Desk Preview (GitHub Pages):** https://briantrivo.github.io/dealpulse-rovo/
- **GitHub Repository:** https://github.com/briantrivo/dealpulse-rovo
- **License:** MIT

## Forge Modules (`manifest.yml`)
- `jira:issuePanel` (`dealpulse-deal-desk-panel`): Embedded Jira Deal Approval confidence gauge (`0–100`), escalation routing matrix, and blockers panel.
- `rovo:agent` (`dealpulse-deal-desk-agent`): Rovo agent answering *"Does this enterprise deal require VP Finance or Legal sign-off?"*.
- `rovo:mcp` (`dealpulse-mcp-server`): Zero-egress Atlassian MCP server exposing `evaluate-deal-approval` and `check-policy-drift`.

## Quick Verification
```bash
npm test    # 12/12 deterministic Forge/Rovo/MCP deal-desk contract tests PASS
npm run demo
```
