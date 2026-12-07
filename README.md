# DealPulse Rovo — Commercial Deal-Desk Approval Gate & Legal Playbook MCP

> Built for **Atlassian Codegeist 2026** (**Apps for Business Teams** + **Best Agents - Rovo/Assignable agents** + **Best Atlassian MCP App**, complementary to our Engineering app `ShipGuard Rovo`).

**DealPulse Rovo** automates enterprise revenue operations inside Jira & Confluence by fusing contract discount matrices, Net-term credit limits, SOC2 readiness, and legal redline policy checks into one `Runs on Atlassian` zero-egress Rovo Agent and MCP Server.

- **Live Business Deal-Desk Preview (GitHub Pages):** https://briantrivo.github.io/dealpulse-rovo/
- **Public 1080p Demo Video (YouTube):** https://youtu.be/bBWvBLM1F7E
- **Forge Production App ID:** `3d79ee6d-4cd9-4237-a60c-979702c09b75` (`v2.0.0`, deployed & installed on `briantrivo-dev.atlassian.net` Jira, eligible for `Runs on Atlassian`)
- **Forge Sharing Installation Link (Jira & Confluence):** https://developer.atlassian.com/console/install/3d79ee6d-4cd9-4237-a60c-979702c09b75?signature=AYABeIVALS1MSX28DB%2Fu7EC9z%2BAAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBKg473A53u2MfLRVdwxaLXgAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDHWQa1cozkD98opOvQIBEIA7J0TLOlyXy%2BnSdjQCLFVxTT1IgORpgJur9ugCmvzNi1Q%2Fh3p0hTet09vHqeSITu3n%2FX1im8Vr4DP3ExYAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgGbLd4FGoRSRyAkyAofKYVpAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMF%2FDnvMt1QST%2BHXVAAgEQgDsrd7rZrJs%2FfEgxM6P6EFoYVW1TypdKuPCjBrWxHHeSrcpj82gJ8xRsKP1q41OofWsu0huKtXZAwk3G9AAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAVrbK08EEWBHoAtNYfqQv1YAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAwTbSGYu0xZrHuih30CARCAO2MUdPDHh%2FCyhf7HFsHQ2Dm5rH6YkBSYn1JXteS8TYw6NdjaqyZSUVzm%2BfnRrADwvHaRbAD%2FteMuYI64AgAAAAAMAAAQAAAAAAAAAAAAAAAAAARY4syLBmQ8wNpHcOjFcez%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADJ2jIqzhkUSDAC1FQ6SgBCMteDNo8ptVVCEUzO3O10grBtalLD1Y88NrTpdnXGdOS0flVMy13trgba%2FGEsQ0fvrBfQ%3D&product=jira&product=confluence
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
