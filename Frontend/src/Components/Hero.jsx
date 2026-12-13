import { useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Sparkles } from "lucide-react";

const Hero = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState("");

  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <section className="w-full min-h-[75vh] flex flex-col items-center justify-center px-5">

      <div>
        <Sparkles size={110} strokeWidth={2} className="text-indigo-700" />
      </div>

      <div className="flex items-center gap-3 mb-4">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-linear-to-r from-indigo-600 via-purple-600 to-blue-500 bg-clip-text text-transparent">
          Inquira
        </h1>
      </div>

      <p className="text-slate-500 text-base md:text-lg text-center mb-10">
        Explore the web. Discover knowledge. Find your answers.
      </p>

      <form
        onSubmit={handleSearch}
        className="w-full max-w-2xl flex items-center gap-3 border border-slate-200 rounded-2xl px-5 py-3 shadow-sm focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-400 transition"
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

      <p className="text-xs text-slate-400 mt-5">
        Powered by Inquira Search Engine
      </p>

    </section>
  );
};

export default Hero;
