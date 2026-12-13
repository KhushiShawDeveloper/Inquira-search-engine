
const ResultCard = ({ result }) => {
  return (
    <div className="w-full flex flex-col-reverse sm:flex-row
      justify-between gap-4 p-4 sm:p-5
      rounded-2xl border border-violet-100
      bg-white/60 hover:bg-white
      hover:shadow-md hover:shadow-violet-100/50
      transition-all duration-200">

      {/* Left: Result details */}
      <div className="flex-1 min-w-0">

        {/* Website URL */}
        <div className="flex items-center gap-2 mb-2">

          <img
            src={result.favicon}
            alt=""
            className="w-5 h-5 object-contain rounded-full"
          />

          <p className="text-xs sm:text-sm text-slate-500 truncate">
            {result.url}
          </p>

        </div>

        {/* Title */}
        <h2 className="text-lg font-semibold
          text-indigo-800 hover:text-violet-600
          cursor-pointer mb-2 leading-snug">
          {result.title}
        </h2>

        {/* Description */}
        <p className="text-sm text-slate-700 leading-relaxed
          line-clamp-2">
          {result.description}
        </p>

      </div>
    </div>
  );
};

export default ResultCard;
