import { Link } from 'react-router-dom'
import { Mountain, Zap, Skull, Biohazard, Radiation, Sun, Waves, Microscope, Shield, AlertTriangle } from 'lucide-react'

const categories = [
  {
    name: '户外生存',
    description: '野外迷路、野外求生、野外食物寻找、庇护所搭建',
    icon: Mountain,
    href: '/outdoor',
    color: 'from-green-600 to-green-800'
  },
  {
    name: '自然灾害',
    description: '地震、海啸、台风、火山爆发等自然灾害应对',
    icon: Zap,
    href: '/disasters',
    color: 'from-yellow-600 to-yellow-800'
  },
  {
    name: '战争生存',
    description: '战时避难、物资储备、防空洞使用、紧急撤离',
    icon: Skull,
    href: '/war',
    color: 'from-red-600 to-red-800'
  },
  {
    name: '生物威胁',
    description: '生物武器、有毒物质、生物袭击防护',
    icon: Biohazard,
    href: '/biological',
    color: 'from-purple-600 to-purple-800'
  },
  {
    name: '辐射防护',
    description: '核辐射、放射性物质防护、辐射病应对',
    icon: Radiation,
    href: '/radiation',
    color: 'from-blue-600 to-blue-800'
  },
  {
    name: '高温应对',
    description: '极端高温、中暑预防、热浪生存技巧',
    icon: Sun,
    href: '/heat',
    color: 'from-orange-600 to-orange-800'
  },
  {
    name: '洪涝灾害',
    description: '洪水应对、水上生存、灾后防疫',
    icon: Waves,
    href: '/flood',
    color: 'from-cyan-600 to-cyan-800'
  },
  {
    name: '传染病',
    description: '疫情防护、隔离措施、个人卫生、医疗自救',
    icon: Microscope,
    href: '/infectious',
    color: 'from-pink-600 to-pink-800'
  }
]

const quickTips = [
  '保持冷静，评估当前情况',
  '优先保障生命安全',
  '准备应急物资包',
  '学习基本急救知识',
  '制定家庭应急计划',
  '了解当地避难场所'
]

function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <Shield className="h-20 w-20 text-red-500" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          突发事件生存指南
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          面对各种紧急情况，掌握正确的生存知识可能挽救您和家人的生命
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/checklist"
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            查看应急清单
          </Link>
          <Link
            to="/outdoor"
            className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            开始学习
          </Link>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="bg-yellow-900/30 border border-yellow-600 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="h-6 w-6 text-yellow-500 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="text-yellow-500 font-semibold mb-1">重要提示</h3>
          <p className="text-yellow-200/80 text-sm">
            本指南仅供参考和学习目的。在真实紧急情况下，请始终遵循当地政府和官方救援机构的指导。
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-6">生存指南分类</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={category.href}
              className="group block"
            >
              <div className={`bg-gradient-to-br ${category.color} rounded-lg p-6 h-full transition-transform group-hover:scale-105`}>
                <category.icon className="h-10 w-10 text-white mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{category.name}</h3>
                <p className="text-white/80 text-sm">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Tips */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">快速生存原则</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickTips.map((tip, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                {index + 1}
              </div>
              <p className="text-gray-300">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-red-900 to-red-800 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">立即准备，为紧急情况做好准备</h2>
        <p className="text-red-200 mb-6">
          不要等到灾难发生才开始准备。现在就开始学习生存知识，准备应急物资。
        </p>
        <Link
          to="/checklist"
          className="inline-block bg-white text-red-800 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
        >
          准备应急物资清单
        </Link>
      </div>
    </div>
  )
}

export default Home
