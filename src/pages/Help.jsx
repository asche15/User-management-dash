const Help = () => {
  return (
    <section className="space-y-5">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-linear-to-br from-cyan-50 via-white to-blue-50 p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700">Support Center</p>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">How can we help today?</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Find quick answers, explore guides, and contact the right team without leaving your dashboard.
            </p>
          </div>

          <button
            type="button"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-cyan-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cyan-700 cursor-pointer"
          >
            Contact Support
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <label className="flex h-11 items-center gap-3 rounded-lg border border-slate-300 bg-white px-4 text-slate-500 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-100">
          <i className="bi bi-search text-sm"></i>
          <input
            type="text"
            placeholder="Search guides, articles, or common issues..."
            className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
            <i className="bi bi-journal-text"></i>
          </div>
          <h3 className="text-base font-semibold text-slate-900">Documentation</h3>
          <p className="mt-1 text-sm text-slate-600">Read setup instructions, feature references, and troubleshooting tutorials.</p>
          <button type="button" className="mt-4 text-sm font-semibold text-blue-700 hover:text-blue-800 cursor-pointer">Browse Docs</button>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
            <i className="bi bi-chat-dots"></i>
          </div>
          <h3 className="text-base font-semibold text-slate-900">Live Chat</h3>
          <p className="mt-1 text-sm text-slate-600">Need urgent help? Talk to support and get real-time assistance from our team.</p>
          <button type="button" className="mt-4 text-sm font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer">Start Chat</button>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md md:col-span-2 xl:col-span-1">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
            <i className="bi bi-play-circle"></i>
          </div>
          <h3 className="text-base font-semibold text-slate-900">Video Walkthroughs</h3>
          <p className="mt-1 text-sm text-slate-600">Watch short videos to understand reports, user roles, and permissions flow.</p>
          <button type="button" className="mt-4 text-sm font-semibold text-amber-700 hover:text-amber-800 cursor-pointer">Watch Videos</button>
        </article>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-slate-900">Frequently Asked Questions</h3>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">Top Issues</span>
        </div>

        <div className="space-y-3">
          <details className="group rounded-xl border border-slate-200 bg-slate-50/60 p-4" open>
            <summary className="cursor-pointer list-none text-sm font-semibold text-slate-800">
              Why can’t I see all users in the table?
            </summary>
            <p className="mt-2 text-sm text-slate-600">
              Confirm your filters are cleared and ensure your local API server is running on port 3000.
            </p>
          </details>

          <details className="group rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            <summary className="cursor-pointer list-none text-sm font-semibold text-slate-800">
              How do I change a user role safely?
            </summary>
            <p className="mt-2 text-sm text-slate-600">
              Open the action menu, choose edit, then save changes. Prefer assigning Editor before Admin for trial workflows.
            </p>
          </details>

          <details className="group rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            <summary className="cursor-pointer list-none text-sm font-semibold text-slate-800">
              Where are app-level settings managed?
            </summary>
            <p className="mt-2 text-sm text-slate-600">
              Visit the Settings page to configure notifications, session behavior, and account preferences.
            </p>
          </details>
        </div>
      </div>
    </section>
  )
}

export default Help
