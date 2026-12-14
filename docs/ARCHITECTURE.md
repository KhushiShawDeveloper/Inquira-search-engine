# Inquira — System Architecture

## 1. Introduction

Inquira follows a client-server architecture designed around web crawling, content extraction, information retrieval, image retrieval, and search result ranking.

The application consists of three major components:

- **Frontend:** React-based user interface.
- **Backend:** Node.js and Express REST API.
- **Database:** MongoDB for storing crawled webpage information and search history.

## 2. High-Level System Architecture

```mermaid
flowchart TD
    U[User]
    FE[React Frontend]
    API[Express REST API]
    C[Crawler Module]
    S[Web Search Module]
    I[Image Search Module]
    H[Search History Module]
    DB[(MongoDB)]

    U --> FE
    FE --> API

    API --> C
    API --> S
    API --> I
    API --> H

    C --> DB
    S --> DB
    I --> DB
    H --> DB

    S --> API
    I --> API
    H --> API

    API --> FE
    FE --> U
```

## 3. Backend Architecture

The backend is developed using Node.js and Express.js.

### Main Components

**Crawler Module**

Responsible for:

- Validating starting URLs.
- Checking robots.txt permissions.
- Fetching webpage HTML using Axios.
- Parsing HTML using Cheerio.
- Extracting webpage content.
- Extracting image URLs and metadata.
- Saving extracted information in MongoDB.

**Search Module**

Responsible for:

- Receiving search queries.
- Processing query terms.
- Retrieving matching webpage records.
- Returning search results.

**Ranking Module**

Responsible for calculating webpage relevance and ordering matching results using TF-IDF.

**Image Search Module**

Responsible for:

- Receiving image search queries.
- Finding matching webpage records.
- Retrieving associated image information.
- Returning image results to the frontend.

**Search History Module**

Responsible for:

- Saving search queries.
- Retrieving previous searches.
- Deleting individual records.
- Clearing search history.

## 4. Frontend Architecture

The frontend is developed using React.js and Vite.

### Main Pages

| Component | Responsibility |
|---|---|
| Hero.jsx | Main search interface |
| SearchResults.jsx | Displays webpage search results |
| Images.jsx | Displays image search results |
| History.jsx | Displays previous search queries |
| Settings.jsx | Provides application settings |

### Frontend Communication

The frontend communicates with the backend using Axios.

The base API URL is configured through:

```env
VITE_API_URL=http://localhost:3000
```

## 5. Search Engine Pipeline

Inquira follows the following search pipeline:

```mermaid
flowchart TD
    A[Starting URL]
    B[Web Crawling]
    C[Content Extraction]
    D[Content Processing]
    E[Database Storage]
    F[Query Processing]
    G[Information Retrieval]
    H[Relevance Ranking]
    I[Search Results]

    A --> B --> C --> D --> E
    E --> F --> G --> H --> I
```

### Stage 1: Web Crawling

The crawler fetches webpages from a specified starting URL.

### Stage 2: Content Extraction

Cheerio extracts relevant information from the webpage HTML, including text and image metadata.

### Stage 3: Content Processing

Extracted webpage content is cleaned and prepared for retrieval and ranking.

### Stage 4: Database Storage

The extracted webpage information is stored in MongoDB.

### Stage 5: Query Processing

The user submits a search query through the frontend.

### Stage 6: Information Retrieval

The backend searches the stored webpage records for matching content.

### Stage 7: Ranking

Matching webpages are ordered according to their relevance.

### Stage 8: Result Display

The frontend displays the retrieved webpage results.

## 6. Image Search Architecture

Image Search uses the images extracted during the crawling process.

```mermaid
flowchart TD
    A[Webpage URL]
    B[Axios Fetch HTML]
    C[Cheerio HTML Parsing]
    D[Extract Image Elements]
    E[Collect Image Metadata]
    F[Store in MongoDB]

    A --> B --> C --> D --> E --> F

    G[User Image Query]
    H[Image Search API]
    I[Find Matching Pages]
    J[Retrieve Associated Images]
    K[Return Image Results]
    L[React Image Grid]

    G --> H --> I --> J --> K --> L
```

### Image Extraction

The crawler extracts image information from webpage HTML.

Typical extracted information includes:

- Image source URL.
- Alternative text.
- Image title.

### Image Storage

Image information is stored with its corresponding webpage record in the Pages collection.

### Image Retrieval

When a user submits an image query:

1. The backend receives the query.
2. Matching webpages are retrieved.
3. Associated images are collected.
4. Image information is returned to the frontend.
5. React displays the images in a responsive grid.

## 7. Database Architecture

Inquira uses MongoDB with Mongoose for database operations.

### Pages Collection

Stores crawled webpage information.

Typical fields:

- URL
- Title
- Description
- Content
- Images

Conceptual image structure:

```javascript
images: [
  {
    src: String,
    alt: String,
    title: String
  }
]
```

### SearchHistory Collection

Stores previous search queries.

Typical fields:

- Query
- Created timestamp

### InvertedIndex Collection

A separate inverted-index collection is part of the planned indexing architecture.

It will store terms and their corresponding document references.

## 8. API Communication

The frontend communicates with the Express backend through REST APIs.

| Functionality | Endpoint |
|---|---|
| Start crawling | POST `/api/crawler/start` |
| Web search | GET `/api/search?q=query` |
| Image search | GET `/api/images?q=query` |

Search history endpoints are documented separately according to their implemented backend routes.

## 9. Design Considerations

- Modular backend organization.
- Separation of frontend and backend responsibilities.
- MongoDB-based persistent storage.
- Reuse of crawled webpage data for web and image search.
- REST-based communication.
- Extensibility for future indexing and ranking improvements.

## 10. Future Architectural Improvements

- Dedicated inverted-index retrieval.
- More advanced ranking algorithms.
- Improved image extraction and ranking.
- Search result pagination.
- Efficient database indexing.
- Improved crawler scalability and asynchronous processing.