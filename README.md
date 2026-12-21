# Ask AI
Your documents. Your questions. Instant insights.

A responsive PDF question-and-answer interface built with Flask, pypdf and JavaScript. This initial version retrieves relevant text passages using weighted keyword matching and cites their page numbers. It does not use an LLM or generate synthesized answers. No API key required.

## Run locally
```bash
python -m pip install -r requirements.txt
python app.py
```
Open http://127.0.0.1:5000.

## Features
- PDF upload and document-specific search
- Ranked passages with page references
- Responsive chat interface
- 4 MB request and 150-page limits

## Limitations
English-oriented lexical retrieval may miss paraphrases and cannot reason across passages. Scanned PDFs need OCR. The app resends the PDF for each question and does not intentionally persist it. Do not upload sensitive documents to untrusted hosting. Public deployment needs rate limits, resource isolation and security review.

## Roadmap
Semantic embeddings, vector retrieval, optional LLM answer generation with citations, OCR and automated tests.

## License
MIT
