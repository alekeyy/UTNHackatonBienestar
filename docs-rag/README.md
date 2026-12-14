# docs-rag

Shared source of truth for a learning project: an AI document assistant (RAG) built separately by two people, each in their own repo. Nothing here is part of the Bene Stare app.

| File | What it is |
| --- | --- |
| [PLAN.md](PLAN.md) | Decisions and build steps |
| [CONTEXT.md](CONTEXT.md) | Glossary for the assistant (not the Bene Stare glossary at the repo root) |

## Sample documents

Spanish documents both repos ingest and test against:

- [`README.md`](../README.md)
- [`CONTEXT.md`](../CONTEXT.md)
- [`presentacion/README.md`](../presentacion/README.md)
- [`sample-docs/bene-stare-base-de-conocimiento.pdf`](sample-docs/bene-stare-base-de-conocimiento.pdf): 15 pages. A copy of the team's knowledge-base file (Markdown, from the AI document assistant folder), printed to PDF. If that file changes, the PDF must be made again.
- [`sample-docs/presentacion-texto-y-notas.txt`](sample-docs/presentacion-texto-y-notas.txt): the 12 slides of `presentacion/index.html` as plain text, with each slide's speaker notes below it. Made from the HTML with a small parser.

## Evaluation set

[evaluation-set.json](evaluation-set.json): questions about the sample documents. Write the `version` and the commit next to every score, so scores can be compared.

Each question has:

- `question`: in Spanish, a few in English (the answer comes back in the question's language).
- `expected_answer`: what a correct answer says. `null` means the documents don't cover it: the right reply is "No está en tus documentos." with no source.
- `expected_sources`: where the answer is. Any one of them counts. `document` is the path from the repo root; `location` is the heading path (`#` to `###` only; bold glossary terms are not headings). PDF sources use `page` (from 1) instead of `location`; TXT sources have neither.

**Source hit:** a question scores a hit when one of the top results has the same `document` and exactly the same `location` (or `page`) as an expected source. A section cut into several chunks keeps its heading path, so exact matching still works.
