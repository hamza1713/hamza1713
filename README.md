<a id="top"></a>

<h1 align="center">Hamza Ali</h1>
<p align="center"><b>AI Engineer · Agent &amp; MCP Security</b><br>
I build guardrails that let AI agents and RAG work safely on real company data.</p>

<p align="center">
  <a href="https://personalportfolio-theta-gules-56.vercel.app/"><img src="assets/portfolio.svg" width="190" alt="Portfolio"></a>
  <a href="https://personalportfolio-theta-gules-56.vercel.app/assets/Hamza_Ali_Resume_GenAI_Engineer.pdf"><img src="assets/resume.svg" width="190" alt="Resume PDF"></a>
  <a href="https://www.linkedin.com/in/hamza-ali-ai/"><img src="assets/linkedin.svg" width="190" alt="LinkedIn"></a>
  <a href="mailto:hamza171324@gmail.com"><img src="assets/contact.svg" width="190" alt="Email"></a>
</p>

**Open to AI Engineer and Python backend roles** · remote (UTC+5, full Gulf overlap, 4–5 h with UK/EU) or on-site in Lahore · [hamza171324@gmail.com](mailto:hamza171324@gmail.com)

## How I build

**Deterministic first.** Access control, SQL parsing and static analysis run in plain code *before* any model sees a request. They're cheap, fast and predictable; the LLM only handles what code can't. Security lives in code, not in prompts.

**With AI, and verified.** I use Claude Code and Cursor to draft code. I design the architecture, write the security rules and test plans, and review every change before it merges. Each repo documents its tests and its limits, and I wrote a free [119-page handbook on reviewing AI-written code](https://www.linkedin.com/in/hamza-ali-ai/recent-activity/all/).

## Flagship work

[![mcp-secure-db](assets/mcp-secure-db.svg)](https://github.com/hamza1713/mcp-secure-db)

**mcp-secure-db** · lets AI agents query a database read-only through MCP, behind 6 independent safeguards (role-based tool access, SQL AST validation, sandboxed execution, hard timeouts, PII blocking, audit logs). **313 tests** across 24 files, including bypass, fuzz and red-team cases.
[Repo](https://github.com/hamza1713/mcp-secure-db) · [Claims register](https://github.com/hamza1713/mcp-secure-db/blob/main/docs/CLAIMS.md) · `TypeScript` `Node.js` `MCP` `PostgreSQL` `SQLite`

[![AI Code Review Agent](assets/code-review.svg)](https://github.com/hamza1713/AI-Code-Review-Agent)

**AI Code Review Agent** · runs Semgrep, Bandit and AST checks first, then a 3-agent CrewAI review, so the LLM only reviews what tools can't. Ships as a GitHub Action, SARIF export and 8 MCP tools for Claude Code and Cursor. **14/14** seeded-defect regression cases caught.
[Repo](https://github.com/hamza1713/AI-Code-Review-Agent) · [Architecture](https://github.com/hamza1713/AI-Code-Review-Agent/blob/main/docs/ARCHITECTURE_AND_STRUCTURE.md) · `Python` `FastAPI` `CrewAI` `Tree-sitter` `React`

[![FinSight](assets/finsight.svg)](https://github.com/hamza1713/finsight)

**FinSight** *(final-year project)* · company document Q&A plus plain-English database questions, where each user only retrieves what their role allows. **0 leaks across 6 roles** in testing; hybrid search with reranking; sandboxed SQL.
[Repo](https://github.com/hamza1713/finsight) · [Security tests](https://github.com/hamza1713/finsight/blob/main/verification/test_security.py) · `Python` `FastAPI` `ChromaDB` `DuckDB` `Redis`

[![Factscope-AI](assets/factscope.svg)](https://github.com/hamza1713/Factscope-AI)

**Factscope-AI** · news fact-checking for web and desktop: splits articles into claims, verifies them with search grounding, and falls back across 3 model tiers when quota runs out.
[Repo](https://github.com/hamza1713/Factscope-AI) · `TypeScript` `React` `Express` `Electron`

## Open source

- **mcp-use** · [PR #3055](https://github.com/mcp-use/mcp-use/pull/3055): a role-based SQLite MCP server example using mcp-use's RBAC middleware (in review).

<details>
<summary><b>More projects</b></summary>

- [Portfolio &amp; Systems Lab](https://github.com/hamza1713/Portfolio) · React/TypeScript site with interactive MCP and cost explorers
- [Autonomous Social Media Brand Manager](https://github.com/hamza1713/Autonomous-Social-Media-Brand-Manager) · 5-agent CrewAI pipeline
- [Deep-Fake Detection](https://github.com/hamza1713/Deep-Fake-Detection) · experimental multimodal media analysis
- [DS-ML-PROJECTS](https://github.com/hamza1713/DS-ML-PROJECTS) · tabular ML with cross-validated XGBoost

</details>

## Stack

- **AI:** Python · TypeScript · LangGraph · CrewAI · MCP · RAG (hybrid search, reranking) · RAGAS
- **Backend &amp; data:** FastAPI · Node.js · PostgreSQL · SQLite · DuckDB · Redis · ChromaDB
- **Quality &amp; infra:** Pytest · Vitest · Semgrep · Docker · GitHub Actions

---

BS Computer Science, Abbottabad University of Science and Technology (2026) · Lahore, Pakistan
