import { Radiation, Shield, Home, Clock, AlertTriangle, Droplets, Activity } from 'lucide-react'

function RadiationSurvival() {
  const sections = [
    {
      title: '辐射暴露预防',
      icon: Shield,
      content: [
        '远离辐射源，增加距离',
        '减少暴露时间',
        '使用屏蔽材料阻挡辐射',
        '避免食用受污染食物和水',
        '佩戴个人防护设备',
        '定期监测辐射水平',
        '了解安全辐射限值',
        '遵循安全操作规程'
      ]
    },
    {
      title: '紧急避难',
      icon: Home,
      content: [
        '立即进入建筑物或地下室',
        '选择厚墙建筑作为避难所',
        '远离窗户，在建筑中心',
        '关闭所有通风系统',
        '用塑料布和胶带封堵门窗',
        '去除外层衣物，清洗身体',
        '将受污染物品密封存放',
        '等待官方进一步指示'
      ]
    },
    {
      title: '时间防护',
      icon: Clock,
      content: [
        '尽量减少在辐射区域停留',
        '快速完成必要任务',
        '轮换人员减少个人暴露',
        '规划最短撤离路线',
        '记录暴露时间',
        '遵循时间限制规定',
        '优先处理紧急情况',
        '避免不必要的辐射暴露'
      ]
    },
    {
      title: '去污措施',
      icon: Droplets,
      content: [
        '立即脱去受污染衣物',
        '用大量肥皂和水清洗皮肤',
        '不要用力擦洗，避免损伤皮肤',
        '冲洗眼睛至少15分钟',
        '不要吞咽受污染物质',
        '漱口多次，吐出漱口水',
        '剪短指甲，清理指甲缝',
        '寻求专业医疗帮助'
      ]
    },
    {
      title: '辐射病识别',
      icon: Activity,
      content: [
        '早期症状：恶心、呕吐、腹泻',
        '可能伴随发热、头痛',
        '皮肤可能出现红肿或烧伤',
        '疲劳、虚弱、头晕',
        '白细胞计数下降',
        '出血倾向增加',
        '感染风险升高',
        '严重时可能导致器官衰竭'
      ]
    },
    {
      title: '长期防护',
      icon: AlertTriangle,
      content: [
        '长期监测辐射水平',
        '定期体检检查健康状况',
        '避免进入污染区域',
        '食用经过检测的食品',
        '使用清洁水源',
        '关注官方健康指导',
        '保持良好营养状态',
        '及时接种疫苗'
      ]
    }
  ]

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <Radiation className="h-16 w-16 text-blue-500 mx-auto" />
        <h1 className="text-4xl font-bold text-white">辐射防护指南</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          核辐射、放射性物质防护和辐射病应对知识
        </p>
      </div>

      <div className="bg-blue-900/30 border border-blue-600 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="h-6 w-6 text-blue-500 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="text-blue-500 font-semibold mb-1">⚠️ 辐射危险警告</h3>
          <p className="text-blue-200/80 text-sm">
            辐射暴露可能造成严重健康损害。遇到辐射泄漏或核事故时，立即撤离并遵循官方指导。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sections.map((section, index) => (
          <div key={index} className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-600 rounded-lg">
                <section.icon className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">{section.title}</h2>
            </div>
            <ul className="space-y-2">
              {section.content.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-300">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">辐射防护三原则</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg p-6 text-center">
            <Shield className="h-12 w-12 text-blue-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">距离</h3>
            <p className="text-blue-200 text-sm">
              与辐射源保持尽可能远的距离，辐射强度随距离增加而急剧下降
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg p-6 text-center">
            <Clock className="h-12 w-12 text-blue-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">时间</h3>
            <p className="text-blue-200 text-sm">
              尽量减少暴露时间，暴露时间越短，受到的辐射剂量越小
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg p-6 text-center">
            <Home className="h-12 w-12 text-blue-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">屏蔽</h3>
            <p className="text-blue-200 text-sm">
              使用适当的屏蔽材料阻挡辐射，铅、混凝土是有效的屏蔽材料
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">核事故应对步骤</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">1</div>
            <div>
              <h3 className="text-white font-semibold">立即避难</h3>
              <p className="text-gray-400 text-sm">进入室内，关闭门窗和通风系统</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">2</div>
            <div>
              <h3 className="text-white font-semibold">去污处理</h3>
              <p className="text-gray-400 text-sm">脱去外层衣物，清洗身体</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">3</div>
            <div>
              <h3 className="text-white font-semibold">服用碘片</h3>
              <p className="text-gray-400 text-sm">按医嘱服用稳定碘，保护甲状腺</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">4</div>
            <div>
              <h3 className="text-white font-semibold">等待指示</h3>
              <p className="text-gray-400 text-sm">收听官方广播，等待进一步指示</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">5</div>
            <div>
              <h3 className="text-white font-semibold">有序撤离</h3>
              <p className="text-gray-400 text-sm">接到撤离指令后，按指定路线撤离</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">应急物资准备</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-blue-400 font-semibold mb-2">防护用品</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 碘化钾片</li>
              <li>• 防护服和手套</li>
              <li>• N95口罩</li>
              <li>• 盖革计数器（如有）</li>
            </ul>
          </div>
          <div>
            <h3 className="text-blue-400 font-semibold mb-2">清洁用品</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 大量肥皂</li>
              <li>• 消毒用品</li>
              <li>• 塑料袋和胶带</li>
              <li>• 湿巾</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RadiationSurvival
