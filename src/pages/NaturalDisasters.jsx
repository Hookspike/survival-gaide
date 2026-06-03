import { Zap, Home, Waves, Wind, Flame, Mountain, AlertTriangle } from 'lucide-react'

function NaturalDisasters() {
  const disasters = [
    {
      name: '地震',
      icon: Mountain,
      color: 'from-red-600 to-red-800',
      tips: [
        '室内：立即躲在桌子下或墙角，远离窗户',
        '不要使用电梯，不要跳楼',
        '保护头部，避免被坠物砸伤',
        '室外：远离建筑物、树木、电线杆',
        '如果在车内：减速停车，留在车内',
        '地震停止后：检查受伤情况，小心余震',
        '关闭煤气、电源，防止火灾',
        '听从官方指挥，有序撤离'
      ]
    },
    {
      name: '海啸',
      icon: Waves,
      color: 'from-blue-600 to-blue-800',
      tips: [
        '感到强烈地震或看到海水异常退去，立即撤离',
        '向高处或内陆方向转移',
        '不要等待官方警告，时间就是生命',
        '远离海岸线和低洼地区',
        '如果无法撤离：寻找坚固高层建筑',
        '携带必要的应急物资',
        '不要在危险解除前返回',
        '听从救援人员指挥'
      ]
    },
    {
      name: '台风',
      icon: Wind,
      color: 'from-cyan-600 to-cyan-800',
      tips: [
        '提前加固门窗，清理阳台物品',
        '储备食物、水、药品和应急用品',
        '台风期间留在室内，不要外出',
        '远离窗户，选择房屋中间房间',
        '断开不必要的电源',
        '如果在外：寻找坚固建筑物躲避',
        '避免在树下、广告牌下停留',
        '关注官方天气预报和撤离通知'
      ]
    },
    {
      name: '洪水',
      icon: Waves,
      color: 'from-indigo-600 to-indigo-800',
      tips: [
        '立即向高处转移，不要试图穿越洪水',
        '不要在水中行走或驾驶车辆',
        '切断电源，防止触电',
        '如果被困：寻找高处等待救援',
        '携带必要的应急物资',
        '避免饮用洪水，可能已被污染',
        '注意防范蛇虫等动物',
        '洪水退去后注意防疫'
      ]
    },
    {
      name: '火山爆发',
      icon: Flame,
      color: 'from-orange-600 to-orange-800',
      tips: [
        '听从官方撤离指令，立即撤离危险区',
        '佩戴护目镜和口罩，防止火山灰吸入',
        '保护皮肤，避免接触火山灰',
        '远离火山灰云和熔岩流',
        '如果无法撤离：寻找坚固封闭空间',
        '关闭门窗和通风系统',
        '清理屋顶火山灰，防止房屋倒塌',
        '不要在低洼地区停留'
      ]
    },
    {
      name: '森林火灾',
      icon: Flame,
      color: 'from-yellow-600 to-yellow-800',
      tips: [
        '立即撤离火灾区域，不要犹豫',
        '选择逆风方向逃生',
        '寻找开阔地带、河流或道路',
        '用湿毛巾捂住口鼻，低姿前进',
        '不要躲在植被密集区域',
        '如果被困：进入河流或挖坑掩埋',
        '脱掉易燃衣物',
        '保持手机畅通，等待救援'
      ]
    }
  ]

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <Zap className="h-16 w-16 text-yellow-500 mx-auto" />
        <h1 className="text-4xl font-bold text-white">自然灾害应对指南</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          了解各种自然灾害的应对方法，在灾难来临时保护自己和家人
        </p>
      </div>

      <div className="bg-yellow-900/30 border border-yellow-600 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="h-6 w-6 text-yellow-500 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="text-yellow-500 font-semibold mb-1">紧急预警</h3>
          <p className="text-yellow-200/80 text-sm">
            关注当地气象部门和应急管理部门的预警信息。收到预警后立即采取行动，不要等待。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {disasters.map((disaster, index) => (
          <div key={index} className="bg-gray-800 rounded-lg overflow-hidden">
            <div className={`bg-gradient-to-r ${disaster.color} p-4`}>
              <div className="flex items-center gap-3">
                <disaster.icon className="h-8 w-8 text-white" />
                <h2 className="text-2xl font-bold text-white">{disaster.name}</h2>
              </div>
            </div>
            <div className="p-4">
              <ul className="space-y-2">
                {disaster.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                    <span className="text-yellow-500 mt-1">▸</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">通用应急准备</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-yellow-400 font-semibold mb-3">灾前准备</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• 制定家庭应急计划</li>
              <li>• 准备应急物资包（72小时）</li>
              <li>• 了解当地避难场所位置</li>
              <li>• 学习急救知识</li>
              <li>• 购买相关保险</li>
              <li>• 定期检查房屋安全</li>
            </ul>
          </div>
          <div>
            <h3 className="text-yellow-400 font-semibold mb-3">灾后行动</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• 检查家人和自身安全</li>
              <li>• 检查房屋结构安全</li>
              <li>• 小心煤气泄漏和火灾</li>
              <li>• 注意饮用水和食品安全</li>
              <li>• 保持通讯畅通</li>
              <li>• 协助邻居，听从指挥</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NaturalDisasters
