import { Link, NavLink } from "react-router"
const SideBar = ({ isSidebarOpen, onCloseSidebar }) => {
    const getNavClass = ({ isActive }) =>
        `group flex w-full min-w-0 items-center gap-x-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition focus:outline-hidden ${isActive
            ? 'bg-linear-to-r from-blue-600 to-slate-900 text-white shadow-lg shadow-blue-950/20 [&>svg]:text-white [&>i]:text-white'
            : 'text-slate-300 hover:bg-white/8 hover:text-white [&>svg]:text-slate-400 [&>i]:text-slate-400'
        }`;

    return (
        <>
            {isSidebarOpen && (
                <button
                    type="button"
                    aria-label="Close sidebar backdrop"
                    className="fixed inset-0 z-40 bg-slate-950/55 sm:hidden"
                    onClick={onCloseSidebar}
                />
            )}

            <aside className="w-full sm:w-64 sm:shrink-0">
                <div
                    id="sidebar-panel"
                    className={`fixed inset-y-0 inset-s-0 z-50 h-full w-56 transform border-e border-slate-800/80 bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 shadow-2xl transition-all duration-300 sm:end-auto sm:w-64 sm:translate-x-0 sm:shadow-none ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full sm:translate-x-0'}`}
                    role="dialog"
                    tabIndex="-1"
                    aria-label="Sidebar"
                >
                    <div className="relative flex h-full max-h-full flex-col">
                        <header className="flex items-center justify-between gap-x-2 border-b border-white/10 p-4 sm:p-5">
                            <Link className="flex items-center gap-3 font-bold text-lg tracking-tight text-white focus:outline-hidden focus:opacity-80" to="/" aria-label="Brand">
                                <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-linear-to-br from-blue-500 to-emerald-500 text-white shadow-lg shadow-blue-950/30">
                                    <i className="bi bi-mortarboard-fill"></i>
                                </span>
                                <span>
                                    <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Emanage</span>
                                    <span className="block text-base text-white">Admin Suite</span>
                                </span>
                            </Link>

                            <div className="sm:hidden -me-2">
                                <button type="button" className="flex size-8 items-center justify-center rounded-full border border-white/15 text-sm text-slate-200 transition hover:bg-white/10" onClick={onCloseSidebar}>
                                    <svg className="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                                    <span className="sr-only">Close</span>
                                </button>
                            </div>
                        </header>

                        <nav className="h-full overflow-y-auto pt-4 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-700">
                            <div className="w-full px-3 pb-4">
                                <div className="mb-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Workspace</p>
                                    <p className="mt-2 font-medium text-white">Team performance dashboard</p>
                                    <p className="mt-1 text-slate-400">Reports, users, and system health in one place.</p>
                                </div>

                                <ul className="space-y-1.5">
                                    <li>
                                        <NavLink className={getNavClass} to='/' onClick={onCloseSidebar}>
                                            <svg className="size-4 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                                            <span className="truncate">Dashboard</span>
                                        </NavLink>
                                    </li>

                                    <li className="hs-accordion" id="datas-accordion">
                                        <NavLink className={getNavClass} to='users' onClick={onCloseSidebar}>
                                            <svg className="size-4 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                                            <span className="truncate">Users</span>
                                        </NavLink>
                                    </li>

                                    <li className="hs-accordion" id="account-accordion">
                                        <NavLink className={getNavClass} to='/report' onClick={onCloseSidebar}>
                                            <svg className="size-4 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="18" cy="15" r="3" /><circle cx="9" cy="7" r="4" /><path d="M10 15H6a4 4 0 0 0-4 4v2" /><path d="m21.7 16.4-.9-.3" /><path d="m15.2 13.9-.9-.3" /><path d="m16.6 18.7.3-.9" /><path d="m19.1 12.2.3-.9" /><path d="m19.6 18.7-.4-1" /><path d="m16.8 12.3-.4-1" /><path d="m14.3 16.6 1-.4" /><path d="m20.7 13.8 1-.4" /></svg>
                                            <span className="truncate">Report</span>
                                        </NavLink>
                                    </li>

                                    <li className="hs-accordion" id="projects-accordion">
                                        <NavLink className={getNavClass} to='/setting' onClick={onCloseSidebar}>
                                            <i className="bi bi-gear shrink-0"></i>
                                            <span className="truncate">Setting</span>
                                        </NavLink>
                                    </li>

                                    <li>
                                        <NavLink className={getNavClass} to='/help' onClick={onCloseSidebar}>
                                            <i className="bi bi-bar-chart-line shrink-0"></i>
                                            <span className="truncate">Help</span>
                                        </NavLink>
                                    </li>
                                </ul>
                            </div>
                        </nav>
                    </div>
                </div>
            </aside>
        </>

    )
}

export default SideBar
