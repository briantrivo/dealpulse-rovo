# Atlassian Marketplace Submission Pack — DealPulse Rovo

- **Forge App ID:** `3d79ee6d-4cd9-4237-a60c-979702c09b75`
- **Distribution Console URL:** `https://developer.atlassian.com/console/myapps/3d79ee6d-4cd9-4237-a60c-979702c09b75/distribution`
- **App Name:** `DealPulse Rovo`
- **Tagline / Summary:** `Automated Jira commercial deal-desk gate, Confluence playbook drift auditor, and Rovo MCP Server.`
- **Pricing:** `Free` (`Runs on Atlassian` serverless `nodejs24.x`)
- **Compliance & Support URLs (Live GitHub Pages):**
  - **Privacy Policy URL:** `https://briantrivo.github.io/dealpulse-rovo/privacy.html`
  - **EULA / Terms URL:** `https://briantrivo.github.io/dealpulse-rovo/terms.html`
  - **Support URL / Email:** `https://briantrivo.github.io/dealpulse-rovo/support.html` (`trivomanulife@gmail.com`)
  - **Logo (`512x512`):** `docs/assets/dealpulse_logo_512x512.png`
  - **Banner (`1120x548`):** `docs/assets/dealpulse_banner_1120x548.png`
  - **Screenshots (`1280x720`):** `docs/dealpulse_hero_1280x720.png`, `docs/dealpulse_rovo_mcp_1280x720.png`
- **Exact Scope Justification (for Marketplace Privacy & Security Tab):**
  `DealPulse Rovo runs 100% natively on Atlassian Forge (Runs on Atlassian) with zero external network egress and zero third-party data storage. It requests only 3 least-privilege scopes defined in manifest.yml: (1) read:jira-work to evaluate the active Jira commercial deal ticket fields (ACV, discount, payment terms, legal clauses) inside the Deal Desk issue panel and Rovo actions; (2) read:confluence-content.summary to read Confluence commercial policy playbooks when computing policy drift in check-policy-drift; and (3) storage:app to cache deterministic approval gate snapshots strictly inside tenant-scoped Atlassian Forge Storage.`
