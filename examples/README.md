# Enterprise n8n Workflow Catalog (v2) — High-Fidelity DOCX Compiler

Production-tested multi-agent and enterprise automation pipelines powered by the **High-Fidelity Document Compilation Engine (HFDCE)**. Every workflow ships in two synchronized editions:

- **Universal Cloud Edition (`examples/cloud/*.json`)** — Built with **100% core n8n Cloud nodes** (`HTTP Request`, `Convert to File`, `Google Gemini`, `Google Workspace`) so teams on **n8n Cloud** and self-hosted instances can import and run immediately with zero community-package installation.
- **Native Community Node Edition (`examples/native/*.json`)** — Uses **`n8n-nodes-high-fidelity-docx`** (`usableAsTool: true` for AI Agents) on self-hosted n8n.

---

## Architecture Diversification Matrix

| Template | Enterprise Vertical | Nodes (Cloud / Native) | Trigger & Live OSINT / Data Feed | AI Topology (`Google Gemini`) | HFDCE OOXML Moats Exercised | Destination Systems |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **#1 Weekly Competitor Brief** ([Official n8n.io Page](https://n8n.io/workflows/24768)) | Product Strategy & Market Intelligence | `20` / `19` | Monday 6 AM `Schedule` + Multi-Feed `RSS/Atom` + 7-Day Static URL Deduplication | Autonomous `AI Agent` | `executive_brief` preset, 6-col threat matrix, editable `<m:oMath>` velocity equation, Mermaid positioning diagram | **Google Drive** + **Gmail** (+ Quiet-Week Heartbeat) |
| **#2 Deal Desk NDA & Risk Triage** | Legal Ops, RevOps & Security Compliance | `49` / `48` | Hosted `n8n Form` + Zero-Key Google DNS-over-HTTPS (`MX` & `_dmarc` OSINT) | Tool-Calling `AI Agent` (`Sheets` + `DNS` Tools) + `Information Extractor` | Optional `template_base64` letterhead write-back, Dublin Core `docProps/core.xml` tags, `<m:oMath>` super-cap math, 2-part Risk Dossier & Mutual NDA | **Google Drive** + Self-Provisioning **Google Sheet** + **Calendar** SLA + **Gmail HITL Sign-Off** |
| **#3 Multi-Currency FinOps & SOX Audit** | CFO Office, FinOps, Treasury & SOX Audit | `39` / `36` | Dual `ERP Webhook` & 6-Region Close Simulator + Live Central Bank FX API + Benford Audit | `Basic LLM Chain` + `Structured Output Parser` | `financial_executive_audit` preset, **9-col Auto-Landscape `<w:sectPr>` island**, double-underlined totals, `<m:oMath>`, **Chart.js** bar chart & **Mermaid** treasury diagram, Scale S3/Base64 router | **Google Drive** + **Gmail** + Self-Provisioning Master **Google Sheet** + `Respond to Webhook` |

---

## 1. Weekly AI & Cloud Competitor Intelligence Brief (`Published on n8n.io`)

- **Official n8n Catalog Listing:** [https://n8n.io/workflows/24768](https://n8n.io/workflows/24768)
- **Workflow JSONs:** [Cloud Edition (`20` nodes)](./cloud/01_monday_competitor_brief_docx.json) · [Native Node Edition (`19` nodes)](./native/01_monday_competitor_brief_native.json)
- **Highlights:** Aggregates multiple competitor RSS/Atom feeds with fault tolerance, suppresses duplicate URLs across feeds and prior scheduled runs via `$getWorkflowStaticData('global')`, routes quiet weeks to a lightweight Gmail heartbeat notice, and compiles net-new signals into a board-ready `.docx` archived in Google Drive and emailed via Gmail.

![Template 01 Verified n8n Canvas](./screenshots/01_competitor_brief_canvas.png)

---

## 2. Autonomous B2B Deal Desk NDA & Counterparty DNS OSINT Pipeline

- **Workflow JSONs:** [Cloud Edition (`49` nodes)](./cloud/02_client_intake_nda_risk_docx.json) · [Native Node Edition (`48` nodes)](./native/02_client_intake_nda_risk_native.json)
- **Highlights:** Captures 7 counterparty deal parameters via an interactive n8n Form, probes live `dns.google/resolve` `MX` and `_dmarc` records to detect dead or spoofing-vulnerable domains, computes a deterministic `0-100` actuarial risk score and USD liability super-cap, routes across `Rejected` / `Fast-Track` / `GC Escalation`, compiles a 2-part Actuarial Risk Dossier & Execution-Ready Mutual NDA (`.docx`), books a 30-minute General Counsel SLA hold on Google Calendar for regulated deals (`GDPR` / `HIPAA` / `SOC2`), and renders a live docket receipt in the requester's browser.

![Template 02 Verified n8n Canvas](./screenshots/02_nda_intake_canvas.png)

---

## 3. Multi-Currency FinOps Period-Close & SOX Section 404 Executive Audit

- **Workflow JSONs:** [Cloud Edition (`39` nodes)](./cloud/03_financial_audit_mermaid_ledger_docx.json) · [Native Node Edition (`36` nodes)](./native/03_financial_audit_mermaid_ledger_native.json)
- **Highlights:** Accepts live `POST /finops-period-close` ERP payloads or runs one-click via a pre-loaded 6-subsidiary multi-currency sub-ledger (`USD`, `EUR`, `GBP`, `SGD`, `KES`, `JPY`), fetches live central-bank FX rates (with offline institutional fallbacks), performs deterministic GAAP/IFRS USD consolidation and Benford leading-digit screening, compiles a 9-column Auto-Landscape `.docx` packet containing editable Word OMML math, a Chart.js Actual-vs-Budget bar chart, and a Mermaid treasury cash-pooling diagram, and auto-provisions or reuses a persistent Master Google Sheet (`trashed = false` Drive search guard) to append every historical close record.

![Template 03 Verified n8n Canvas](./screenshots/03_financial_audit_canvas.png)

---

## Quick 60-Second Setup

1. **Mint a Free Sandbox API Key (`$0/mo`, 100 docs/month, no credit card):** [https://gman-hu.github.io/high-fidelity-docx-showcase/#pricing](https://gman-hu.github.io/high-fidelity-docx-showcase/#pricing)
2. **Import into n8n:** Open n8n → top-right **`...` → Import from File...** → select any JSON from `examples/cloud/` (n8n Cloud or self-hosted) or `examples/native/` (self-hosted with `n8n-nodes-high-fidelity-docx` installed).
3. **Attach Credentials:**
   - **Cloud Edition:** Create an **HTTP Header Auth** credential with `Name` set to `Authorization` and `Value` set to `Bearer <YOUR_SANDBOX_KEY>`.
   - **Native Edition:** Create a **High-Fidelity Document Compiler API** credential and paste `<YOUR_SANDBOX_KEY>` directly (no `Bearer` prefix needed).
   - Connect your **Google Gemini (Google AI)** and **Google Workspace OAuth2** credentials, update the single placeholder recipient email in the workflow's `Configure ...` node, and click **Execute**.
