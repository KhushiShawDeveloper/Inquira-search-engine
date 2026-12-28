# Inquira — A Lightweight Web Search Engine

**Discover. Index. Search.**

Inquira is a lightweight web search engine built to explore the fundamental concepts behind modern search systems. It crawls websites, extracts webpage content and images, and stores the collected information for searching.

Built using React, Node.js, Express.js, and MongoDB, Inquira provides practical insights into web crawling, information retrieval, search ranking, and image retrieval.

## 🌐 Live Demo

Explore Inquira here:

**[Visit Live Website](https://inquira-frontend-drab.vercel.app)**

**[GitHub Repository](https://github.com/KhushiShawDeveloper/Inquira-search-engine)**

## 📸 Screenshots

### Home Page
![Inquira Home Page](screenshots/homepage.png)

### Web Search
![Inquira Web Search](screenshots/web-search.png)

### Image Search
![Inquira Image Search](screenshots/image-search.png)

### Search History
![Inquira Search History](screenshots/search-history.png)

## Features

- **Web Crawling:** Fetch webpages using Axios.
- **HTML Parsing:** Extract webpage content using Cheerio.
- **Robots.txt Support:** Respect website crawling permissions using robots-parser.
- **Web Search:** Search through crawled and stored webpages.
- **Image Search:** Discover images extracted from crawled webpages based on search queries.
- **Search Ranking:** Rank matching webpages based on relevance using TF-IDF.
- **Search History:** Save and manage previous search queries.
- **Responsive Interface:** Search through a React-based user interface.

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
| Version Control | Git, GitHub |

## How Inquira Works

Inquira follows a client-server architecture.

1. The crawler fetches webpages from a given starting URL.
2. Cheerio extracts webpage content and image information.
3. Extracted data is stored in MongoDB.
4. Users submit web or image search queries through the React frontend.
5. The backend retrieves matching webpage records and their associated images.
6. Relevant results are returned and displayed in the frontend.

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
│   └── package.json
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
│   └── package.json
│
├── docs/
│   ├── API_DOCUMENTATION.md
│   ├── ARCHITECTURE.md
│   └── DEVELOPMENT.md
│
├── screenshots/
└── README.md
```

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

Create a `.env` file using `.env.example` as a reference.

Configure:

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

## Documentation

Detailed project documentation is available in the `docs/` directory.

| Document | Description |
|---|---|
| [API Documentation](docs/API_DOCUMENTATION.md) | API endpoints, methods, and response formats |
| [Architecture](docs/ARCHITECTURE.md) | System architecture, database design, and workflows |
| [Development](docs/DEVELOPMENT.md) | Development progress, implementation details, and roadmap |

## Current Limitations

- Image search depends on images extracted from crawled webpages.
- Existing webpages may need to be crawled again to extract image information.
- JavaScript-rendered websites may not be fully supported.
- Large-scale crawling and distributed processing require further development.
- Search retrieval and ranking can be further optimized.

## Future Scope

- Improve inverted-index-based retrieval.
- Enhance search ranking algorithms.
- Implement BM25 ranking.
- Improve image relevance and filtering.
- Add search result pagination.
- Improve crawler performance and error handling.
- Expand automated testing.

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