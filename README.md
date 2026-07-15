<p align="center">
  <img src="https://img.shields.io/badge/Status-Em%20Andamento-yellow" alt="Status do Projeto">
</p>

## About the project

The **Notes API** is an application focused 100% on a markdown/notes microservice, integrating a few external and internal services to compose its logic:

- **Storage**: combines **S3 Storage (MinIO)** with a **PostgreSQL** database to persist the notes' metadata.
- **Grammar Check**: an internal service responsible for checking the grammar of the note's content.
- **Render Markdown**: another internal service responsible for converting the Markdown content into HTML.


## Table of Contents

- [About the project](#about-the-project)
- [Endpoints](#endpoints)
  - [Create a note](#create-a-note)
  - [Check grammar](#check-grammar)
  - [Render Markdown to HTML](#render-markdown-to-html)
- [Layered architecture](#layered-architecture)
- [Tech stack](#tech-stack)
- [Running the project](#running-the-project)

---

## Endpoints

### Create a note

`POST /api/v1/notes`

Receives the note's content in Markdown via `multipart/form-data`.

```http
POST /api/v1/notes HTTP/1.1
Content-Type: multipart/form-data; boundary=----WebKitFormBoundary[KEY]

------WebKitFormBoundary[KEY]
Content-Disposition: form-data; name="note"; filename="note.md"
Content-Type: text/markdown
```

**Flow:**
1. The file is received using **Multer**.
2. The content is sent to the storage service (**MinIO**).
3. The information is persisted in the database (`id`, `filename`, `bucket_name`, `size`, etc.).

---

### Check grammar

`GET /api/v1/notes/:id/check-grammar`

Fetches the note's metadata from the database, retrieves the Markdown buffer, and sends it to a grammar-checking library.

**Notes:**
- Initially, only English grammar checking is supported.
- There's no issue with the content being in Markdown format.

**Libraries used:**

| Lib | Purpose |
|---|---|
| `remark-parse` | Parses the Markdown |
| `remark-retext` | Bridges Markdown to plain text |
| `retext-english` | Understands English grammar |
| `retext-spell` | Spell checker |
| `dictionary-en` | English dictionary |

---

### Render Markdown to HTML

`GET /api/v1/notes/:id/render`

Converts the note's Markdown content into HTML.

**Candidate libraries:**
- `markdown-it`
- `remark`
- `rehype`

---

## Layered architecture

The project follows **Hexagonal Architecture (Ports & Adapters)** principles, separating business rules from infrastructure details:

![Architecture](./docs/imgs_readme/notes.drawio.png)

- **`NotesController`** → receives HTTP requests and delegates to `NotesServicePort`.
- **`NotesServicePort`** *(interface)* → contract implemented by `NotesService`.
- **`NotesService`** → orchestrates the use cases (`CreateNotesUseCase`, `CheckGrammarNotesUseCase`, `RenderNotesUseCase`) and the `StoragePort`.
- **`StoragePort`** *(interface)* → implemented by `MinIOProvider`.
- **`NotesRepositoryPort`** *(interface)* → used by the use cases to access the database.

---

## Tech stack

- **Node.js** + **TypeScript** + **NestJS**
- **Multer** — file upload
- **MinIO** — S3-compatible storage
- **MySQL** — metadata persistence
- **remark / retext** — grammar checking
- **markdown-it / remark / rehype** — Markdown-to-HTML rendering

---

## Running the project

```bash
# Clone the repository
git clone <repository-url> notes-api
cd notes-api

# Install dependencies
npm i

# Set up environment variables
cp .env.example .env

# Start infrastructure services (MinIO + MySQL)
docker compose up --build

# Start the application
npm start dev
```