# Inquira — Development Log

This document tracks the development progress, implementation decisions, technical improvements, and future plans for Inquira.

## 1. Project Development Overview

Inquira is being developed as a full-stack web search engine to understand the internal working of search systems.

The development process focuses on building individual modules and integrating them into a functional application.

## 2. Implemented Features

### Backend Development

- Set up Node.js and Express.js backend.
- Connected MongoDB using Mongoose.
- Implemented webpage crawling using Axios.
- Integrated Cheerio for HTML parsing.
- Added robots.txt permission checking.
- Implemented webpage content extraction.
- Created database models for storing webpage information.
- Implemented web search API.
- Integrated TF-IDF-based relevance scoring.
- Implemented image extraction and image search API.
- Implemented search history functionality.

### Frontend Development

- Set up React application using Vite.
- Integrated Tailwind CSS.
- Created the main search interface.
- Implemented webpage search results.
- Added search query handling using URL search parameters.
- Implemented All, Web, and News search tabs.
- Created the image search page.
- Integrated backend image search API.
- Implemented search history interface.
- Added responsive layouts.

## 3. Image Search Implementation

Image Search was introduced to extend Inquira beyond traditional webpage search.

### Implementation Steps

1. Modified the webpage extraction process to collect image information.
2. Extracted image source URLs and metadata using Cheerio.
3. Stored image information in the corresponding webpage records.
4. Implemented the `/api/images` endpoint.
5. Retrieved images from webpages matching the search query.
6. Connected the image API to the React frontend.
7. Created an image results interface.

### Current Behavior

Image search uses the content of previously crawled webpages.

It does not independently crawl the entire internet or rely on a dedicated external image search provider.

Existing webpages may need to be crawled again after introducing image extraction.

## 4. Technical Decisions

| Decision | Reason |
|---|---|
| React.js | Component-based frontend development |
| Node.js | JavaScript-based backend development |
| Express.js | REST API development |
| MongoDB | Flexible document storage |
| Mongoose | Database schema and model management |
| Axios | HTTP requests and webpage fetching |
| Cheerio | HTML parsing and extraction |
| Tailwind CSS | Responsive UI development |

## 5. Challenges and Learning

The development process has involved working through several practical challenges:

### Backend Integration

Configuring frontend and backend communication and resolving API request issues.

### CORS Configuration

Ensuring that the React frontend can communicate with the Express backend.

### Environment Variables

Configuring the backend URL using Vite environment variables.

### Search Query Handling

Maintaining search queries through URL parameters and ensuring that results correspond to the submitted query.

### Image Extraction

Understanding how image elements are represented in HTML and extracting their source URLs and metadata.

### Image Retrieval

Connecting stored image information with matching webpage records and returning the results through a dedicated API.

### Frontend Rendering

Handling API response structures, loading states, and empty search results.

## 6. Current Limitations

- Image search depends on previously crawled webpages.
- Existing database records may need to be updated through recrawling.
- Images loaded dynamically through JavaScript may not be extracted.
- Image ranking and relevance can be improved.
- Large-scale crawling requires further optimization.
- Automated testing is still being expanded.

## 7. Development Roadmap

### Search Engine Improvements

- [ ] Implement a complete inverted-index pipeline.
- [ ] Improve text preprocessing and tokenization.
- [ ] Optimize TF-IDF ranking.
- [ ] Explore BM25 ranking.
- [ ] Add search result pagination.

### Image Search Improvements

- [ ] Improve image extraction.
- [ ] Add image relevance scoring.
- [ ] Improve duplicate image detection.
- [ ] Support additional image extraction techniques.
- [ ] Improve image loading and error handling.

### Backend Improvements

- [ ] Improve crawler error handling.
- [ ] Implement efficient database indexing.
- [ ] Add request validation and rate limiting.
- [ ] Improve asynchronous crawling.
- [ ] Expand backend testing.

### Frontend Improvements

- [ ] Improve search result presentation.
- [ ] Enhance image search experience.
- [ ] Improve responsive layouts.
- [ ] Add better loading and error states.
- [ ] Improve accessibility.
