const Setting = () => {
  return (
    <section className="space-y-5">
      <header className="rounded-2xl border border-slate-200 bg-linear-to-br from-slate-50 via-white to-teal-50 p-5 shadow-sm sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">Workspace Controls</p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Settings</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          Customize your account behavior, notifications, and security defaults for this admin workspace.
        </p>
      </header>

      <div className="grid gap-4 xl:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <h3 className="text-base font-semibold text-slate-900">Profile Preferences</h3>
          <p className="mt-1 text-sm text-slate-500">Update your personal details and display configuration.</p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-slate-700">Display Name</span>
              <input
                type="text"
                defaultValue="Ascha"
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-sm font-medium text-slate-700">Email Address</span>
              <input
                type="email"
                defaultValue="ascha@example.com"
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="mb-1 block text-sm font-medium text-slate-700">Time Zone</span>
              <select className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-100">
                <option>(GMT+05:30) Asia/Kolkata</option>
                <option>(GMT+00:00) UTC</option>
                <option>(GMT-05:00) America/New_York</option>
              </select>
            </label>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" className="inline-flex h-10 items-center justify-center rounded-lg bg-teal-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-700 cursor-pointer">
              Save Changes
            </button>
            <button type="button" className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer">
              Cancel
            </button>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">Security</h3>
          <p className="mt-1 text-sm text-slate-500">Protect your account with stronger authentication.</p>

          <div className="mt-4 space-y-3">
            <label className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
              <span className="text-sm font-medium text-slate-700">Two-factor authentication</span>
              <input type="checkbox" className="h-4 w-4 accent-teal-600" defaultChecked />
            </label>

            <label className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
              <span className="text-sm font-medium text-slate-700">Login email alerts</span>
              <input type="checkbox" className="h-4 w-4 accent-teal-600" defaultChecked />
            </label>

            <label className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
              <span className="text-sm font-medium text-slate-700">Auto sign out after inactivity</span>
              <input type="checkbox" className="h-4 w-4 accent-teal-600" />
            </label>
          </div>

          <button type="button" className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-100 cursor-pointer">
            Reset Security Settings
          </button>
        </article>
      </div>

      <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-base font-semibold text-slate-900">Notifications</h3>
        <p className="mt-1 text-sm text-slate-500">Choose what updates you want to receive.</p>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <label className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-3">
            <input type="checkbox" defaultChecked className="h-4 w-4 accent-teal-600" />
            <span className="text-sm text-slate-700">Weekly analytics summary</span>
          </label>

          <label className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-3">
            <input type="checkbox" defaultChecked className="h-4 w-4 accent-teal-600" />
            <span className="text-sm text-slate-700">User role change alerts</span>
          </label>

          <label className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-3">
            <input type="checkbox" className="h-4 w-4 accent-teal-600" />
            <span className="text-sm text-slate-700">Product release announcements</span>
          </label>

          <label className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-3">
            <input type="checkbox" defaultChecked className="h-4 w-4 accent-teal-600" />
            <span className="text-sm text-slate-700">Critical outage notifications</span>
          </label>
        </div>
      </article>
    </section>
  )
}

export default Setting
