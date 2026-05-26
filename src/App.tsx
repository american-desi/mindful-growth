import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { Heart, Users, Target, Leaf } from 'lucide-react'

// Placeholder pages
const WellbeingPage = () => (
  <div className="space-y-8">
    <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-8 rounded-lg border">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Your Wellbeing Journey</h2>
      <p className="text-gray-600">Track daily practices that nurture personal growth and resilience.</p>
    </div>

    <div className="space-y-4">
      {[
        { category: 'Mindfulness', value: 24, unit: 'mins today' },
        { category: 'Movement', value: 45, unit: 'mins today' },
        { category: 'Reflection', value: 3, unit: 'entries this week' },
        { category: 'Community', value: 2, unit: 'connections this week' },
      ].map((item, i) => (
        <div key={i} className="p-6 bg-white border rounded-lg hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg text-gray-900">{item.category}</h3>
              <p className="text-gray-500">{item.unit}</p>
            </div>
            <div className="text-4xl font-bold text-green-600">{item.value}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
)

const GrowthPage = () => (
  <div className="space-y-6">
    <h2 className="text-3xl font-bold">Growth Journeys</h2>
    <p className="text-gray-600">Define and track meaningful personal development goals.</p>

    <div className="space-y-4">
      {[
        { title: 'Build Resilience', progress: 65, description: 'Develop emotional strength through daily practice' },
        { title: 'Deepen Relationships', progress: 50, description: 'Invest in meaningful connections' },
        { title: 'Creative Expression', progress: 78, description: 'Explore new forms of artistic practice' },
        { title: 'Mindful Leadership', progress: 42, description: 'Lead with intention and compassion' },
      ].map((journey, i) => (
        <div key={i} className="p-6 bg-white border rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-lg">{journey.title}</h3>
            <span className="text-sm font-semibold text-green-600">{journey.progress}%</span>
          </div>
          <p className="text-gray-600 text-sm mb-4">{journey.description}</p>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full"
              style={{ width: `${journey.progress}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
)

const CommunityPage = () => (
  <div className="space-y-6">
    <h2 className="text-3xl font-bold">Community Metrics</h2>
    <p className="text-gray-600">Collective wellbeing and shared growth initiatives.</p>

    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {[
        { metric: 'Community Members', value: '2,847', color: 'blue' },
        { metric: 'Active Circles', value: '156', color: 'green' },
        { metric: 'Shared Reflections', value: '12.4K', color: 'purple' },
        { metric: 'Growth Initiatives', value: '43', color: 'orange' },
        { metric: 'Collective Impact', value: 'Thriving', color: 'pink' },
        { metric: 'Support Exchanges', value: '3.9K', color: 'indigo' },
      ].map((item, i) => {
        const colorMap: {[key: string]: string} = {
          blue: 'bg-blue-50 border-blue-200 text-blue-700',
          green: 'bg-green-50 border-green-200 text-green-700',
          purple: 'bg-purple-50 border-purple-200 text-purple-700',
          orange: 'bg-orange-50 border-orange-200 text-orange-700',
          pink: 'bg-pink-50 border-pink-200 text-pink-700',
          indigo: 'bg-indigo-50 border-indigo-200 text-indigo-700',
        }
        return (
          <div key={i} className={`p-6 border rounded-lg ${colorMap[item.color]}`}>
            <p className="text-sm font-medium opacity-75 mb-2">{item.metric}</p>
            <p className="text-3xl font-bold">{item.value}</p>
          </div>
        )
      })}
    </div>
  </div>
)

const ReflectionPage = () => (
  <div className="space-y-6">
    <h2 className="text-3xl font-bold">Reflection Space</h2>
    <p className="text-gray-600">Create and explore guided reflections for deeper self-understanding.</p>

    <div className="bg-white border rounded-lg p-8">
      <h3 className="font-bold text-lg mb-4">Today's Reflection Prompt</h3>
      <p className="text-gray-700 mb-6 text-lg italic">
        What small act of kindness did you witness or perform today? How did it shape your perspective?
      </p>
      <textarea
        placeholder="Write your reflection here... Your privacy is protected."
        className="w-full h-40 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
      />
      <div className="flex gap-3 mt-4">
        <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-medium">
          Save Reflection
        </button>
        <button className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-50 font-medium">
          Get Another Prompt
        </button>
      </div>
    </div>

    <div className="space-y-3">
      <h3 className="font-bold text-lg">Recent Reflections</h3>
      {[1, 2, 3].map((i) => (
        <div key={i} className="p-4 bg-gray-50 border rounded-lg">
          <p className="text-sm text-gray-500 mb-2">{5 - i} days ago</p>
          <p className="text-gray-700">A moment of reflection from your past journey...</p>
        </div>
      ))}
    </div>
  </div>
)

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        {/* Navigation */}
        <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-500 to-emerald-600" />
                <span className="font-bold text-lg">BEAUTY</span>
              </Link>
              <div className="flex gap-6">
                <Link to="/" className="flex items-center gap-2 text-gray-700 hover:text-green-600 font-medium">
                  <Heart className="w-4 h-4" /> Wellbeing
                </Link>
                <Link to="/growth" className="flex items-center gap-2 text-gray-700 hover:text-green-600 font-medium">
                  <Target className="w-4 h-4" /> Growth
                </Link>
                <Link to="/community" className="flex items-center gap-2 text-gray-700 hover:text-green-600 font-medium">
                  <Users className="w-4 h-4" /> Community
                </Link>
                <Link to="/reflect" className="flex items-center gap-2 text-gray-700 hover:text-green-600 font-medium">
                  <Leaf className="w-4 h-4" /> Reflect
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Routes>
            <Route path="/" element={<WellbeingPage />} />
            <Route path="/growth" element={<GrowthPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/reflect" element={<ReflectionPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 mt-16 py-8 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-gray-600 mb-4">
              <p className="font-semibold">BEAUTY: A Human-Centered Operating System for Personal & Community Growth</p>
            </div>
            <div className="text-center text-sm text-gray-500">
              <p>Your data privacy is sacred. We never sell or share your personal information.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  )
}
