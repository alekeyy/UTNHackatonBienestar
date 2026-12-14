# AI Document Assistant

A learning project for two people: upload documents, then ask questions and get answers drawn only from those documents, with the source shown.

## Language

**Document**:
A file a person uploaded to ask questions about: PDF, Markdown or plain text.
_Avoid_: file, upload, source (when you mean the whole file)

**Document status**:
Where a document is in ingestion: processing, ready or failed. Only ready documents are searched.
_Avoid_: state, progress

**Ingestion**:
Turning a document into searchable pieces, which runs after the upload has already returned.
_Avoid_: indexing, import, processing (as a noun for the whole step)

**Chunk**:
A piece of a document, cut along its structure (heading, page, paragraph), that search can return.
_Avoid_: piece, segment, passage, fragment

**Source**:
A chunk an answer was built from, shown with its document name, its place in the document (page or heading path) and its text.
_Avoid_: citation, reference

**Sample documents**:
The fixed set of Spanish documents that both repos use for building and testing.
_Avoid_: test data, corpus, dataset

**Evaluation set**:
Shared questions about the sample documents, each with its expected answer and expected source, used to score a change.
_Avoid_: golden set, test set, benchmark

**Conversation**:
The questions and answers in the chat that's open now. It ends on reload and is never saved.
_Avoid_: session, thread, history
