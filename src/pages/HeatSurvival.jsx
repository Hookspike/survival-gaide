import { Sun, Droplets, Home, Thermometer, AlertTriangle, User, Clock, Shield } from 'lucide-react'

function HeatSurvival() {
  const sections = [
    {
      title: '中暑识别',
      icon: Thermometer,
      content: [
        '热痉挛：肌肉疼痛和痉挛',
        '热衰竭：大量出汗、虚弱、头晕',
        '热射病：体温超过40°C、意识模糊',
        '皮肤可能干燥无汗或大量出汗',
        '头痛、恶心、呕吐',
        '心跳加速、呼吸急促',
        '严重时可能昏迷或抽搐',
        '热射病是医疗急症，需立即处理'
      ]
    },
    {
      title: '预防措施',
      icon: Shield,
      content: [
        '避免在高温时段户外活动',
        '穿着轻薄、浅色、宽松的衣物',
        '佩戴帽子和太阳镜',
        '涂抹防晒霜',
        '保持室内凉爽通风',
        '使用空调或风扇',
        '拉上窗帘阻挡阳光',
        '安排在凉爽时段进行户外活动'
      ]
    },
    {
      title: '水分补充',
      icon: Droplets,
      content: [
        '即使不渴也要定期喝水',
        '避免含咖啡因和酒精的饮料',
        '补充电解质饮料',
        '每小时饮用约500ml水',
        '观察尿液颜色判断水分状态',
        '不要等到口渴才喝水',
        '运动时增加水分摄入',
        '携带水壶随时补充'
      ]
    },
    {
      title: '室内降温',
      icon: Home,
      content: [
        '使用空调保持室温凉爽',
        '关闭不必要的电器',
        '在夜间开窗通风',
        '使用湿毛巾降低体温',
        '在地板上铺湿毛巾',
        '使用冷水淋浴或泡脚',
        '在阴凉房间休息',
        '使用电扇促进空气流通'
      ]
    },
    {
      title: '特殊人群防护',
      icon: User,
      content: [
        '老人和儿童更容易中暑',
        '密切观察他们的状态',
        '确保他们充足饮水',
        '不要将儿童或宠物留在车内',
        '慢性病患者需特别注意',
        '孕妇避免高温环境',
        '户外工作者增加休息时间',
        '宠物也需要充足的水和阴凉'
      ]
    },
    {
      title: '紧急处理',
      icon: AlertTriangle,
      content: [
        '立即将患者移到阴凉处',
        '解开紧身衣物',
        '用冷水擦拭身体降温',
        '在腋下、腹股沟放置冰袋',
        '补充水分和电解质',
        '如果意识清醒，小口喝水',
        '热射病立即呼叫急救',
        '不要给意识不清的人喂水'
      ]
    }
  ]

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <Sun className="h-16 w-16 text-orange-500 mx-auto" />
        <h1 className="text-4xl font-bold text-white">高温应对指南</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          极端高温、中暑预防和热浪生存技巧
        </p>
      </div>

      <div className="bg-orange-900/30 border border-orange-600 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="text-orange-500 font-semibold mb-1">⚠️ 高温预警</h3>
          <p className="text-orange-200/80 text-sm">
            极端高温可能危及生命，特别是对老人、儿童和慢性病患者。热射病是医疗急症，需要立即就医。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sections.map((section, index) => (
          <div key={index} className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-600 rounded-lg">
                <section.icon className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">{section.title}</h2>
            </div>
            <ul className="space-y-2">
              {section.content.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-300">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">中暑类型对比</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-orange-400 font-semibold">类型</th>
                <th className="text-left py-3 px-4 text-orange-400 font-semibold">症状</th>
                <th className="text-left py-3 px-4 text-orange-400 font-semibold">处理</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-700">
                <td className="py-3 px-4 text-white">热痉挛</td>
                <td className="py-3 px-4 text-gray-300">肌肉疼痛、痉挛</td>
                <td className="py-3 px-4 text-gray-300">休息、补充水分和电解质</td>
              </tr>
              <tr className="border-b border-gray-700">
                <td className="py-3 px-4 text-white">热衰竭</td>
                <td className="py-3 px-4 text-gray-300">大量出汗、虚弱、头晕</td>
                <td className="py-3 px-4 text-gray-300">移到阴凉处、补充水分、休息</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-white">热射病</td>
                <td className="py-3 px-4 text-gray-300">高体温、意识模糊、皮肤干燥</td>
                <td className="py-3 px-4 text-gray-300">立即降温、呼叫急救、医疗急症</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">热浪生存技巧</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-orange-400 font-semibold mb-3">白天</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• 避免在上午10点到下午4点外出</li>
              <li>• 在阴凉处休息</li>
              <li>• 定期检查家人状态</li>
              <li>• 保持室内凉爽</li>
              <li>• 多次少量饮水</li>
              <li>• 穿着轻薄浅色衣物</li>
            </ul>
          </div>
          <div>
            <h3 className="text-orange-400 font-semibold mb-3">夜间</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• 开窗通风降温</li>
              <li>• 使用风扇促进空气流通</li>
              <li>• 在凉爽房间睡觉</li>
              <li>• 补充白天流失的水分</li>
              <li>• 准备次日的降温用品</li>
              <li>• 关注次日天气预报</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">车辆高温安全</h2>
        <div className="bg-red-900/30 border border-red-600 rounded-lg p-4 mb-4">
          <p className="text-red-200">
            <strong>绝对不要将儿童或宠物留在停放的车辆内</strong>，即使时间很短。车内温度可能在几分钟内升至致命水平。
          </p>
        </div>
        <ul className="space-y-2 text-gray-300">
          <li>• 停车前将空调开到最大</li>
          <li>• 使用遮阳挡阻挡阳光</li>
          <li>• 稍微开窗通风</li>
          <li>• 检查后座，确保无人被遗忘</li>
          <li>• 长途行驶定期休息</li>
          <li>• 车内备有充足的水</li>
        </ul>
      </div>
    </div>
  )
}

export default HeatSurvival
