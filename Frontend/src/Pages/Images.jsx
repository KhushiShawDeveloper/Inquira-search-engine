
import axios from "axios";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Search } from "lucide-react";

const Images = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Synchronize query with URL
  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  // Fetch images whenever query changes
  useEffect(() => {
  const controller = new AbortController();

  const fetchImages = async () => {
     console.log("Fetch Images function called");
  console.log("Current query:", query);

    if (!query.trim()) {
      console.log("Query is empty");
      setImages([]);
      setError("");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");
      console.log("API URL:", import.meta.env.VITE_API_URL);
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/images`,
        {
          params: { q: query.trim() },
          signal: controller.signal,
        }
      );

      console.log("Images API Response:", response.data);

      setImages(
        Array.isArray(response.data?.images)
          ? response.data.images
          : []
      );
    } catch (error) {
      console.error("Images API Error:", error);
      if (axios.isCancel(error)) return;

      console.error("Images API Error:", error);
      setError("Unable to load images. Please try again.");
      setImages([]);
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  fetchImages();

  return () => {
    controller.abort();
  };
}, [query]);

  // Handle image search
  const handleSearch = (e) => {
    e.preventDefault();

    const trimmedQuery = query.trim();

    if (!trimmedQuery) return;

    navigate(`/search/images?q=${encodeURIComponent(trimmedQuery)}`);
  };

  return (
    <div>
      {/* Search bar */}
      <div className="flex justify-center items-center bg-white">
        <form
          onSubmit={handleSearch}
          className="w-full max-w-6xl flex items-center gap-3 border border-slate-200 rounded-2xl px-5 py-3 shadow-sm focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-400 transition"
        >
          <Search className="text-slate-400 shrink-0" size={22} />

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask anything or search the web..."
            className="flex-1 min-w-0 outline-none bg-transparent text-slate-800 placeholder:text-slate-400"
          />

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl transition-colors"
          >
            Search
          </button>
        </form>
      </div>

      {/* Images container */}
      <div className="w-full mx-auto px-5 py-8 bg-white">

        {/* Section heading */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-slate-800">
              Image Results
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Explore images related to your search.
            </p>
          </div>

          <span className="text-sm text-slate-400">
            {images.length} Images
          </span>
        </div>

        {/* Loading state */}
        {loading && (
          <p className="text-center text-slate-500 py-10">
            Loading images...
          </p>
        )}

        {/* Error state */}
        {!loading && error && (
          <p className="text-center text-red-500 py-10">
            {error}
          </p>
        )}

        {/* Empty state */}
        {!loading && !error && images.length === 0 && (
          <p className="text-center text-slate-500 py-10">
            No images found for "{query}".
          </p>
        )}

        {/* Image grid */}
        {!loading && !error && images.length > 0 && (
          <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-4 space-y-4">
            {images.map((image, index) => (
              <ImageCard
                key={`${image.src}-${index}`}
                image={image}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Individual image card
const ImageCard = ({ image }) => {
  const [imageError, setImageError] = useState(false);

  if (imageError) return null;

  return (
    <div className="break-inside-avoid group cursor-pointer">
      <a
        href={image.pageUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="overflow-hidden rounded-xl bg-slate-100">
          <img
            src={image.src}
            alt={image.alt || image.title || "Search result"}
            loading="lazy"
            onError={() => setImageError(true)}
            className="w-full h-auto object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <div className="mt-2 px-1">
          <p className="text-sm font-medium text-slate-700 truncate group-hover:text-indigo-600 transition-colors">
            {image.alt || image.title || "Untitled image"}
          </p>

          <p className="text-xs text-slate-400 mt-1 truncate">
            {image.pageTitle}
          </p>
        </div>
      </a>
    </div>
  );
};

export default Images;
