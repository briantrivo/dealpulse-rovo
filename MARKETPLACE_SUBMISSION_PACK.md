# Atlassian Marketplace Submission Pack — DealPulse for Rovo

- **Submission Status (`2026-12-09`):** **`PENDING APPROVAL` by Atlassian** (`This app is pending approval by Atlassian and cannot be edited`)
- **Marketplace Review Ticket URL:** `https://ecosystem.atlassian.net/browse/ECOHELP-195106`
- **Public Marketplace App URL:** `https://marketplace.atlassian.com/apps/3729962647`
- **Manage Versions URL:** `https://marketplace.atlassian.com/manage/apps/3729962647/versions`
- **Forge App ID:** `3d79ee6d-4cd9-4237-a60c-979702c09b75`
- **Marketplace App Name / Key:** `DealPulse for Rovo` (`com.ohanalabs.dealpulse.rovo`, Marketplace ID `3729962647`, Version `2.0.0` Build `2000000` `PUBLIC` `Cloud`)
- **Vendor / Partner Profiles:**
  - **Marketplace Vendor (Forge App Owner):** `OhanaBountySpace` (`https://marketplace.atlassian.com/manage/vendors/545713973`)
  - **Primary Partner Profile:** `Brian Vo / Ohana Labs` (`https://marketplace.atlassian.com/manage/vendors/525110625/addons`)
  - **Published Developer Space:** `OhanaBountySpace` (`https://developer.atlassian.com/console/developer-space/d1aafd88-d094-4ef6-944a-289265a1c0a9/settings` — Public)
- **Distribution Console URL:** `https://developer.atlassian.com/console/myapps/3d79ee6d-4cd9-4237-a60c-979702c09b75/manage/distribution`
- **Tagline:** `Automated Jira deal-desk gate, Confluence playbook drift auditor, and Rovo MCP Server`
- **Pricing:** `Free` (`Commercial - no charge`, `Runs on Atlassian` serverless `nodejs24.x`)
- **Compliance & Support URLs (Live GitHub Pages & Synced in Developer Console):**
  - **Privacy Policy URL:** `https://briantrivo.github.io/dealpulse-rovo/privacy.html`
  - **EULA / Terms URL:** `https://briantrivo.github.io/dealpulse-rovo/terms.html`
  - **Support URL / Email:** `https://briantrivo.github.io/dealpulse-rovo/support.html` (`trivomanulife@gmail.com`)
- **Visual Assets Submitted:**
  - **Marketplace App Logo (`144x144`):** `docs/assets/dealpulse_logo_144x144.png`
  - **Source Hi-Res Logo (`512x512`):** `docs/assets/dealpulse_logo_512x512.png`
  - **Banner (`1120x548`):** `docs/assets/dealpulse_banner_1120x548.png`
  - **Screenshots (`1280x720`):** `screenshots/dealpulse_hero_1280x720.png`, `screenshots/dealpulse_rovo_mcp_1280x720.png`
- **Exact Scope Justification (3 Scopes in `manifest.yml`):**
  `DealPulse runs 100% natively on Atlassian Forge (Runs on Atlassian) with zero external network egress and zero third-party data storage. It requests only 3 least-privilege scopes defined in manifest.yml: (1) read:jira-work to evaluate the active Jira commercial deal ticket fields (ACV, discount, payment terms, legal clauses) inside the Deal Desk issue panel and Rovo actions; (2) read:confluence-content.summary to read Confluence commercial policy playbooks when computing policy drift in check-policy-drift; and (3) storage:app to cache deterministic approval gate snapshots strictly inside tenant-scoped Atlassian Forge Storage.`
