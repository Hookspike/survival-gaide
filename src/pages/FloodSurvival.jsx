import { Waves, Home, Map, AlertTriangle, Droplets, Anchor, Users } from 'lucide-react'

function FloodSurvival() {
  const sections = [
    {
      title: '洪水预警识别',
      icon: AlertTriangle,
      content: [
        '关注气象部门发布的洪水预警',
        '观察河流水位变化',
        '注意浑浊的流水或漂浮物',
        '听到异常的水声',
        '动物行为异常可能预示洪水',
        '低洼地区提前撤离',
        '准备应急物资',
        '制定撤离计划'
      ]
    },
    {
      title: '紧急撤离',
      icon: Users,
      content: [
        '立即向高处转移',
        '不要试图穿越流动的洪水',
        '不要在水中行走或驾驶',
        '携带必要的应急物资',
        '协助老人、儿童和残疾人',
        '切断电源和煤气',
        '锁好门窗',
        '向官方报告撤离情况'
      ]
    },
    {
      title: '室内避险',
      icon: Home,
      content: [
        '立即转移到楼上或高处',
        '如果可能，转移到屋顶',
        '携带应急物资和通讯设备',
        '不要进入地下室或低洼处',
        '关闭水电煤气',
        '用重物封堵门口防止进水',
        '保持手机畅通',
        '等待救援时发出求救信号'
      ]
    },
    {
      title: '水上生存',
      icon: Anchor,
      content: [
        '寻找漂浮物作为支撑',
        '脱掉厚重衣物',
        '保持冷静，保存体力',
        '避免在水中挣扎',
        '如果有救生衣，立即穿上',
        '抓住固定物体等待救援',
        '不要试图逆流而上',
        '观察周围寻找最佳救援点'
      ]
    },
    {
      title: '车辆安全',
      icon: Map,
      content: [
        '不要驾车穿越洪水',
        '如果车辆被困，立即弃车',
        '水没过车轮一半时就很危险',
        '车辆可能被水流冲走',
        '从车窗或天窗逃生',
        '如果车门打不开，打破车窗',
        '不要留在车内等待',
        '向高处转移'
      ]
    },
    {
      title: '饮用水安全',
      icon: Droplets,
      content: [
        '洪水可能污染水源',
        '不要饮用洪水',
        '使用瓶装水或煮沸的水',
        '煮沸至少5分钟消毒',
        '使用净水片或净水器',
        '避免用洪水清洗食物',
        '注意食物卫生',
        '储存足够的安全饮用水'
      ]
    }
  ]

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <Waves className="h-16 w-16 text-cyan-500 mx-auto" />
        <h1 className="text-4xl font-bold text-white">洪涝灾害应对指南</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          洪水应对、水上生存和灾后防疫知识
        </p>
      </div>

      <div className="bg-cyan-900/30 border border-cyan-600 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="h-6 w-6 text-cyan-500 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="text-cyan-500 font-semibold mb-1">⚠️ 洪水危险警告</h3>
          <p className="text-cyan-200/80 text-sm">
            洪水是致命灾害，水流速度和深度都可能致命。不要低估洪水的危险性，立即撤离到安全地带。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sections.map((section, index) => (
          <div key={index} className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-cyan-600 rounded-lg">
                <section.icon className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">{section.title}</h2>
            </div>
            <ul className="space-y-2">
              {section.content.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-300">
                  <span className="text-cyan-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">洪水危险等级</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-lg p-6">
            <h3 className="text-lg font-bold text-green-300 mb-2">轻度洪水</h3>
            <p className="text-green-200 text-sm mb-3">水深不足30cm</p>
            <ul className="space-y-1 text-green-100 text-xs">
              <li>• 可以缓慢行走</li>
              <li>• 车辆仍可通行</li>
              <li>• 注意脚下安全</li>
            </ul>
          </div>
          <div className="bg-gradient-to-br from-yellow-900 to-yellow-800 rounded-lg p-6">
            <h3 className="text-lg font-bold text-yellow-300 mb-2">中度洪水</h3>
            <p className="text-yellow-200 text-sm mb-3">水深30-60cm</p>
            <ul className="space-y-1 text-yellow-100 text-xs">
              <li>• 行走困难</li>
              <li>• 车辆危险</li>
              <li>• 应立即撤离</li>
            </ul>
          </div>
          <div className="bg-gradient-to-br from-red-900 to-red-800 rounded-lg p-6">
            <h3 className="text-lg font-bold text-red-300 mb-2">重度洪水</h3>
            <p className="text-red-200 text-sm mb-3">水深超过60cm</p>
            <ul className="space-y-1 text-red-100 text-xs">
              <li>• 极度危险</li>
              <li>• 车辆会被冲走</li>
              <li>• 必须立即撤离</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">灾后防疫</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-cyan-400 font-semibold mb-3">环境卫生</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• 清理淤泥和 debris</li>
              <li>• 消毒受污染区域</li>
              <li>• 处理死亡动物</li>
              <li>• 检查房屋结构安全</li>
              <li>• 通风换气</li>
              <li>• 清理排水系统</li>
            </ul>
          </div>
          <div>
            <h3 className="text-cyan-400 font-semibold mb-3">疾病预防</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• 注意饮用水安全</li>
              <li>• 食物要彻底煮熟</li>
              <li>• 防蚊虫叮咬</li>
              <li>• 注意个人卫生</li>
              <li>• 及时处理伤口</li>
              <li>• 观察健康状况</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">应急物资准备</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h3 className="text-cyan-400 font-semibold mb-2">生存物品</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 充足的饮用水</li>
              <li>• 不易腐烂的食物</li>
              <li>• 急救包</li>
              <li>• 手电筒和电池</li>
            </ul>
          </div>
          <div>
            <h3 className="text-cyan-400 font-semibold mb-2">防护用品</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 救生衣</li>
              <li>• 防水衣物</li>
              <li>• 雨靴</li>
              <li>• 绳索</li>
            </ul>
          </div>
          <div>
            <h3 className="text-cyan-400 font-semibold mb-2">重要物品</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 身份证件</li>
              <li>• 手机和充电器</li>
              <li>• 现金</li>
              <li>• 重要文件</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FloodSurvival
