import { BarChart3, TrendingUp, Users, Activity } from 'lucide-react'

export function Home() {
  const dashboardCards = [
    {
      title: 'Total Revenue',
      value: '$45,231.89',
      change: '+12.5%',
      icon: TrendingUp,
      color: 'text-emerald-600'
    },
    {
      title: 'Active Users',
      value: '2,543',
      change: '+8.2%',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Performance',
      value: '94.2%',
      change: '+4.3%',
      icon: Activity,
      color: 'text-orange-600'
    },
    {
      title: 'Analytics',
      value: '15.8K',
      change: '+2.1%',
      icon: BarChart3,
      color: 'text-purple-600'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Dashboard</h1>
        <p className="text-slate-600">Welcome back! Here's your performance overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {dashboardCards.map((card, index) => {
          const Icon = card.icon
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 p-6 border border-slate-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-slate-600 text-sm font-medium mb-1">{card.title}</p>
                  <h3 className="text-2xl font-bold text-slate-900">{card.value}</h3>
                </div>
                <div className={`${card.color} bg-opacity-10 p-3 rounded-lg`}>
                  <Icon className={`${card.color} w-6 h-6`} />
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-emerald-600 text-sm font-semibold">{card.change}</span>
                <span className="text-slate-500 text-xs">from last month</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1 */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="flex items-center gap-3 pb-3 border-b border-slate-100 last:border-b-0">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-700">Activity item #{item}</p>
                  <p className="text-xs text-slate-500">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 2 */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Quick Stats</h2>
          <div className="space-y-4">
            {['Conversion', 'Engagement', 'Reach'].map((stat, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">{stat}</span>
                  <span className="text-sm font-semibold text-slate-900">{65 + idx * 10}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full"
                    style={{ width: `${65 + idx * 10}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
