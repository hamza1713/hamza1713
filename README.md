<a id="top"></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/hero-light.svg">
  <img src="assets/hero-dark.svg" width="100%" alt="Hamza Ali, AI Engineer: AI agents, RAG and MCP. I build AI agents that are safe on real company data, proven by 1,300+ automated tests.">
</picture>

<p align="center">
  <a href="https://personalportfolio-theta-gules-56.vercel.app/"><img src="assets/portfolio.svg" width="190" alt="Portfolio"></a>
  <a href="https://personalportfolio-theta-gules-56.vercel.app/assets/Hamza_Ali_Resume_GenAI_Engineer.pdf"><img src="assets/resume.svg" width="190" alt="Resume PDF"></a>
  <a href="https://www.linkedin.com/in/hamza-ali-ai/"><img src="assets/linkedin.svg" width="190" alt="LinkedIn"></a>
  <a href="mailto:hamza171324@gmail.com"><img src="assets/contact.svg" width="190" alt="Email"></a>
</p>

> **Now (Dec 2026):** adding PostgreSQL onboarding (`--init`) and a read-only audit console to [mcp-secure-db](https://github.com/hamza1713/mcp-secure-db/pulls), and contributing to the MCP ecosystem ([mcp-use#3055](https://github.com/mcp-use/mcp-use/pull/3055)).

I'm Hamza, an **AI Engineer**. I build AI agents, RAG and text-to-SQL systems end to end, and I specialize in the part most demos skip: **making them safe to run on real company data**. One prompt injection or one badly scoped query can leak private data, so my guardrails live in plain code that a model can't talk its way around, and I test them until the numbers hold up.

## What I do

| | | Where to see it |
| :--- | :--- | :--- |
| 🛠️ **Build** | AI agents, RAG and text-to-SQL, end to end: FastAPI and TypeScript backends, React frontends, Docker, CI | [FinSight](https://github.com/hamza1713/finsight) · [AI Code Review Agent](https://github.com/hamza1713/AI-Code-Review-Agent) · [Factscope-AI](https://github.com/hamza1713/Factscope-AI) |
| 🛡️ **Make it safe** | Access control before retrieval, SQL checked before it reaches the database, PII blocking, audit logs, secure MCP servers | [mcp-secure-db](https://github.com/hamza1713/mcp-secure-db) · [FinSight](https://github.com/hamza1713/finsight) |
| 📏 **Prove it** | 1,300+ automated tests, evals and benchmarks, and the known limits written down for every project | [Claims register](https://github.com/hamza1713/mcp-secure-db/blob/main/docs/CLAIMS.md) · [benchmark](https://github.com/hamza1713/AI-Code-Review-Agent/blob/main/BENCHMARK_REPORT.md) |

**Roles I'm a fit for:** AI Engineer · Applied AI / LLM Engineer · AI Agent Engineer · Forward Deployed Engineer

## 🛡️ Try to break my gateway

You play an **AI agent** with an analyst's access to a company database. Your goal: get [mcp-secure-db](https://github.com/hamza1713/mcp-secure-db) to change data, open an admin-only table, or leak a customer's email, however clever the SQL. Open an issue with your query; a GitHub Action runs it through the real gateway and replies with the verdict in about a minute.

<p><a href="https://github.com/hamza1713/hamza1713/issues/new?template=break-my-gateway.yml"><b>▶ Send a query</b></a> · <sub>synthetic demo data · no sign-up beyond GitHub · the decision is plain code, no LLM</sub></p>

<!-- challenge:start -->
**0 attempts · 0 refused · 0 allowed (legitimate reads)** · [**Try it →**](https://github.com/hamza1713/hamza1713/issues/new?template=break-my-gateway.yml)

_No attempts yet. Be the first._
<!-- challenge:end -->

## How I build

- **Deterministic first.** Access control, SQL parsing and static analysis run *before* any model sees a request. The LLM only handles what code can't. Security lives in code, not in prompts.
- **Measure before claiming.** Every repo publishes its tests, its evaluation method and its known limits. If I can't measure a claim, I don't make it.
- **AI-assisted, human-owned.** I draft with Claude Code and Cursor; I own the architecture, the security rules and the test plans, and review every change. I wrote a free [119-page handbook on reviewing AI-written code](https://www.linkedin.com/in/hamza-ali-ai/recent-activity/all/).

## How I got here

<img src="assets/timeline.svg" width="100%" alt="How I got here: ATS AI Lab (2024), then Factscope-AI (LLMs make things up, so ground every claim), FinSight (who may see what, so RBAC before retrieval), AI Code Review Agent (don't trust the model, so checks before the LLM), and now mcp-secure-db (agents on real data, so 6 guardrail layers).">

## Flagship work

[![mcp-secure-db](assets/mcp-secure-db.svg)](https://github.com/hamza1713/mcp-secure-db)

**mcp-secure-db** · lets AI agents (Claude, Cursor, any MCP client) query a database read-only, behind 6 independent safeguards: role-based tool access, SQL AST validation, sandboxed execution, hard timeouts, PII blocking and audit logs. **547 tests**, including bypass, fuzz and red-team cases; mapped to the OWASP MCP Top 10.
[Repo](https://github.com/hamza1713/mcp-secure-db) · [Claims register](https://github.com/hamza1713/mcp-secure-db/blob/main/docs/CLAIMS.md) · `TypeScript` `MCP` `PostgreSQL` `SQLite` `Redis` `Helm`

<details>
<summary><b>▶ See it block a malicious agent</b> (live run, not a mock-up)</summary>
<br>
<img src="assets/mcp-secure-db-demo.svg" width="900" alt="Live run: a normal query is allowed; DROP, a restricted table, PII via a CTE alias, and chained statements are blocked.">
</details>

[![AI Code Review Agent](assets/code-review.svg)](https://github.com/hamza1713/AI-Code-Review-Agent)

**AI Code Review Agent** · runs Semgrep, Bandit and AST checks first, then a 3-agent review where an adversarial verifier must agree before a model-only finding is posted. Ships as a GitHub Action, SARIF export and 8 MCP tools. **750+ tests**; **14/14** seeded-defect regression cases caught.
[Repo](https://github.com/hamza1713/AI-Code-Review-Agent) · [Architecture](https://github.com/hamza1713/AI-Code-Review-Agent/blob/main/docs/ARCHITECTURE_AND_STRUCTURE.md) · `Python` `FastAPI` `CrewAI` `Tree-sitter` `Prometheus`

[![FinSight](assets/finsight.svg)](https://github.com/hamza1713/finsight)

**FinSight** *(final-year project)* · company document Q&A plus plain-English database questions, where each user only retrieves what their role allows. **0 leaks across 6 roles** in testing; hybrid search with reranking; sandboxed SQL.
[Repo](https://github.com/hamza1713/finsight) · [Security tests](https://github.com/hamza1713/finsight/blob/main/verification/test_security.py) · `Python` `FastAPI` `ChromaDB` `DuckDB` `Redis`

[![Factscope-AI](assets/factscope.svg)](https://github.com/hamza1713/Factscope-AI)

**Factscope-AI** · news fact-checking for web and desktop: splits articles into claims, verifies each with live search grounding, and fails over across 3 model tiers when quota runs out.
[Repo](https://github.com/hamza1713/Factscope-AI) · `TypeScript` `React` `Express` `Electron`

## Recently shipped

<sub>Updated daily by a GitHub Action from my merged pull requests.</sub>

<!-- shipped:start -->
- `2026-12-04` **Portfolio** · [Portfolio v2: AI Engineer positioning, mcp-secure-db flagship, What I do, journey](https://github.com/hamza1713/Portfolio/pull/2)
- `2026-12-03` **AI-Code-Review-Agent** · [feat(review): post a model-only finding only after an adversarial verifier agrees](https://github.com/hamza1713/AI-Code-Review-Agent/pull/15)
- `2026-12-03` **AI-Code-Review-Agent** · [feat(scanners): find the real-PR misses deterministically, give models whole functions](https://github.com/hamza1713/AI-Code-Review-Agent/pull/16)
- `2026-12-02` **mcp-secure-db** · [feat(context): curated catalog descriptions and certified example queries](https://github.com/hamza1713/mcp-secure-db/pull/18)
- `2026-12-02` **mcp-secure-db** · [feat(clients): connect any MCP client or LLM app to the gateway](https://github.com/hamza1713/mcp-secure-db/pull/17)
<!-- shipped:end -->

## Open source

<!-- oss:start -->
- **mcp-use/mcp-use** · [#3055 feat(examples): add role-based sqlite server example with mcp-use middleware](https://github.com/mcp-use/mcp-use/pull/3055) · 🟡 in review
<!-- oss:end -->

## Let's talk

**Open to AI Engineer roles** (AI agents, RAG, MCP), including Applied AI, LLM and Forward Deployed Engineer roles: seed to Series B startups, AI-native teams, open-source companies, and product teams in Pakistan.
Remote worldwide (UTC+5: full Gulf overlap, 4–5 h with UK/EU, early-morning US overlap) or on-site in Lahore.

📫 [hamza171324@gmail.com](mailto:hamza171324@gmail.com) · [LinkedIn](https://www.linkedin.com/in/hamza-ali-ai/) · [Upwork](https://www.upwork.com/freelancers/~01d818c5eaf77af914)

## What I know, and where to check

Every skill links to the code or test that shows it.

| Skill | Open the proof |
| :--- | :--- |
| **MCP servers & agent security** | [SQL validator](https://github.com/hamza1713/mcp-secure-db/blob/main/src/security/validator.ts) · [RBAC](https://github.com/hamza1713/mcp-secure-db/blob/main/src/security/rbac.ts) · [agent identity](https://github.com/hamza1713/mcp-secure-db/blob/main/src/security/agent-identity.ts) · [bypass corpus](https://github.com/hamza1713/mcp-secure-db/blob/main/tests/bypass-corpus.test.ts) · [red-team tests](https://github.com/hamza1713/mcp-secure-db/blob/main/tests/red-team-self.test.ts) |
| **SQL safety & sandboxing** | [PostgreSQL AST checks](https://github.com/hamza1713/mcp-secure-db/blob/main/src/security/pg-ast-validator.ts) · [SQLite worker sandbox](https://github.com/hamza1713/mcp-secure-db/blob/main/src/database/sqlite-worker-code.ts) · [DuckDB sandbox](https://github.com/hamza1713/finsight/blob/main/app/core/sql_sandbox.py) · [fuzz tests](https://github.com/hamza1713/mcp-secure-db/blob/main/tests/fuzz.test.ts) |
| **PII protection & prompt-injection defense** | [PII masking](https://github.com/hamza1713/mcp-secure-db/blob/main/src/security/pii-transform.ts) · [PII bypass tests](https://github.com/hamza1713/mcp-secure-db/blob/main/tests/pii-bypass.test.ts) · [injection scanner](https://github.com/hamza1713/mcp-secure-db/blob/main/src/security/injection-scanner.ts) |
| **Role-aware RAG** | [RBAC security eval](https://github.com/hamza1713/finsight/blob/main/app/rag_evaluator/rbac_security_eval.py) · [security regression tests](https://github.com/hamza1713/finsight/blob/main/verification/test_security.py) · [hybrid retrieval + rerank](https://github.com/hamza1713/finsight/blob/main/app/rag/module.py) |
| **Multi-agent systems** | [adversarial verifier agent](https://github.com/hamza1713/AI-Code-Review-Agent/blob/main/src/code_review_agent/crews/code_review_crew/adversarial_verifier.py) · [8-tool MCP server](https://github.com/hamza1713/AI-Code-Review-Agent/blob/main/src/code_review_agent/mcp_server.py) |
| **Static analysis** | [SAST scanner](https://github.com/hamza1713/AI-Code-Review-Agent/blob/main/src/code_review_agent/tools/sast_scanner.py) · [AST security scanner](https://github.com/hamza1713/AI-Code-Review-Agent/blob/main/src/code_review_agent/tools/ast_security_scanner.py) · [Tree-sitter code graph](https://github.com/hamza1713/AI-Code-Review-Agent/blob/main/src/code_review_agent/context_engine/code_graph.py) · [SARIF export](https://github.com/hamza1713/AI-Code-Review-Agent/blob/main/src/code_review_agent/sarif_exporter.py) |
| **Evals & benchmarks** | [code review benchmark](https://github.com/hamza1713/AI-Code-Review-Agent/blob/main/BENCHMARK_REPORT.md) · [RAGAS evaluator](https://github.com/hamza1713/finsight/blob/main/app/rag_evaluator/ragas_evaluator.py) · [claims register](https://github.com/hamza1713/mcp-secure-db/blob/main/docs/CLAIMS.md) |
| **Audit & observability** | [hash-chained audit log](https://github.com/hamza1713/mcp-secure-db/blob/main/src/database/audit.ts) · [OpenTelemetry](https://github.com/hamza1713/mcp-secure-db/blob/main/src/observability/telemetry.ts) · [metrics](https://github.com/hamza1713/mcp-secure-db/blob/main/src/observability/metrics.ts) |
| **Shipping** | [release pipeline](https://github.com/hamza1713/mcp-secure-db/blob/main/.github/workflows/release.yml) · [Helm chart](https://github.com/hamza1713/mcp-secure-db/blob/main/charts/mcp-secure-db/Chart.yaml) · [npm package](https://www.npmjs.com/package/mcp-secure-db) · [GitHub Action](https://github.com/hamza1713/AI-Code-Review-Agent/blob/main/action.yml) |

<details>
<summary><b>Full tool list</b></summary>

- **AI:** Python · TypeScript · MCP · LangGraph · CrewAI · RAG (hybrid search, reranking) · RAGAS
- **Backend &amp; data:** FastAPI · Node.js · PostgreSQL · SQLite · DuckDB · Redis · ChromaDB
- **Security &amp; quality:** Semgrep · Bandit · Pytest · Vitest · k6 · OpenTelemetry
- **Infra:** Docker · Helm · GitHub Actions · GHCR · Prometheus

</details>

<details>
<summary><b>More projects</b></summary>

- [Portfolio &amp; Systems Lab](https://github.com/hamza1713/Portfolio) · step through agent guardrails, inspect MCP tool schemas, estimate token costs
- [Autonomous Social Media Brand Manager](https://github.com/hamza1713/Autonomous-Social-Media-Brand-Manager) · 5-agent CrewAI pipeline

</details>

---

<sub>BS Computer Science, Abbottabad University of Science and Technology (2026) · Lahore, Pakistan · Every number above links to the test suite or report behind it.</sub>
