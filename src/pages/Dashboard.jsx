import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts'

const Dashboard = () => {
  const metrics = [
    {
      title: 'Active users',
      value: '323',
      change: '+12%',
      note: 'vs last hour',
      icon: 'bi bi-people-fill',
      accent: 'border-blue-500',
      iconClass: 'text-blue-700 bg-blue-50'
    },
    {
      title: 'New signups',
      value: '58',
      change: '+8%',
      note: 'vs yesterday',
      icon: 'bi bi-person-plus-fill',
      accent: 'border-emerald-500',
      iconClass: 'text-emerald-700 bg-emerald-50'
    },
    {
      title: 'Sessions',
      value: '1,248',
      change: '+5%',
      note: 'vs last hour',
      icon: 'bi bi-activity',
      accent: 'border-violet-500',
      iconClass: 'text-violet-700 bg-violet-50'
    },
    {
      title: 'Churn risk',
      value: '14',
      change: '-2%',
      note: 'improving today',
      icon: 'bi bi-exclamation-triangle-fill',
      accent: 'border-amber-500',
      iconClass: 'text-amber-700 bg-amber-50'
    }
  ]

  const trendData = [
    { label: 'Mon', users: 120, sessions: 76, signups: 18 },
    { label: 'Tue', users: 150, sessions: 92, signups: 24 },
    { label: 'Wed', users: 138, sessions: 98, signups: 21 },
    { label: 'Thu', users: 192, sessions: 118, signups: 29 },
    { label: 'Fri', users: 184, sessions: 135, signups: 31 },
    { label: 'Sat', users: 210, sessions: 148, signups: 34 },
    { label: 'Sun', users: 196, sessions: 141, signups: 27 }
  ]

  const alerts = [
    {
      title: 'Engagement is up',
      detail: 'Sessions are growing faster than unique users this week.',
      icon: 'bi bi-arrow-up-right-circle-fill text-blue-600'
    },
    {
      title: 'Campaign conversion is strong',
      detail: 'Signup volume is peaking on Thursday and Saturday.',
      icon: 'bi bi-bullseye text-emerald-600'
    },
    {
      title: 'Monitor churn risk',
      detail: 'A small segment of inactive users still needs review.',
      icon: 'bi bi-shield-exclamation text-amber-600'
    }
  ]

  return (
    <section className="space-y-6 rounded-2xl border border-slate-200 bg-linear-to-b from-white to-slate-50/60 p-4 shadow-sm sm:p-6">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 px-6 py-6 text-white shadow-lg sm:px-8 sm:py-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.38),transparent_36%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.24),transparent_32%)]" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
              <span className="size-2 rounded-full bg-emerald-400" />
              Dashboard overview
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Operational performance at a glance</h1>
              <p className="mt-2 max-w-xl text-sm text-white/75 sm:text-base">
                A focused view of live traffic, growth, and risk signals for the current reporting window.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center text-sm">
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <p className="text-white/60">Today</p>
              <p className="mt-1 text-xl font-bold">+18%</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <p className="text-white/60">Retention</p>
              <p className="mt-1 text-xl font-bold">91%</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <p className="text-white/60">Health</p>
              <p className="mt-1 text-xl font-bold">A+</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <article key={metric.title} className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${metric.accent}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm text-slate-500">{metric.title}</p>
                <p className="text-3xl font-extrabold tracking-tight text-slate-900">{metric.value}</p>
              </div>
              <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${metric.iconClass}`}>
                <i className={`${metric.icon} text-xl`} />
              </span>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm">
              <i className="bi bi-graph-up-arrow text-emerald-500" />
              <span className="font-semibold text-emerald-600">{metric.change}</span>
              <span className="text-slate-500">{metric.note}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <article className="xl:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Growth trend</h2>
              <p className="text-sm text-slate-500">User, session, and signup activity across the last 7 days.</p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                <span className="size-2 rounded-full bg-blue-600" /> Users
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
                <span className="size-2 rounded-full bg-emerald-600" /> Sessions
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1 text-violet-700">
                <span className="size-2 rounded-full bg-violet-600" /> Signups
              </span>
            </div>
          </div>

          <div className="mt-5 h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="usersFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="sessionsFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.24} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="signupsFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.24} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} stroke="#64748b" />
                <YAxis tickLine={false} axisLine={false} stroke="#64748b" width={32} />
                <Tooltip
                  contentStyle={{ borderRadius: '16px', borderColor: '#e2e8f0', boxShadow: '0 12px 32px rgba(15, 23, 42, 0.08)' }}
                  labelStyle={{ color: '#0f172a', fontWeight: 600 }}
                />
                <Legend />
                <Area type="monotone" dataKey="users" stroke="#2563eb" fill="url(#usersFill)" strokeWidth={3} />
                <Area type="monotone" dataKey="sessions" stroke="#10b981" fill="url(#sessionsFill)" strokeWidth={3} />
                <Area type="monotone" dataKey="signups" stroke="#8b5cf6" fill="url(#signupsFill)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <aside className="space-y-4">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Quick insights</h2>
            <div className="mt-4 space-y-4">
              {alerts.map((alert) => (
                <div key={alert.title} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100">
                    <i className={`${alert.icon} text-base`} />
                  </span>
                  <div>
                    <p className="font-medium text-slate-900">{alert.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{alert.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Focus areas</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <span>Activation rate</span>
                <span className="font-semibold text-slate-900">87%</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <span>Average session</span>
                <span className="font-semibold text-slate-900">4m 28s</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <span>Alerts resolved</span>
                <span className="font-semibold text-slate-900">91%</span>
              </div>
            </div>
          </article>
        </aside>
      </div>
    </section>
  )
}

export default Dashboard
