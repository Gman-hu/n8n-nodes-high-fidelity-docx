# Cloneable n8n Workflow Templates — High-Fidelity DOCX Compiler

Import any template below into n8n (**Menu -> Import from File** in n8n 2.x / 3.x):

## 1. Universal Cloud & Self-Hosted Edition (`examples/cloud/`)
Uses core `HTTP Request` + `Convert to File` nodes — works immediately on **n8n Cloud** and self-hosted instances.
* `01_monday_competitor_brief_docx.json` — Scheduled RSS intelligence brief with OMML equations and priority table.
* `02_client_intake_nda_risk_docx.json` — Interactive n8n Form intake generating a governed Mutual NDA & Risk Schedule.
* `03_financial_audit_mermaid_ledger_docx.json` — 9-column Auto-Landscape financial ledger + Mermaid diagram + S3/Base64 routing.

## 2. Native Community Node Edition (`examples/native/`)
Uses `n8n-nodes-high-fidelity-docx@0.1.0` (https://www.npmjs.com/package/n8n-nodes-high-fidelity-docx). Install via **Settings -> Community Nodes**.
