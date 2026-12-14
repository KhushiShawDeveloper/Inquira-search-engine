
import { useState } from "react";
import {
  useNavigate,
  useLocation,
  useSearchParams
} from "react-router-dom";

const SearchSectionTab = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const query = searchParams.get("q") || "";

  const getActiveTab = () => {
    if (location.pathname === "/search/images") return "Images";
    return "All";
  };

  const [activeTab, setActiveTab] = useState(getActiveTab);

  const handleTabClick = (tab) => {
    setActiveTab(tab);

    if (tab === "All") {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    } else if (tab === "Images") {
      navigate(`/search/images?q=${encodeURIComponent(query)}`);
    }
  };

  const Tabs = ["All", "Images"];

  return (
    <div className="w-full flex justify-center items-center">
      <div className="w-full max-w-4xl flex items-center justify-center gap-3 mt-6 ml-3">
        {Tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabClick(tab)}
            className={`px-5 py-2 rounded-full text-sm font-medium
              transition-all duration-200
              ${
                activeTab === tab
                  ? "bg-violet-600 text-white shadow-md shadow-violet-200"
                  : "bg-white/60 text-slate-800 hover:bg-violet-100"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchSectionTab;
