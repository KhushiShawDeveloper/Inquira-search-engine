# Inquira — A Lightweight Web Search Engine

**Discover. Index. Search.**

Inquira is a lightweight web search engine built to explore the fundamental concepts behind modern search systems. It crawls websites, extracts webpage content, and stores the collected information for searching.

The project is being developed around a modular search architecture consisting of web crawling, content processing, indexing, information retrieval, and relevance-based ranking.

Built with React, Node.js, Express.js, and MongoDB, Inquira aims to provide practical insights into how search engines collect, organize, and retrieve information from the web.

---

## Overview

Search engines rely on multiple interconnected processes to discover and retrieve relevant information. Inquira explores these processes through a full-stack implementation.

### Core Features

- **Web Crawling:** Fetch webpage content using Axios.
- **HTML Parsing:** Extract webpage information using Cheerio.
- **Robots.txt Support:** Check crawling permissions using robots-parser.
- **Content Storage:** Store extracted webpage data in MongoDB.
- **Search API:** Retrieve matching indexed webpage records.
- **Search History:** Save, retrieve, and manage previous search queries.
- **Responsive Interface:** Search through a React-based user interface.

### Planned Search Engine Capabilities

- Inverted index for efficient term-based retrieval.
- Text processing and tokenization.
- TF-IDF-based relevance scoring.
- Improved search result ranking.
- Optimized database indexing.

---

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Web Crawling | Axios |
| HTML Parsing | Cheerio |
| Crawling Permissions | robots-parser |
| HTTP Client | Axios |
| Version Control | Git, GitHub |

---

## System Architecture

Inquira follows a client-server architecture. The React frontend communicates with an Express backend through REST APIs, while MongoDB handles persistent data storage.

### High-Level Architecture

```mermaid
flowchart TD
    U[User] --> FE[React Frontend]
    FE --> API[Express REST API]

    API --> C[Crawler Module]
    API --> S[Search Module]
    API --> H[Search History Module]

    C --> P[(Pages Collection)]
    S --> P
    H --> SH[(SearchHistory Collection)]

    S --> API
    API --> FE
    FE --> U
```

---

## Search Engine Pipeline

Inquira is designed around five fundamental stages.

```mermaid
flowchart TD
    A[Web URLs] --> B[1. Crawling]
    B --> C[2. Content Processing]
    C --> D[3. Indexing]
    D --> E[4. Retrieval]
    E --> F[5. Ranking]
    F --> G[Search Results]
```

### 1. Web Crawling

The crawler fetches webpages from a given starting URL.

Responsibilities:
- Validate URLs.
- Check robots.txt permissions.
- Fetch HTML using Axios.
- Extract webpage information using Cheerio.
- Normalize URLs.
- Store extracted page data in MongoDB.

### 2. Content Processing

Extracted webpage content needs to be cleaned and prepared before indexing.

Planned processing operations:
- Remove unnecessary HTML content.
- Normalize text.
- Tokenize webpage content.
- Remove or handle common stop words.
- Prepare terms for indexing.

### 3. Indexing

Inquira plans to implement an inverted index to organize terms and their corresponding documents.

An inverted index maps individual terms to the documents in which they appear.

Example:

Consider two documents:

- Document 1: JavaScript is a programming language.
- Document 2: JavaScript is used for web development.

Example inverted index:

```javascript
{
  javascript: [1, 2],
  programming: [1],
  language: [1],
  web: [2],
  development: [2]
}
```

This structure will allow the search engine to retrieve relevant documents without scanning the complete content of every webpage for each query.

### 4. Information Retrieval

When a user submits a search query:

1. Process the search terms.
2. Look up matching terms in the inverted index.
3. Retrieve the associated document identifiers.
4. Collect matching webpage information.

### 5. Ranking

Matching documents need to be ordered according to their relevance to the search query.

The planned first ranking approach is **TF-IDF (Term Frequency–Inverse Document Frequency)**.

TF-IDF estimates the importance of a term within a document relative to the entire document collection.

Future exploration may include BM25 for improved relevance scoring.

---

## Web Crawling Workflow

```mermaid
flowchart TD
    A[Starting URL] --> B[Validate URL]
    B --> C{Valid URL?}
    C -->|No| D[Return Error]
    C -->|Yes| E[Check robots.txt]
    E --> F{Allowed to Crawl?}
    F -->|No| G[Skip URL]
    F -->|Yes| H[Fetch HTML with Axios]
    H --> I[Parse HTML with Cheerio]
    I --> J[Extract Page Content]
    J --> K[Normalize URL]
    K --> L[Save to MongoDB]
```

---

## Search Workflow

The current search implementation retrieves matching webpage records from MongoDB. The inverted-index-based retrieval and ranking stages are planned enhancements.

```mermaid
sequenceDiagram
    participant U as User
    participant R as React Frontend
    participant E as Express API
    participant S as Search Module
    participant M as MongoDB

    U->>R: Enter search query
    R->>E: GET /api/search?q=...
    E->>S: Process query
    S->>M: Retrieve matching pages
    M-->>S: Matching documents
    S-->>E: Search results
    E-->>R: JSON response
    R-->>U: Display results
```

---

## Database Design

Inquira uses MongoDB for storing webpage information and search history.

### Pages Collection

Stores information extracted during crawling.

Typical fields include:
- URL
- Page title
- Extracted text/content
- Other metadata collected by the crawler

### SearchHistory Collection

Stores previous user search queries.

Typical fields include:
- Search query
- Search timestamp

### Planned InvertedIndex Collection

A separate collection is planned for storing indexed terms and their associated document references.

Example conceptual structure:

```javascript
{
  term: "javascript",
  documents: [
    {
      pageId: "document_id_1",
      termFrequency: 2
    },
    {
      pageId: "document_id_2",
      termFrequency: 1
    }
  ]
}
```

The final schema may evolve as the indexing and ranking implementations develop.

---

## API Documentation

Base URL:

```text
http://localhost:3000
```

### Crawler API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/crawler/start` | Start crawling from a given URL |

Example request:

```json
{
  "url": "https://example.com",
  "maxPages": 20
}
```

### Search API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/search?q=query` | Search stored webpage content |

Example:

```http
GET /api/search?q=javascript
```

### Search History

The search history functionality supports saving searches and retrieving, deleting, and clearing history records.

Refer to the backend implementation for the current endpoint paths and request formats.

---

## Project Structure

```text

Inquira/
│
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── crawler/
│   │   ├── indexer/
│   │   ├── models/
│   │   ├── ranking/
│   │   └── search/
│   │
│   ├── app.js
│   ├── server.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── API_DOCUMENTATION.md
│   └── DEVELOPMENT_LOG.md
│
├── screenshots/
│
└── README.md

```

---

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/inquira-search-engine.git

cd inquira-search-engine
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite.

---

## Design Decisions

- **Node.js and Express:** Provide a lightweight backend for handling crawling and search requests.
- **MongoDB:** Stores extracted webpage information and search history.
- **Axios:** Fetches webpage HTML during crawling.
- **Cheerio:** Parses HTML and extracts relevant webpage information.
- **React:** Provides a component-based frontend.
- **Inverted Index (Planned):** Will improve term-based document retrieval.
- **TF-IDF (Planned):** Will introduce relevance-based ranking.

---

## Current Limitations

- Search currently relies on the implemented MongoDB retrieval logic rather than a completed inverted-index pipeline.
- Advanced relevance-based ranking is not yet implemented.
- JavaScript-rendered websites may not be fully supported by the current crawler.
- Large-scale crawling and distributed processing require further development.
- Automated test coverage is still being expanded.

---

## Future Roadmap

- [ ] Implement text preprocessing and tokenization.
- [ ] Build an inverted index.
- [ ] Integrate index-based document retrieval.
- [ ] Implement TF-IDF ranking.
- [ ] Explore BM25 ranking.
- [ ] Add search result pagination.
- [ ] Improve duplicate detection and URL canonicalization.
- [ ] Add automated backend and frontend tests.
- [ ] Improve crawler error handling and rate limiting.
- [ ] Explore asynchronous and distributed crawling.

---

## Learning Objectives

Through Inquira, I aim to gain practical experience in:

- Full-stack application development.
- Web crawling and HTML parsing.
- Information retrieval concepts.
- Inverted indexing and search algorithms.
- Database design and optimization.
- REST API development.
- Software architecture and modular development.
- Testing, debugging, and documentation.

---

## Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Test your implementation.
5. Submit a pull request with a clear description.

---

**Built with curiosity and a passion for understanding how search engines work.**

*Inquira — Discover. Index. Search.*