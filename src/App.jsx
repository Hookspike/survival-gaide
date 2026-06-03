import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { Shield, Mountain, Zap, Skull, Biohazard, Radiation, Sun, Waves, Microscope, Menu, X } from 'lucide-react'
import { useState } from 'react'
import Home from './pages/Home'
import OutdoorSurvival from './pages/OutdoorSurvival'
import NaturalDisasters from './pages/NaturalDisasters'
import WarSurvival from './pages/WarSurvival'
import BiologicalThreats from './pages/BiologicalThreats'
import RadiationSurvival from './pages/RadiationSurvival'
import HeatSurvival from './pages/HeatSurvival'
import FloodSurvival from './pages/FloodSurvival'
import InfectiousDiseases from './pages/InfectiousDiseases'
import EmergencyChecklist from './pages/EmergencyChecklist'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigation = [
    { name: '首页', href: '/', icon: Shield },
    { name: '户外生存', href: '/outdoor', icon: Mountain },
    { name: '自然灾害', href: '/disasters', icon: Zap },
    { name: '战争生存', href: '/war', icon: Skull },
    { name: '生物威胁', href: '/biological', icon: Biohazard },
    { name: '辐射防护', href: '/radiation', icon: Radiation },
    { name: '高温应对', href: '/heat', icon: Sun },
    { name: '洪涝灾害', href: '/flood', icon: Waves },
    { name: '传染病', href: '/infectious', icon: Microscope },
    { name: '应急清单', href: '/checklist', icon: Shield },
  ]

  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-gray-100">
        {/* Header */}
        <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <Shield className="h-8 w-8 text-red-500" />
                <span className="ml-2 text-xl font-bold text-white">生存指南</span>
              </div>
              
              {/* Desktop Navigation */}
              <nav className="hidden md:flex space-x-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-700 rounded-md transition-colors"
                  >
                    <item.icon className="h-4 w-4 mr-2" />
                    {item.name}
                  </Link>
                ))}
              </nav>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-gray-800 border-t border-gray-700">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700 rounded-md"
                  >
                    <item.icon className="h-5 w-5 mr-3" />
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/outdoor" element={<OutdoorSurvival />} />
            <Route path="/disasters" element={<NaturalDisasters />} />
            <Route path="/war" element={<WarSurvival />} />
            <Route path="/biological" element={<BiologicalThreats />} />
            <Route path="/radiation" element={<RadiationSurvival />} />
            <Route path="/heat" element={<HeatSurvival />} />
            <Route path="/flood" element={<FloodSurvival />} />
            <Route path="/infectious" element={<InfectiousDiseases />} />
            <Route path="/checklist" element={<EmergencyChecklist />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 border-t border-gray-700 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-gray-400 text-sm">
              <p>© 2024 生存指南 - 紧急情况下的生存知识库</p>
              <p className="mt-2">⚠️ 本指南仅供参考，请在紧急情况下遵循官方指导</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App
