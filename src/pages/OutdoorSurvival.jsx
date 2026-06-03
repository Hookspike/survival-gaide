import { Mountain, Compass, Droplets, Flame, TreePine, Map, Navigation } from 'lucide-react'

function OutdoorSurvival() {
  const sections = [
    {
      title: '野外迷路应对',
      icon: Compass,
      content: [
        '立即停止前进，保持冷静',
        '检查随身物品，评估资源',
        '寻找水源和安全的庇护所',
        '不要盲目寻找出路，留在原地等待救援',
        '制作明显的标志物，便于救援人员发现',
        '利用太阳、星星、地标判断方向'
      ]
    },
    {
      title: '寻找水源',
      icon: Droplets,
      content: [
        '寻找河流、溪流、湖泊等自然水源',
        '收集雨水、露水',
        '通过植物的蒸腾作用收集水分',
        '在低洼处挖掘寻找地下水',
        '所有自然水源必须经过净化处理',
        '煮沸是最简单有效的消毒方法'
      ]
    },
    {
      title: '野外食物',
      icon: TreePine,
      content: [
        '优先寻找熟悉的可食用植物',
        '避免颜色鲜艳的未知植物和蘑菇',
        '昆虫是重要的蛋白质来源',
        '小型动物比大型动物更容易捕捉',
        '学会识别有毒动植物',
        '没有把握的食物绝对不要尝试'
      ]
    },
    {
      title: '搭建庇护所',
      icon: Mountain,
      content: [
        '选择平坦、干燥、避风的位置',
        '远离危险区域（悬崖、河道、枯树）',
        '利用树枝、树叶、草等天然材料',
        '确保庇护所能够防雨、防风',
        '在地面铺设隔离层保暖',
        '保持入口朝向背风方向'
      ]
    },
    {
      title: '生火技巧',
      icon: Flame,
      content: [
        '收集干燥的引火物（干草、树皮）',
        '准备不同大小的木柴',
        '使用打火机、火柴或摩擦生火',
        '确保火堆周围清理出安全区域',
        '火堆可以提供温暖、照明和信号',
        '不要离开时让火无人看管'
      ]
    },
    {
      title: '导航定位',
      icon: Navigation,
      content: [
        '学习使用指南针和地图',
        '利用太阳位置判断东西方向',
        '北极星在北半球可指示北方',
        '观察树木生长方向判断方位',
        '记录行进路线，便于原路返回',
        '在关键位置做标记'
      ]
    }
  ]

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <Mountain className="h-16 w-16 text-green-500 mx-auto" />
        <h1 className="text-4xl font-bold text-white">户外生存指南</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          掌握野外生存技能，在户外活动中保持安全，应对各种突发情况
        </p>
      </div>

      <div className="bg-green-900/30 border border-green-600 rounded-lg p-4">
        <h3 className="text-green-400 font-semibold mb-2">⚠️ 重要提醒</h3>
        <p className="text-green-200/80 text-sm">
          户外活动前务必告知他人行程计划，携带必要的装备和通讯设备。遇到危险时，保持冷静是生存的关键。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sections.map((section, index) => (
          <div key={index} className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-600 rounded-lg">
                <section.icon className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">{section.title}</h2>
            </div>
            <ul className="space-y-2">
              {section.content.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">必备装备清单</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h3 className="text-green-400 font-semibold mb-2">导航工具</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 指南针</li>
              <li>• 地图</li>
              <li>• GPS设备</li>
              <li>• 哨子</li>
            </ul>
          </div>
          <div>
            <h3 className="text-green-400 font-semibold mb-2">生存工具</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 多功能刀具</li>
              <li>• 打火机/火柴</li>
              <li>• 急救包</li>
              <li>• 绳索</li>
            </ul>
          </div>
          <div>
            <h3 className="text-green-400 font-semibold mb-2">防护用品</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 防水衣物</li>
              <li>• 帐篷/睡袋</li>
              <li>• 防晒用品</li>
              <li>• 充足的水和食物</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OutdoorSurvival
