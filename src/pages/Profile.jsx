import { useEffect, useMemo, useState } from "react"
import axios from "axios"

const Profile = () => {
  const [profileUser, setProfileUser] = useState(null)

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
    <section className="space-y-6 rounded-2xl border border-slate-200 bg-linear-to-b from-white to-slate-50/60 p-4 shadow-sm sm:p-6">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 px-6 py-6 text-white shadow-lg sm:px-8 sm:py-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.38),transparent_36%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.24),transparent_32%)]" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
              <span className="size-2 rounded-full bg-emerald-400" />
              Profile
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{profileUser?.name ?? 'Loading profile...'}</h1>
              <p className="mt-2 max-w-xl text-sm text-white/75 sm:text-base">
                Actual user data loaded from the local JSON database.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-sm">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-blue-600 to-emerald-500 text-xl font-bold text-white shadow-lg shadow-blue-950/30">
              {profileInitials}
            </div>
            <div>
              <p className="text-sm text-white/60">Role</p>
              <p className="text-lg font-semibold">{profileUser?.role ?? 'User'}</p>
              <p className="text-sm text-white/60">{profileUser?.status ?? 'Loading...'}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Email', value: profileUser?.email ?? 'Loading...' },
          { label: 'Address', value: profileUser?.address ?? 'Loading...' },
          { label: 'Role', value: profileUser?.role ?? 'Loading...' },
          { label: 'Status', value: profileUser?.status ?? 'Loading...' }
        ].map((item) => (
          <article key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-2 text-base font-semibold text-slate-900">{item.value}</p>
          </article>
        ))}
      </div>

      <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Profile summary</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { label: 'Primary role', value: profileUser?.role ?? 'Unknown' },
            { label: 'Account status', value: profileUser?.status ?? 'Unknown' },
            { label: 'Display name', value: profileUser?.name ?? 'Unknown' }
          ].map((item) => (
            <div key={item.label} className="rounded-xl bg-slate-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{item.label}</p>
              <p className="mt-2 text-sm font-medium text-slate-900">{item.value}</p>
            </div>
          ))}
        </div>
      </article>
    </section>
  )
}

export default Profile