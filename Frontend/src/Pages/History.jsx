import { useEffect, useState } from "react";
import axios from "axios";
import { Search, Trash2, Clock } from "lucide-react";

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/history/${id}`);

      setHistory((prevHistory) =>
        prevHistory.filter((item) => item._id !== id),
      );
    } catch (error) {
      console.error("Error deleting history:", error);
    }
  };
  const handleClearAll = async () => {
    try {
      await axios.delete(`${API_URL}/api/history`);

      setHistory([]);
    } catch (error) {
      console.error("Error clearing history:", error);
    }
  };

  const API_URL = import.meta.env.VITE_API_URL;

  // Fetch search history
  const fetchHistory = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/history`);

      setHistory(response.data.history || []);
      setError("");
    } catch (error) {
      setError("Unable to load search history.", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className='min-h-screen bg-slate-50 px-5 py-10'>
      <div className='max-w-4xl mx-auto'>
        <div className='mb-8'>
          <h1 className='text-4xl font-bold text-slate-800 flex justify-center '>Search History</h1>
          {history.length > 0 && (
            <button
              onClick={handleClearAll}
              className='flex items-center gap-2 text-sm text-red-500 hover:text-red-600 font-medium'
            >
              <Trash2 size={16} />
              Clear All
            </button>
          )}
          <p className='text-slate-500 mt-2 flex justify-center'>Revisit your previous searches.</p>
        </div>

        {loading && <p className='text-slate-500'>Loading history...</p>}

        {error && <p className='text-red-500'>{error}</p>}

        {!loading && !error && history.length === 0 && (
          <div className='bg-white rounded-2xl p-10 text-center border border-slate-200'>
            <Clock size={40} className='mx-auto text-slate-400 mb-4' />
            <h2 className='text-lg font-semibold text-slate-700'>
              No search history yet
            </h2>
            <p className='text-slate-500 mt-2'>
              Your searches will appear here.
            </p>
          </div>
        )}

        <div className='space-y-3'>
          {history.map((item) => (
            <div
              key={item._id}
              className='bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between'
            >
              <div className='flex items-center gap-3 min-w-0'>
                <Search size={20} className='text-indigo-500 shrink-0' />

                <div className='min-w-0'>
                  <p className='font-medium text-slate-800 truncate'>
                    {item.query}
                  </p>
                  <p className='text-xs text-slate-400 mt-1'>
                    {new Date(item.searchedAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleDelete(item._id)}
                className='text-slate-400 hover:text-red-500 transition-colors'
                title='Delete search'
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default History;
