import { useEffect, useMemo, useRef, useState } from "react"
import axios from "axios"
import { Link } from "react-router"

const Header = ({ onOpenSidebar }) => {
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
    const [profileUser, setProfileUser] = useState(null)
    const profileMenuRef = useRef(null)

    useEffect(() => {
        const loadProfileUser = async () => {
            try {
                const response = await axios.get('http://localhost:3000/data')
                const users = Array.isArray(response.data) ? response.data : []
                const activeAdmin = users.find((user) => user.role === 'Admin' && user.status === 'Active')
                setProfileUser(activeAdmin ?? users[0] ?? null)
            } catch (error) {
                setProfileUser(null)
            }
        }

        loadProfileUser()
    }, [])

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
                setIsProfileMenuOpen(false)
            }
        }

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setIsProfileMenuOpen(false)
            }
        }

        window.addEventListener('mousedown', handleOutsideClick)
        window.addEventListener('keydown', handleEscape)

        return () => {
            window.removeEventListener('mousedown', handleOutsideClick)
            window.removeEventListener('keydown', handleEscape)
        }
    }, [])

    const profileInitials = useMemo(() => {
        const name = profileUser?.name?.trim()

        if (!name) {
            return 'U'
        }

        return name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join('')
            .toUpperCase()
    }, [profileUser])

    return (
        <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-white/85 px-3 py-3 backdrop-blur-xl sm:left-64 sm:right-0 sm:px-5 lg:px-8 lg:py-4">
            <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blue-500/50 to-transparent" />
            <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={onOpenSidebar}
                        aria-controls="sidebar-panel"
                        className="inline-flex size-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:hidden"
                    >
                        <span className="sr-only">Open sidebar</span>
                        <i className="bi bi-list text-lg"></i>
                    </button>

                    <div className="hidden sm:block">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">Emanage</p>
                        <h1 className="text-lg font-semibold tracking-tight text-slate-900 lg:text-2xl">User management</h1>
                    </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                    <label className="hidden h-11 w-56 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-500 shadow-sm transition focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-100 lg:flex lg:w-80">
                        <i className="bi bi-search text-slate-400"></i>
                        <input
                            type="text"
                            placeholder="Search reports, users, roles"
                            className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                        />
                        <span className="rounded-lg border border-slate-200 bg-white px-1.5 py-0.5 text-xs font-medium text-slate-400">/</span>
                    </label>

                    <button
                        type="button"
                        className="relative cursor-pointer rounded-2xl border border-slate-200 bg-white p-2.5 text-slate-500 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                    >
                        <i className="bi bi-bell text-lg"></i>
                        <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border border-white bg-rose-500"></span>
                    </button>

                    <div ref={profileMenuRef} className="relative">
                        <button
                            type="button"
                            onClick={() => setIsProfileMenuOpen((previousValue) => !previousValue)}
                            aria-haspopup="menu"
                            aria-expanded={isProfileMenuOpen}
                            className="flex cursor-pointer items-center gap-2 rounded-2xl border border-slate-200 bg-white px-1.5 py-1.5 shadow-sm transition hover:border-slate-300 hover:shadow-md"
                        >
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-emerald-500 text-[11px] font-bold text-white">
                                {profileInitials}
                            </div>
                            <div className="hidden pr-1 text-left sm:block">
                                <p className="text-xs font-medium text-slate-500">{profileUser?.role ?? 'User'}</p>
                                <p className="text-sm font-semibold text-slate-900">{profileUser?.name ?? 'Loading...'}</p>
                            </div>
                            <i className={`bi bi-chevron-down px-1 text-xs text-slate-400 transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`}></i>
                        </button>

                        {isProfileMenuOpen ? (
                            <div className="absolute right-0 top-14 z-50 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70">
                                <div className="border-b border-slate-100 px-4 py-3">
                                    <p className="text-sm font-semibold text-slate-900">{profileUser?.name ?? 'Loading...'}</p>
                                    <p className="text-xs text-slate-500">{profileUser?.email ?? 'Loading profile data...'}</p>
                                </div>

                                <div className="p-2">
                                    <Link to="/profile" onClick={() => setIsProfileMenuOpen(false)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50 cursor-pointer">
                                        <i className="bi bi-person-circle text-slate-500"></i>
                                        View profile
                                    </Link>
                                    <Link to="/setting" onClick={() => setIsProfileMenuOpen(false)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50 cursor-pointer">
                                        <i className="bi bi-gear text-slate-500"></i>
                                        Account settings
                                    </Link>
                                    <Link to="/help" onClick={() => setIsProfileMenuOpen(false)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50 cursor-pointer">
                                        <i className="bi bi-question-circle text-slate-500"></i>
                                        Help center
                                    </Link>
                                    <div className="my-2 h-px bg-slate-100"></div>
                                    <button type="button" className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50 cursor-pointer">
                                        <i className="bi bi-box-arrow-right"></i>
                                        Sign out
                                    </button>
                                </div>
                            </div>
                        ) : null}
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
