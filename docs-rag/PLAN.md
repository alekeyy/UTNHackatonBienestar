# AI Document Assistant: plan

A learning project for two people to understand AI engineering. Each person builds their own repo toward the same goal. Upload documents, ask questions, get answers drawn only from those documents, with the source shown.

Words used here are defined in [CONTEXT.md](CONTEXT.md).

## Constraints

- Free of charge. No paid APIs, no paid hosting.
- Runs on each person's own computer. No sign-in, one user.
- Built from scratch: no Ollama, no reuse of earlier components.
- Web development is not the learning goal: the interface stays as thin as possible.

## Decisions

| Area | Decision |
| --- | --- |
| Interface | Streamlit: a documents page and a chat page |
| Backend | FastAPI (Python) |
| Document types | PDF, Markdown, TXT. DOCX and HTML later |
| Ingestion | Runs as a FastAPI background task after upload; document status goes processing → ready or failed |
| Document registry | SQLite table: name, type, content hash, status, upload date |
| Duplicates | Refused by content hash: "Ya está cargado." |
| Chunking | By structure: headings for Markdown, page then paragraph for PDF, paragraph for TXT. Chunks over the size limit are cut further with overlap. Size is a setting |
| Embeddings | Local Hugging Face multilingual model (multilingual-e5) via `sentence-transformers`. Free, no key, no rate limits |
| Vector store | Chroma, local folder |
| Answer model | Gemini Flash (Google AI Studio free key). Groq only if Gemini limits get in the way |
| Local test model | Llama 3.2 3B Instruct, 4-bit GGUF, run with `llama-cpp-python`. For testing offline or past the free limits, not for judging answer quality. Used on the CPU-only machine; optional for the other repo (on a GTX 1660 Super it fits in GPU memory with the CUDA build) |
| Data sent to the cloud | Questions and sample documents only. Nobody uploads anything private |
| No good chunk | If the best match is below the score cutoff, do not call the model: reply "No está en tus documentos." |
| Answer language | The language of the question |
| Source shown | Document name, place in the document (page or heading path) and the chunk text, expandable |
| Conversation | Lives only in the open chat; search covers all ready documents |
| Follow-up questions | The model rewrites them using recent turns before search (step 9) |
| Sample documents | Spanish: the Bene Stare docs, plus one public Spanish PDF with real pages and one Spanish TXT |
| Evaluation set | 20 to 30 questions with expected answer and expected source, shared by both repos |
| Shared material | The `docs-rag/` folder of the [UTNHackatonBienestar](https://github.com/alekeyy/UTNHackatonBienestar) repo holds this plan, the glossary, the sample document list and the evaluation set. Code lives in each person's own repo |
| Scoring | Source hit rate (code), answer correctness (model as judge), plus a few checked by hand |

## Flow

```
upload → registry (processing) → extract text → chunks → embeddings → Chroma → registry (ready)

question → [rewrite follow-up] → embed → search Chroma → best score < cutoff? → "No está en tus documentos."
                                                    └─ else → Gemini with chunks → streamed answer + sources
```

## Steps

Each step ends with something you can run and check.

1. **Setup.** Python project, FastAPI skeleton, `.env` with the Gemini key, one settings module (chunk size, overlap, result count, score cutoff, model names).
   *Done when:* the API starts and settings load from `.env`.
2. **Evaluation set.** In `docs-rag/`: add the Spanish PDF and TXT to the sample documents, and write 20 to 30 questions, each with expected answer and expected source.
   *Done when:* both code repos read the same files from their clone of UTNHackatonBienestar.
3. **Ingestion.** Text extraction per type (`pypdf` for PDF with page numbers; headings for Markdown; paragraphs for TXT), chunking by structure, metadata on every chunk, duplicate check by hash, SQLite registry with status.
   *Done when:* ingesting the sample documents prints chunks with correct document name and page or heading path.
4. **Embeddings and Chroma.** Load multilingual-e5, embed chunks, store with metadata. Use the `passage: ` prefix for chunks and `query: ` for questions (e5 expects them). Deleting a document removes its file, its chunks and its registry row.
   *Done when:* a search from the command line returns sensible chunks.
5. **Search.** Top results plus the score cutoff. Score source hit rate on the evaluation set; tune chunk size, overlap, result count and cutoff here.
   *Done when:* there is a baseline hit rate written down.
6. **Answers.** Prompt Gemini with the chunks only, answer in the question's language, return sources. Score with the model as judge, check a few by hand.
   *Done when:* the evaluation set has both scores.
   *Optional:* switch the answer model to local Llama 3.2 3B with a setting, so the pipeline runs without the Gemini key. Its scores are not comparable with Gemini's: write them down separately.
7. **API.** Endpoints: upload (ingestion in background), list, delete, status, ask (streamed).
   *Done when:* the whole flow works through the API.
8. **Streamlit.** Documents page (upload, list, delete, status) and chat page (streaming, expandable sources).
   *Done when:* the whole flow works from the browser.
9. **Follow-ups.** Rewrite follow-up questions with recent turns before search.
   *Done when:* the evaluation set shows it helps, or it is dropped.

## Later

Groq as fallback, keyword search mixed with vector search, reranking, DOCX and HTML.
