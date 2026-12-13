
const Settings = () => {
  return (
    <main className="min-h-screen w-full bg-[#F8FAFC] text-slate-900
      px-4 py-8 sm:px-6 md:px-8 lg:px-10 xl:px-12">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
          Settings
        </h1>
        <p className="text-sm text-slate-500 mt-2">
          Customize your Inquira experience.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8">

        {/* Appearance */}
        <section>
          <h2 className="text-xs font-semibold tracking-widest
            text-slate-500 mb-4">
            APPEARANCE
          </h2>

          <div className="bg-white border border-slate-200
            rounded-xl p-5 sm:p-6 space-y-5 shadow-sm">

            <div className="flex flex-wrap items-center
              justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Theme</p>
                <p className="text-xs text-slate-500 mt-1">
                  Choose your preferred interface theme.
                </p>
              </div>

              <select className="bg-slate-50 border border-slate-200
                rounded-lg px-3 py-2 text-sm text-slate-700 outline-none
                focus:border-indigo-500">
                <option>Light</option>
                <option>Dark</option>
                <option>System default</option>
              </select>
            </div>

            <div className="border-t border-slate-100" />

            <div className="flex flex-wrap items-center
              justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Accent Color</p>
                <p className="text-xs text-slate-500 mt-1">
                  Customize your interface color.
                </p>
              </div>

              <div className="flex gap-3">
                <button aria-label="Indigo"
                  className="w-6 h-6 rounded-full bg-indigo-600
                  ring-2 ring-indigo-400 ring-offset-2" />
                <button aria-label="Violet"
                  className="w-6 h-6 rounded-full bg-violet-500" />
                <button aria-label="Cyan"
                  className="w-6 h-6 rounded-full bg-cyan-500" />
                <button aria-label="Emerald"
                  className="w-6 h-6 rounded-full bg-emerald-500" />
              </div>
            </div>
          </div>
        </section>

        {/* Search Preferences */}
        <section>
          <h2 className="text-xs font-semibold tracking-widest
            text-slate-500 mb-4">
            SEARCH PREFERENCES
          </h2>

          <div className="bg-white border border-slate-200
            rounded-xl p-5 sm:p-6 space-y-5 shadow-sm">

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Safe Search</p>
                <p className="text-xs text-slate-500 mt-1">
                  Filter explicit content from search results.
                </p>
              </div>

              <input type="checkbox" defaultChecked
                className="w-4 h-4 accent-indigo-600 cursor-pointer" />
            </div>

            <div className="border-t border-slate-100" />

            <div className="flex flex-wrap items-center
              justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Results per page</p>
                <p className="text-xs text-slate-500 mt-1">
                  Choose how many results appear per page.
                </p>
              </div>

              <select className="bg-slate-50 border border-slate-200
                rounded-lg px-3 py-2 text-sm text-slate-700 outline-none">
                <option>10</option>
                <option>20</option>
                <option>30</option>
                <option>50</option>
              </select>
            </div>
          </div>
        </section>

        {/* Privacy & History */}
        <section>
          <h2 className="text-xs font-semibold tracking-widest
            text-slate-500 mb-4">
            PRIVACY & HISTORY
          </h2>

          <div className="bg-white border border-slate-200
            rounded-xl p-5 sm:p-6 space-y-5 shadow-sm">

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Save Search History</p>
                <p className="text-xs text-slate-500 mt-1">
                  Keep a record of your previous searches.
                </p>
              </div>

              <input type="checkbox" defaultChecked
                className="w-4 h-4 accent-indigo-600 cursor-pointer" />
            </div>

            <div className="border-t border-slate-100" />

            <div className="flex flex-wrap items-center
              justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Clear Search History</p>
                <p className="text-xs text-slate-500 mt-1">
                  Delete all your previous search records.
                </p>
              </div>

              <button className="px-4 py-2 text-xs font-medium
                text-red-600 border border-red-200 rounded-lg
                hover:bg-red-50 transition">
                Clear history
              </button>
            </div>
          </div>
        </section>

        {/* About */}
        <section>
          <h2 className="text-xs font-semibold tracking-widest
            text-slate-500 mb-4">
            ABOUT INQUIRA
          </h2>

          <div className="bg-white border border-slate-200
            rounded-xl p-5 sm:p-6 flex flex-wrap
            items-center justify-between gap-4 shadow-sm">

            <div>
              <p className="text-sm font-medium">Inquira</p>
              <p className="text-xs text-slate-500 mt-1">
                Your personal mini search engine.
              </p>
            </div>

            <span className="text-xs text-slate-400">
              Version 1.0.0
            </span>
          </div>
        </section>

      </div>
    </main>
  );
};

export default Settings;
