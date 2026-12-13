# n8n-nodes-high-fidelity-docx

This is an n8n community node that connects your n8n workflows and **AI Agents** (`usableAsTool: true`) to the **High-Fidelity Document Compilation Engine (HFDCE)** stateless cloud API.

It compiles chaotic LLM outputs—Markdown, native editable Word `<m:oMath>` LaTeX equations, auto-scaled 10-column Landscape tables, syntax-highlighted code blocks, and Mermaid/SVG diagrams—directly into governed corporate Microsoft Word (`.docx`) templates in 13–15 ms with **zero disk writes and zero data retention**.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

* **[Mint a Free Sandbox API Key (100 Docs/Mo)](https://gman-hu.github.io/high-fidelity-docx-showcase/#pricing)**
* **[Download Before/After Word `.docx` Proofs](https://gman-hu.github.io/high-fidelity-docx-showcase/#proofs)**
* **[Interactive API Swagger Docs](https://ast-document-engine-api.onrender.com/docs)**

---

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation:

1. Open your n8n instance and go to **Settings -> Community Nodes**.
2. Select **Install**.
3. Enter `n8n-nodes-high-fidelity-docx` and select **Install**.

---

## Operations

* **Document -> Compile**: Compiles upstream LLM Markdown, LaTeX, HTML, code, and diagrams into a native `.docx` binary item ready for SharePoint, Google Drive, OneDrive, Gmail, Outlook, or Slack.
* **Document -> Check Health**: Verifies stateless cloud container readiness and active `rust-pyo3` kernel status.

---

## Credentials

1. Visit the **[HFDCE Showcase Portal](https://gman-hu.github.io/high-fidelity-docx-showcase/#pricing)** to generate an instant **Free Sandbox Key** (`100` watermarked docs/mo with 100% of AST features unlocked) or subscribe to **Startup ($19/mo, 3,000 clean docs)** / **Scale ($49/mo, 10,000 clean docs)**.
2. In n8n, create a new **High-Fidelity Document Compiler API** credential:
   * **API Key**: Paste your `hf_sandbox_...`, `hf_startup_...`, or `hf_scale_...` key.
   * **Base URL**: `https://ast-document-engine-api.onrender.com`

---

<!-- HFDCE-V2-CATALOG:START -->
## Official n8n Workflow Templates & Enterprise Examples (v2)

Try our official template directly in the **n8n Workflow Catalog** or import any of the six production-verified `v2` JSON pipelines from [`./examples/`](./examples/README.md):

- **Live on n8n.io:** [Generate weekly competitor briefs from RSS with Gemini, HFDCE, Drive and Gmail](https://n8n.io/workflows/24768)
- **Template #1 (Strategy & Market Ops · `20` Nodes):** [Cloud JSON](./examples/cloud/01_monday_competitor_brief_docx.json) · [Native Node JSON](./examples/native/01_monday_competitor_brief_native.json) — Multi-RSS deduplication, Gemini AI Agent synthesis, 6-column threat matrix, Word OMML velocity equation, Mermaid diagram, Google Drive & Gmail delivery.
- **Template #2 (Legal Ops & B2B Deal Desk · `49` Nodes):** [Cloud JSON](./examples/cloud/02_client_intake_nda_risk_docx.json) · [Native Node JSON](./examples/native/02_client_intake_nda_risk_native.json) — Hosted n8n Form, live DNS/DMARC OSINT probes, 0-100 actuarial risk scoring, self-provisioning Master NDA Google Sheet, tool-calling Legal AI Agent, 2-part Risk Dossier & Mutual NDA (`.docx`), Drive Vault, Calendar SLA hold & interactive Gmail General Counsel HITL approval.
- **Template #3 (CFO Office, FinOps & SOX Audit · `39` Nodes):** [Cloud JSON](./examples/cloud/03_financial_audit_mermaid_ledger_docx.json) · [Native Node JSON](./examples/native/03_financial_audit_mermaid_ledger_native.json) — Dual ERP Webhook & 6-region close simulator, live central-bank FX rates, Benford leading-digit audit, Gemini Structured Output Parser, 9-column Auto-Landscape `.docx` with OMML math, Chart.js & Mermaid visuals, Scale S3/Base64 router & self-provisioning Master Google Sheet.

See [`examples/README.md`](./examples/README.md) for architecture diagrams, verified n8n Cloud canvas screenshots, and 60-second Sandbox key setup.
<!-- HFDCE-V2-CATALOG:END -->

## Usage Example

Below is a quick end-to-end **Compile** call converting LLM Markdown, a multi-column table, and a LaTeX equation into a native Microsoft Word (`.docx`) binary file.

### 1. Sample Markdown Input

```markdown
# Q4 AI Architecture Brief

| Subsystem | P95 Latency | Verification |
| :--- | :---: | :--- |
| Rust PyO3 Lexer | 14 ms | Production |
| Native OMML Math | < 1 ms | Editable Equation |

$$H(X) = -\sum_{i=1}^{n} P(x_i) \log_2 P(x_i)$$
```

### 2. Node Settings (`High-Fidelity Document Compiler`)

| Parameter | Value | Notes |
| :--- | :--- | :--- |
| **Credential to connect with** | `High-Fidelity Document Compiler API` | Default Base URL (`https://ast-document-engine-api.onrender.com`) + your `hf_sandbox_...` API Key (raw key without `Bearer `). |
| **Operation** | `Compile` (`Compile Markdown`) | Calls `POST /v1/compile` to lower Markdown, LaTeX, tables, and Mermaid/SVG into OOXML. |
| **Markdown Payload** | Paste the sample Markdown above (or `={{ $json.markdown_payload }}`) | Accepts raw LLM Markdown, inline/block LaTeX, wide tables, and fenced Mermaid blocks. |
| **Template Source / Preset** | `executive_brief` (or `auto`) | Use a built-in domain preset or pass an upstream corporate `.docx` binary template. |
| **Output Binary Property** | `data` | Name of the n8n binary property that receives the compiled `.docx` file. |

### 3. Returned Output (JSON + Binary `.docx`)

The node returns compilation metadata in `json` and attaches the hydrated `.docx` file directly to `binary.data` so downstream nodes (**Google Drive**, **Microsoft SharePoint**, **Slack**, **Gmail**, or **Read/Write Files from Disk**) can upload or send it immediately:

```json
[
  {
    "json": {
      "filename": "Compiled_Document.docx",
      "warnings": []
    },
    "binary": {
      "data": {
        "fileName": "Compiled_Document.docx",
        "fileExtension": "docx",
        "mimeType": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      }
    }
  }
]
```

### 4. Example Workflows (`examples/`)

Ready-to-import n8n workflow JSONs and screenshots are available in [`examples/`](https://github.com/Gman-hu/n8n-nodes-high-fidelity-docx/tree/main/examples):

* **Setup & Testing Guide:** [`examples/README.md`](https://github.com/Gman-hu/n8n-nodes-high-fidelity-docx/blob/main/examples/README.md)
* **Native Node Workflows (`examples/native/`):**
  * [`01_monday_competitor_brief_native.json`](https://github.com/Gman-hu/n8n-nodes-high-fidelity-docx/blob/main/examples/native/01_monday_competitor_brief_native.json)
  * [`02_client_intake_nda_risk_native.json`](https://github.com/Gman-hu/n8n-nodes-high-fidelity-docx/blob/main/examples/native/02_client_intake_nda_risk_native.json)
  * [`03_financial_audit_mermaid_ledger_native.json`](https://github.com/Gman-hu/n8n-nodes-high-fidelity-docx/blob/main/examples/native/03_financial_audit_mermaid_ledger_native.json)
* **HTTP Request Workflows (`examples/cloud/`):**
  * [`01_monday_competitor_brief_docx.json`](https://github.com/Gman-hu/n8n-nodes-high-fidelity-docx/blob/main/examples/cloud/01_monday_competitor_brief_docx.json)
  * [`02_client_intake_nda_risk_docx.json`](https://github.com/Gman-hu/n8n-nodes-high-fidelity-docx/blob/main/examples/cloud/02_client_intake_nda_risk_docx.json)
  * [`03_financial_audit_mermaid_ledger_docx.json`](https://github.com/Gman-hu/n8n-nodes-high-fidelity-docx/blob/main/examples/cloud/03_financial_audit_mermaid_ledger_docx.json)

## Compatibility

* Tested with n8n `1.60.0+` and `2.x` (Node.js `20+` / `22+`).
* Zero runtime npm dependencies (`strict: true` n8n Cloud compliant).

---

## License

[MIT](./LICENSE)