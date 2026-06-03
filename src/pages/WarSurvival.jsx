import { Skull, Shield, Home, Package, Radio, Users, Eye, AlertTriangle } from 'lucide-react'

function WarSurvival() {
  const sections = [
    {
      title: '战时避难',
      icon: Shield,
      content: [
        '立即寻找防空洞或地下避难所',
        '远离军事目标、政府建筑、桥梁',
        '选择地下室或建筑内部房间',
        '远离窗户，用厚重物品遮挡',
        '准备应急物资和医疗用品',
        '保持收音机畅通，收听官方信息',
        '不要外出，除非绝对必要',
        '制定家庭集合计划'
      ]
    },
    {
      title: '物资储备',
      icon: Package,
      content: [
        '储备至少30天的食物和饮用水',
        '准备不易腐烂的罐头、干粮',
        '每人每天至少需要2-3升水',
        '储备常用药品和急救用品',
        '准备手电筒、电池、收音机',
        '准备现金和重要文件',
        '储备保暖衣物和毛毯',
        '准备简易炊具和燃料'
      ]
    },
    {
      title: '防空洞使用',
      icon: Home,
      content: [
        '提前了解附近防空洞位置',
        '携带应急物资包进入防空洞',
        '遵守防空洞管理规定',
        '保持安静，避免恐慌',
        '协助老人、儿童和残疾人',
        '注意通风和卫生条件',
        '等待官方解除警报信号',
        '不要在危险解除前离开'
      ]
    },
    {
      title: '紧急撤离',
      icon: Users,
      content: [
        '听从官方撤离指令',
        '规划多条撤离路线',
        '携带轻便但重要的物品',
        '穿着舒适实用的衣物',
        '保持家人在一起，不要走散',
        '避开主要道路和军事区域',
        '注意避开危险区域',
        '到达安全地点后及时报平安'
      ]
    },
    {
      title: '通讯联络',
      icon: Radio,
      content: [
        '准备电池供电的收音机',
        '收听官方广播获取信息',
        '节约手机电量，仅用于紧急联系',
        '约定家庭联络方式和地点',
        '准备备用通讯设备',
        '不要传播未经证实的信息',
        '保持与邻居的信息交流',
        '记录重要联系人信息'
      ]
    },
    {
      title: '安全意识',
      icon: Eye,
      content: [
        '注意识别可疑人员和物品',
        '不要捡拾不明物体',
        '远离未爆炸的弹药',
        '不要进入被封锁的区域',
        '注意防范空袭和炮击',
        '学习识别不同警报信号',
        '保持警惕，但不要过度恐慌',
        '遵守宵禁和管制规定'
      ]
    }
  ]

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <Skull className="h-16 w-16 text-red-500 mx-auto" />
        <h1 className="text-4xl font-bold text-white">战争生存指南</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          在极端情况下保护自己和家人的生存技能和知识
        </p>
      </div>

      <div className="bg-red-900/30 border border-red-600 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="h-6 w-6 text-red-500 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="text-red-500 font-semibold mb-1">⚠️ 极端情况警告</h3>
          <p className="text-red-200/80 text-sm">
            战争环境极其危险，本指南仅提供基本生存建议。在任何情况下，优先遵循官方和救援机构的指导。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sections.map((section, index) => (
          <div key={index} className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-600 rounded-lg">
                <section.icon className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">{section.title}</h2>
            </div>
            <ul className="space-y-2">
              {section.content.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-300">
                  <span className="text-red-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">应急物资包清单</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <h3 className="text-red-400 font-semibold mb-2">食物和水</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 罐头食品</li>
              <li>• 干粮和能量棒</li>
              <li>• 饮用水（30天量）</li>
              <li>• 净水片</li>
            </ul>
          </div>
          <div>
            <h3 className="text-red-400 font-semibold mb-2">医疗用品</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 急救包</li>
              <li>• 常用药品</li>
              <li>• 消毒用品</li>
              <li>• 处方药</li>
            </ul>
          </div>
          <div>
            <h3 className="text-red-400 font-semibold mb-2">工具设备</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 手电筒和电池</li>
              <li>• 收音机</li>
              <li>• 多功能刀具</li>
              <li>• 打火机</li>
            </ul>
          </div>
          <div>
            <h3 className="text-red-400 font-semibold mb-2">重要物品</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 身份证件</li>
              <li>• 现金</li>
              <li>• 重要文件</li>
              <li>• 地图</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">心理准备</h2>
        <p className="text-gray-300 mb-4">
          战争环境对心理的冲击巨大，保持心理健康同样重要：
        </p>
        <ul className="space-y-2 text-gray-300">
          <li>• 保持冷静，不要恐慌</li>
          <li>• 与家人保持联系，互相支持</li>
          <li>• 保持正常的生活节奏</li>
          <li>• 帮助他人，建立社区支持</li>
          <li>• 关注儿童的心理状态</li>
          <li>• 保持希望，相信困难会过去</li>
        </ul>
      </div>
    </div>
  )
}

export default WarSurvival
