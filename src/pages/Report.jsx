import { useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts'

const reportMetrics = [
  {
    title: 'Total users',
    value: '4,280',
    change: '+12.4%',
    detail: 'since last period',
    icon: 'bi bi-people-fill',
    accent: 'border-blue-500',
    badge: 'text-blue-700 bg-blue-50'
  },
  {
    title: 'Active sessions',
    value: '1,248',
    change: '+8.6%',
    detail: 'engagement is up',
    icon: 'bi bi-activity',
    accent: 'border-emerald-500',
    badge: 'text-emerald-700 bg-emerald-50'
  },
  {
    title: 'Conversion rate',
    value: '18.9%',
    change: '+2.1%',
    detail: 'from sign-up to activation',
    icon: 'bi bi-graph-up-arrow',
    accent: 'border-amber-500',
    badge: 'text-amber-700 bg-amber-50'
  },
  {
    title: 'Risk alerts',
    value: '14',
    change: '-3.0%',
    detail: 'fewer than yesterday',
    icon: 'bi bi-exclamation-triangle-fill',
    accent: 'border-rose-500',
    badge: 'text-rose-700 bg-rose-50'
  }
]

const activityData = [
  { label: 'Mon', users: 120, sessions: 84 },
  { label: 'Tue', users: 165, sessions: 98 },
  { label: 'Wed', users: 148, sessions: 112 },
  { label: 'Thu', users: 202, sessions: 131 },
  { label: 'Fri', users: 186, sessions: 145 },
  { label: 'Sat', users: 216, sessions: 153 },
  { label: 'Sun', users: 194, sessions: 149 }
]

const roleBreakdown = [
  { name: 'Admin', value: 18, color: '#2563eb' },
  { name: 'Editor', value: 34, color: '#14b8a6' },
  { name: 'Viewer', value: 48, color: '#f59e0b' }
]

const sourceData = [
  { label: 'Organic', value: 52 },
  { label: 'Referral', value: 21 },
  { label: 'Campaign', value: 17 },
  { label: 'Direct', value: 10 }
]

const recentEvents = [
  {
    title: 'Onboarding flow completed',
    detail: '324 users reached the activation step this week.',
    time: '12 min ago',
    icon: 'bi bi-check2-circle text-emerald-600'
  },
  {
    title: 'Role changes reviewed',
    detail: '12 accounts were upgraded from Viewer to Editor.',
    time: '1 hour ago',
    icon: 'bi bi-shield-check text-blue-600'
  },
  {
    title: 'Retention dip flagged',
    detail: 'Support team should review churn risk in the mobile cohort.',
    time: '3 hours ago',
    icon: 'bi bi-exclamation-circle text-amber-600'
  }
]

const rangeOptions = [
  { value: '7', label: 'Last 7 days' },
  { value: '30', label: 'Last 30 days' },
  { value: '90', label: 'Last 90 days' },
  { value: '365', label: 'This year' }
]

const Report = () => {
  const [selectedRange, setSelectedRange] = useState('30')
  const activeRangeLabel = rangeOptions.find((option) => option.value === selectedRange)?.label ?? 'Last 30 days'

  return (
    <section className="space-y-6 rounded-2xl border border-slate-200 bg-linear-to-b from-white to-slate-50/60 p-4 text-slate-900 shadow-sm sm:p-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
            <span className="size-2 rounded-full bg-blue-500"></span>
            Report and Analytics
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Performance overview</h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-500">
              Track user growth, engagement, and operational signals in one place.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className="flex flex-col gap-1.5 text-sm text-slate-700">
            Date range
            <select
              value={selectedRange}
              onChange={(event) => setSelectedRange(event.target.value)}
              className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition-colors focus:border-blue-500"
            >
              {rangeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            <i className="bi bi-filetype-csv text-base"></i>
            CSV
          </button>

          <button
            type="button"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            <i className="bi bi-file-earmark-arrow-down-fill text-base"></i>
            Export report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {reportMetrics.map((metric) => (
          <article
            key={metric.title}
            className={`rounded-2xl border bg-white p-5 shadow-sm ${metric.accent}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm text-slate-500">{metric.title}</p>
                <p className="text-3xl font-extrabold tracking-tight text-slate-900">{metric.value}</p>
              </div>
              <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${metric.badge}`}>
                <i className={`${metric.icon} text-xl`}></i>
              </span>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm">
              <i className="bi bi-graph-up-arrow text-emerald-500"></i>
              <span className="font-semibold text-emerald-600">{metric.change}</span>
              <span className="text-slate-500">{metric.detail}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <article className="xl:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">User activity trend</h2>
              <p className="text-sm text-slate-500">Daily movement across users and sessions for {activeRangeLabel.toLowerCase()}.</p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                <span className="size-2 rounded-full bg-blue-600"></span>
                Users
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
                <span className="size-2 rounded-full bg-emerald-600"></span>
                Sessions
              </span>
            </div>
          </div>

          <div className="mt-5 h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="usersGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="sessionsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.24} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} stroke="#64748b" />
                <YAxis tickLine={false} axisLine={false} stroke="#64748b" width={32} />
                <Tooltip
                  contentStyle={{ borderRadius: '16px', borderColor: '#e2e8f0', boxShadow: '0 12px 32px rgba(15, 23, 42, 0.08)' }}
                  labelStyle={{ color: '#0f172a', fontWeight: 600 }}
                />
                <Area type="monotone" dataKey="users" stroke="#2563eb" fill="url(#usersGradient)" strokeWidth={3} />
                <Area type="monotone" dataKey="sessions" stroke="#10b981" fill="url(#sessionsGradient)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Role distribution</h2>
            <p className="text-sm text-slate-500">Breakdown of access types in the current workspace.</p>
          </div>

          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={roleBreakdown}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={68}
                  outerRadius={92}
                  paddingAngle={4}
                  stroke="none"
                >
                  {roleBreakdown.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: '16px', borderColor: '#e2e8f0', boxShadow: '0 12px 32px rgba(15, 23, 42, 0.08)' }}
                  formatter={(value, name) => [`${value}%`, name]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {roleBreakdown.map((entry) => (
              <div key={entry.name} className="flex items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <span className="size-3 rounded-full" style={{ backgroundColor: entry.color }}></span>
                  <span className="font-medium text-slate-700">{entry.name}</span>
                </div>
                <span className="font-semibold text-slate-900">{entry.value}%</span>
              </div>
            ))}
          </div>
        </article>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Traffic sources</h2>
              <p className="text-sm text-slate-500">What drives the most visits into the application.</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">Updated today</span>
          </div>

          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sourceData}>
                <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} stroke="#64748b" />
                <YAxis tickLine={false} axisLine={false} stroke="#64748b" width={28} />
                <Tooltip
                  contentStyle={{ borderRadius: '16px', borderColor: '#e2e8f0', boxShadow: '0 12px 32px rgba(15, 23, 42, 0.08)' }}
                />
                <Bar dataKey="value" radius={[12, 12, 0, 0]} fill="#2563eb" barSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <aside className="space-y-4">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Key insights</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex gap-3">
                <i className="bi bi-arrow-up-right-circle-fill mt-0.5 text-blue-600"></i>
                The strongest growth is coming from organic acquisition and referrals.
              </li>
              <li className="flex gap-3">
                <i className="bi bi-arrow-repeat mt-0.5 text-emerald-600"></i>
                Session volume is rising faster than unique users, which suggests better retention.
              </li>
              <li className="flex gap-3">
                <i className="bi bi-shield-exclamation mt-0.5 text-amber-600"></i>
                Review the risk alerts for inactive accounts before the next reporting cycle.
              </li>
            </ul>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Recent activity</h2>
            <div className="mt-4 space-y-4">
              {recentEvents.map((event) => (
                <div key={event.title} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100">
                    <i className={`${event.icon} text-base`}></i>
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium text-slate-900">{event.title}</p>
                      <span className="shrink-0 text-xs text-slate-400">{event.time}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-500">{event.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </aside>
      </div>
    </section>
  )
}

export default Report
