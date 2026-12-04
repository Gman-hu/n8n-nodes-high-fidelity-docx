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

## Template Modes

* **Corporate Template Binary (Default)**: Reads an incoming `.docx` binary property (e.g., `data` from a Google Drive or SharePoint download node) and injects compiled OOXML strictly above `<w:sectPr>`, preserving corporate headers, footers, margins, and watermarks.
* **Domain Preset**: Synthesizes a domain-tuned template in sub-millisecond RAM (`Automatic Domain Selection`, `Executive Brief`, `Financial Executive Audit`, `Academic Journal`, `Technical Runbook`, or `Creative Production Bible`)—ideal when attaching this node directly as an **AI Agent Tool**.
* **Default Fallback Template**: Generates a clean Word 2013+ (`compatibilityMode=15`) A4 document in RAM for rapid testing.

---

## Compatibility

* Tested with n8n `1.60.0+` and `2.x` (Node.js `20+` / `22+`).
* Zero runtime npm dependencies (`strict: true` n8n Cloud compliant).

---

## License

[MIT](./LICENSE)