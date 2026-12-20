import express from "express";
import crawler from "./crawler/crawler.js";
import buildIndex from "./indexer/InvertedIndex.js";
import searchPages from "./search/Search.js";
import cors from "cors";
import SearchHistory from "./models/History.js";

const app = express();
app.use(express.json());

const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.get("/", (req, res) => {
  res.send("Inquira Crawler is Running");
});

app.post("/api/crawler/start", async (req, res) => {
  try {
    const { url, maxPages = 20 } = req.body;

    if (!url || !Number.isInteger(maxPages) || maxPages < 1 || maxPages > 100) {
      return res.status(400).json({
        message: "Provide a URL and maxPages between 1 and 100",
      });
    }

    const parsedURL = new URL(url);

    if (!["http:", "https:"].includes(parsedURL.protocol)) {
      return res.status(400).json({
        message: "Only HTTP and HTTPS URLs are supported",
      });
    }

    // Start crawling
    const count = await crawler(url, maxPages);

    res.json({
      message: "Crawling completed",
      pagesSaved: count,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/api/index/build", async (req, res) => {
  try {
    await buildIndex();

    res.json({
      message: "Inverted index created successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.get("/api/search", async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || !q.trim()) {
      return res.status(400).json({
        message: "Please provide a search query",
      });
    }

    const results = await searchPages(q);

    const history = await SearchHistory.create({
      query: q.trim(),
    });

    res.json({
      query: q,
      totalResults: results.length,
      results: results.map(({ images, ...page }) => page),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
// Get all search history
app.get("/api/history", async (req, res) => {
  try {
    const history = await SearchHistory.find().sort({ searchedAt: -1 });

    res.status(200).json({
      totalHistory: history.length,
      history,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
// Delete one search history
app.delete("/api/history/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedHistory = await SearchHistory.findByIdAndDelete(id);

    if (!deletedHistory) {
      return res.status(404).json({
        message: "Search history not found",
      });
    }

    res.status(200).json({
      message: "Search history deleted successfully",
      deletedHistory,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Clear all search history
app.delete("/api/history", async (req, res) => {
  try {
    const result = await SearchHistory.deleteMany({});

    res.status(200).json({
      message: "All search history cleared successfully",
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
app.get("/api/images", async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || !q.trim()) {
      return res.status(400).json({
        message: "Please provide a search query",
      });
    }

    // Find webpages matching the query
    const results = await searchPages(q.trim());

    // Extract images from matching webpages
    const images = results.flatMap((page) =>
      (page.images || []).map((image) => ({
        src: image.src,
        alt: image.alt,
        title: image.title,
        pageTitle: page.title,
        pageUrl: page.url,
      })),
    );

    res.status(200).json({
      query: q,
      totalImages: images.length,
      images,
    });
    console.log("Matching pages:", results.length);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default app;
