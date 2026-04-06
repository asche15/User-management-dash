const OpenCanvas = ({
  handleCloseCanvas,
  isTopCanvasOpen,
  handleAddUserSubmit,
  formValues,
  handleInputChange
}) => {
  
  return (
    <>
      
        {isTopCanvasOpen ? (
          <button
            type="button"
            aria-label="Close offcanvas backdrop"
            className="fixed inset-0 z-40 bg-slate-900/30"
            onClick={handleCloseCanvas}
          />
        ) : null}

        <div
          id="hs-offcanvas-top"
          className={`fixed inset-x-0 top-0 z-50 transform  transition-transform duration-300 ${isTopCanvasOpen ? 'translate-y-0' : '-translate-y-full pointer-events-none'}`}
          role="dialog"
          tabIndex={-1}
          aria-hidden={!isTopCanvasOpen}
          aria-labelledby="hs-offcanvas-top-label"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 sm:px-5">
                <h3 id="hs-offcanvas-top-label" className="font-semibold text-slate-800">
                  Add New User
                </h3>
                <button
                  type="button"
                  onClick={handleCloseCanvas}
                  className="inline-flex size-8 items-center justify-center gap-x-2 rounded-full border border-slate-300 bg-white text-slate-600 hover:bg-slate-100"
                  aria-label="Close"
                >
                  <span className="sr-only">Close</span>
                  <svg className="size-4 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6 6 18"></path>
                    <path d="m6 6 12 12"></path>
                  </svg>
                </button>
              </div>
              <div className="p-4 sm:p-5">
                <form className="grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={handleAddUserSubmit}>
              <label className="flex flex-col gap-1.5 text-sm text-slate-700">
                Full name
                <input
                  name="name"
                  type="text"
                  autoComplete="off"
                  value={formValues.name}
                  onChange={handleInputChange}
                  className="h-10 rounded-lg border border-slate-300 px-3 text-slate-800 outline-none transition-colors focus:border-blue-500"
                  placeholder="Alex Rivers"
                  required
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm text-slate-700">
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="off"
                  value={formValues.email}
                  onChange={handleInputChange}
                  className="h-10 rounded-lg border border-slate-300 px-3 text-slate-800 outline-none transition-colors focus:border-blue-500"
                  placeholder="alex.rivers@example.com"
                  required
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm text-slate-700">
                Role
                <select
                  name="role"
                  value={formValues.role}
                  onChange={handleInputChange}
                  className="h-10 rounded-lg border border-slate-300 px-3 text-slate-800 outline-none transition-colors focus:border-blue-500"
                >
                  <option value="Admin">Admin</option>
                  <option value="Editor">Editor</option>
                  <option value="Viewer">Viewer</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-sm text-slate-700">
                Status
                <select
                  name="status"
                  value={formValues.status}
                  onChange={handleInputChange}
                  className="h-10 rounded-lg border border-slate-300 px-3 text-slate-800 outline-none transition-colors focus:border-blue-500"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Pending">Pending</option>
                </select>
              </label>

              <label className="md:col-span-2 flex flex-col gap-1.5 text-sm text-slate-700">
                Address
                <textarea
                  name="address"
                  rows="3"
                  value={formValues.address}
                  onChange={handleInputChange}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-slate-800 outline-none transition-colors focus:border-blue-500"
                  placeholder="123 Maple St, Springfield, IL"
                  required
                />
              </label>

                  <div className="md:col-span-2 flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handleCloseCanvas}
                      className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                    >
                      Save User
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
    </>
  )
}

export default OpenCanvas
