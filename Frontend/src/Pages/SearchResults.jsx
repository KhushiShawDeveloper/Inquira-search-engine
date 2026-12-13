import SearchSection from "../Components/SearchSection";
import SearchSectionTab from "../Components/SearchSectionTab";

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    const fetchResults = async () => {
      try {
        setLoading(true);
        setError("");

        console.log("Fetch function called");
        console.log("API URL:", import.meta.env.VITE_API_URL);
        console.log("Search query:", query);

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/search`,
          {
            params: { q: query },
            signal: controller.signal,
          },
        );
        console.log("API Response:", response.data);
        setResults(
          Array.isArray(response.data?.results) ? response.data.results : [],
        );
      } catch (err) {
        if (err.name !== "CanceledError") {
          setError(err.response?.data?.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchResults();

    return () => controller.abort();
  }, [query]);

  return (
    <div className='w-full min-h-screen bg-white'>
      <SearchSection />

      <SearchSectionTab />
      <div className='flex w-full gap-2 mt-2'>
        <main className='flex-1 min-w-0  p-8'>
          <p className='mt-2 mb-8 text-slate-500 text-3xl'>
            Results for: {query}
          </p>

          {loading && <p>Searching...</p>}

          {error && <p className='text-red-500'>{error}</p>}

          {!loading && !error && results.length === 0 && query && (
            <p>No results found.</p>
          )}

          {!loading && !error && results.length > 0 && (
            <div className='spmt-6 space-y-2'>
              {results.map((result, index) => (
                <article
                  key={result._id || result.url || index}
                  className='group max-w-screen py-4 px-2 border-b bg-white'
                >
                  {/* Website information */}
                  <div className='flex items-center gap-3 mb-2 '>
                    <div className='w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden shrink-0'>
                      {result.favicon ? (
                        <img
                          src={result.favicon}
                          alt=''
                          className='w-5 h-5 object-contain'
                        />
                      ) : (
                        <span className='text-sm text-slate-500'>
                          {result.url?.charAt(8)?.toUpperCase() || "W"}
                        </span>
                      )}
                    </div>

                    <div className='min-w-0'>
                      <p className='text-2xl text-slate-800 truncate'>
                        {result.domain || result.url}
                      </p>
                      <p className='text-1xl text-slate-500 truncate'>
                        {result.url}
                      </p>
                    </div>
                  </div>

                  {/* Search result title */}
                  <a
                    href={result.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-block text-3xl text-purple-800 hover:underline
               decoration-1 font-normal leading-snug mb-2'
                  >
                    {result.title || result.url}
                  </a>

                  {/* Description */}
                  <p className='text-xl text-slate-600 leading-relaxed line-clamp-2'>
                    {result.description ||
                      result.content?.slice(0, 180) ||
                      "No description available."}
                  </p>
                </article>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default SearchResults;
