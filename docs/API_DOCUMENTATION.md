# Inquira API Documentation

This document provides details about the REST APIs implemented in the Inquira backend, including their HTTP methods, endpoints, request parameters, and response formats.

## Base URL

```text
http://localhost:3000
```

## 1. Crawler API

### Start Crawling

Starts crawling from a specified URL and stores extracted webpage information in MongoDB.

| Property | Value |
|---|---|
| Method | POST |
| Endpoint | `/api/crawler/start` |
| Content-Type | application/json |

**Request Body**

```json
{
  "url": "https://example.com",
  "maxPages": 20
}
```

**Parameters**

| Parameter | Type | Description |
|---|---|---|
| url | String | Starting webpage URL |
| maxPages | Number | Maximum number of pages to crawl (1–100). Default: 20 |

**Success Response**

```json
{
  "message": "Crawling completed",
  "pagesSaved": 1
}
```

**Validation**

- URL is required.
- Only HTTP and HTTPS URLs are supported.
- `maxPages` must be an integer between 1 and 100.

---

## 2. Indexing API

### Build Inverted Index

Creates an inverted index using the webpage data stored in MongoDB.

| Property | Value |
|---|---|
| Method | POST |
| Endpoint | `/api/index/build` |

**Example Request**

```http
POST /api/index/build
```

**Success Response**

```json
{
  "message": "Inverted index created successfully"
}
```

**Responsibilities**

- Process stored webpage content.
- Extract and organize searchable terms.
- Associate terms with their corresponding webpages.
- Build the inverted index for information retrieval.

**Note:** The indexing operation is triggered manually through this endpoint after crawling.

---

## 3. Web Search API

### Search Webpages

Retrieves webpages matching the supplied search query and returns ranked results.

| Property | Value |
|---|---|
| Method | GET |
| Endpoint | `/api/search` |
| Query Parameter | `q` |

**Example Request**

```http
GET /api/search?q=javascript
```

**Example Response**

```json
{
  "query": "javascript",
  "totalResults": 2,
  "results": [
    {
      "title": "JavaScript Guide",
      "url": "https://example.com/javascript",
      "description": "Introduction to JavaScript",
      "score": 0.039895
    }
  ]
}
```

**Response Fields**

| Field | Description |
|---|---|
| query | Submitted search query |
| totalResults | Number of matching webpages |
| results | Array of matching webpage records |
| title | Webpage title |
| url | Webpage URL |
| description | Webpage description |
| score | Relevance score |

**Validation**

- Search query is required.
- Empty or whitespace-only queries return HTTP 400.

---

## 4. Ranking

### TF-IDF-Based Ranking

Ranking is integrated into the Web Search API through the `searchPages()` function.

It determines the relevance of matching webpages and returns results in ranked order.

**Ranking Process**

1. Receive the user's search query.
2. Retrieve matching webpages.
3. Calculate relevance scores using the implemented ranking logic.
4. Sort results according to their relevance.
5. Return ranked webpages through `/api/search`.

**Ranking Output**

Each search result contains a `score` field representing its calculated relevance.

Example:

```json
{
  "title": "JavaScript Guide",
  "url": "https://example.com/javascript",
  "score": 0.039895
}
```

**Important:** Ranking does not have a separate REST endpoint. It is handled internally by the search module.

---

## 5. Image Search API

### Search Images

Retrieves images associated with webpages matching the supplied search query.

| Property | Value |
|---|---|
| Method | GET |
| Endpoint | `/api/images` |
| Query Parameter | `q` |

**Example Request**

```http
GET /api/images?q=fruit
```

**Functionality**

1. Receive the image search query.
2. Retrieve matching webpages using `searchPages()`.
3. Extract images from the matching webpage records.
4. Collect image metadata and source webpage information.
5. Return the image results to the frontend.

**Example Response**

```json
{
  "query": "fruit",
  "totalImages": 2,
  "images": [
    {
      "src": "https://example.com/fruit.jpg",
      "alt": "Fresh fruits",
      "title": "Fruit collection",
      "pageTitle": "Fruit Information",
      "pageUrl": "https://example.com/fruit"
    }
  ]
}
```

**Response Fields**

| Field | Description |
|---|---|
| query | Submitted image search query |
| totalImages | Number of retrieved images |
| images | Array of image results |
| src | Image source URL |
| alt | Alternative text |
| title | Image title |
| pageTitle | Title of the source webpage |
| pageUrl | URL of the source webpage |

**Validation**

- Search query is required.
- Empty or whitespace-only queries return HTTP 400.

---

## 6. Search History API

Search history allows users to save, retrieve, delete, and clear previous search queries.

### 6.1 Get All Search History

Retrieves all stored search history records, sorted by search time in descending order.

| Property | Value |
|---|---|
| Method | GET |
| Endpoint | `/api/history` |

**Example Request**

```http
GET /api/history
```

**Example Response**

```json
{
  "totalHistory": 2,
  "history": [
    {
      "_id": "history_id_1",
      "query": "javascript"
    },
    {
      "_id": "history_id_2",
      "query": "fruit"
    }
  ]
}
```

### 6.2 Delete Individual Search History

Deletes a specific search history record using its MongoDB document ID.

| Property | Value |
|---|---|
| Method | DELETE |
| Endpoint | `/api/history/:id` |
| Parameter | MongoDB document ID |

**Example Request**

```http
DELETE /api/history/history_id_1
```

**Success Response**

```json
{
  "message": "Search history deleted successfully",
  "deletedHistory": {
    "_id": "history_id_1",
    "query": "javascript"
  }
}
```

**Error Response**

```json
{
  "message": "Search history not found"
}
```

### 6.3 Clear All Search History

Deletes all stored search history records.

| Property | Value |
|---|---|
| Method | DELETE |
| Endpoint | `/api/history` |

**Example Request**

```http
DELETE /api/history
```

**Success Response**

```json
{
  "message": "All search history cleared successfully",
  "deletedCount": 2
}
```

---

## 7. API Summary

| Method | Endpoint | Functionality |
|---|---|---|
| POST | `/api/crawler/start` | Start webpage crawling |
| POST | `/api/index/build` | Build inverted index |
| GET | `/api/search?q=query` | Search webpages and return ranked results |
| GET | `/api/images?q=query` | Retrieve images from matching webpages |
| GET | `/api/history` | Retrieve all search history |
| DELETE | `/api/history/:id` | Delete individual history record |
| DELETE | `/api/history` | Clear all search history |

## 8. Environment Configuration

### Backend `.env`

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

### Frontend `.env`

```env
VITE_API_URL=http://localhost:3000
```

## 9. Error Handling

The backend uses standard HTTP status codes.

| Status Code | Meaning |
|---|---|
| 200 | Request completed successfully |
| 400 | Invalid request or missing search query |
| 404 | Requested search history record not found |
| 500 | Internal server error |

