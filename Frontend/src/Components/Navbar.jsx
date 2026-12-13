import { History, Settings, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
   <nav className="w-full h-24 px-4 md:px-12 lg:px-10 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <span className="text-5xl font-bold text-indigo-700">
          <Sparkles/>
        </span>

        <h1 className="text-3xl font-semibold text-slate-950" onClick={()=>('/inquira')}>
          Inquira
        </h1>
      </div>

      {/* Navigation Actions */}
      <div className="flex items-center gap-5 md:gap-8">

        {/* History */}
        <button onClick={()=>navigate('/history')} className="flex items-center gap-2 text-slate-900 hover:text-indigo-700 transition-colors">
          <History size={23} strokeWidth={1.8} />
          <span className="hidden sm:inline text-base">History</span>
        </button>

        {/* Settings */}
        <button onClick={()=>navigate('/settings')} className="flex items-center gap-2 text-slate-900 hover:text-indigo-700 transition-colors">
          <Settings size={23} strokeWidth={1.8} />
          <span className="hidden sm:inline text-base">Settings</span>
        </button>

        {/* Profile */}
        <button className="w-9 h-9 rounded-full bg-slate-950 text-white flex items-center justify-center text-sm font-medium hover:bg-indigo-700 transition-colors">
          S
        </button>

      </div>
    </nav>
  )
}

export default Navbar
