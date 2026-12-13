import { useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search} from "lucide-react";


const Images = () => {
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
    <div>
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
    {/* Images container*/}

    </div>
  )
}

export default Images

