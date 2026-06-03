import { Shield, Package, Home, User, Radio, FileText, CheckCircle, AlertTriangle } from 'lucide-react'
import { useState } from 'react'

function EmergencyChecklist() {
  const [checkedItems, setCheckedItems] = useState({})

  const toggleItem = (category, item) => {
    setCheckedItems(prev => ({
      ...prev,
      [`${category}-${item}`]: !prev[`${category}-${item}`]
    }))
  }

  const categories = [
    {
      name: '食物和水',
      icon: Package,
      items: [
        '饮用水（每人每天2-3升，储备3天）',
        '不易腐烂的罐头食品',
        '干粮和能量棒',
        '婴儿食品和配方奶（如有需要）',
        '宠物食品（如有宠物）',
        '罐头开启器',
        '一次性餐具',
        '净水片或净水器'
      ]
    },
    {
      name: '医疗用品',
      icon: User,
      items: [
        '急救包',
        '常用药品（处方药和非处方药）',
        '口罩（N95或医用口罩）',
        '消毒用品（酒精、消毒湿巾）',
        '体温计',
        '手套',
        '常用医疗工具（剪刀、镊子）',
        '血氧仪（如有）'
      ]
    },
    {
      name: '工具设备',
      icon: Radio,
      items: [
        '手电筒',
        '备用电池',
        '电池供电的收音机',
        '多功能刀具',
        '打火机或火柴',
        '手机充电器',
        '移动电源',
        '应急蜡烛'
      ]
    },
    {
      name: '防护用品',
      icon: Shield,
      items: [
        '防护服',
        '雨衣',
        '保暖衣物',
        '坚固的鞋子',
        '帽子',
        '太阳镜',
        '防晒霜',
        '毛毯或睡袋'
      ]
    },
    {
      name: '重要文件',
      icon: FileText,
      items: [
        '身份证件',
        '护照',
        '保险单',
        '医疗记录',
        '银行账户信息',
        '家庭照片',
        '紧急联系人名单',
        '地图'
      ]
    },
    {
      name: '其他物品',
      icon: Home,
      items: [
        '现金',
        '钥匙',
        '卫生用品',
        '垃圾袋',
        '肥皂和洗手液',
        '湿巾',
        '纸巾',
        '婴儿用品（如有需要）'
      ]
    }
  ]

  const getProgress = (category) => {
    const categoryItems = category.items
    const checkedCount = categoryItems.filter(item => 
      checkedItems[`${category.name}-${item}`]
    ).length
    return Math.round((checkedCount / categoryItems.length) * 100)
  }

  const getTotalProgress = () => {
    const totalItems = categories.reduce((sum, cat) => sum + cat.items.length, 0)
    const totalChecked = categories.reduce((sum, cat) => 
      sum + cat.items.filter(item => checkedItems[`${cat.name}-${item}`]).length, 0
    )
    return Math.round((totalChecked / totalItems) * 100)
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <Shield className="h-16 w-16 text-red-500 mx-auto" />
        <h1 className="text-4xl font-bold text-white">应急物资清单</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          准备应急物资包，在紧急情况下保障基本生存需求
        </p>
      </div>

      <div className="bg-red-900/30 border border-red-600 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="h-6 w-6 text-red-500 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="text-red-500 font-semibold mb-1">准备建议</h3>
          <p className="text-red-200/80 text-sm">
            建议准备至少72小时的应急物资。定期检查和更新物资，确保在需要时可用。
          </p>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">总体准备进度</h2>
          <span className="text-3xl font-bold text-red-500">{getTotalProgress()}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-4">
          <div 
            className="bg-red-600 h-4 rounded-full transition-all duration-300"
            style={{ width: `${getTotalProgress()}%` }}
          ></div>
        </div>
      </div>

      {/* Category Checklists */}
      <div className="space-y-6">
        {categories.map((category, index) => (
          <div key={index} className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-600 rounded-lg">
                  <category.icon className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">{category.name}</h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-sm">{getProgress(category)}%</span>
                <CheckCircle className={`h-5 w-5 ${getProgress(category) === 100 ? 'text-green-500' : 'text-gray-600'}`} />
              </div>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
              <div 
                className="bg-red-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${getProgress(category)}%` }}
              ></div>
            </div>
            <div className="space-y-2">
              {category.items.map((item, i) => (
                <label 
                  key={i} 
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={checkedItems[`${category.name}-${item}`] || false}
                    onChange={() => toggleItem(category.name, item)}
                    className="w-5 h-5 rounded border-gray-600 text-red-600 focus:ring-red-500 focus:ring-offset-gray-800"
                  />
                  <span className={`text-gray-300 ${checkedItems[`${category.name}-${item}`] ? 'line-through text-gray-500' : ''}`}>
                    {item}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Additional Tips */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">准备建议</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-red-400 font-semibold mb-3">定期检查</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• 每6个月检查一次物资</li>
              <li>• 更换过期的食物和药品</li>
              <li>• 检查电池是否有效</li>
              <li>• 更新家庭成员信息</li>
            </ul>
          </div>
          <div>
            <h3 className="text-red-400 font-semibold mb-3">存储建议</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• 存放在易于取用的地方</li>
              <li>• 保持干燥和避光</li>
              <li>• 使用密封容器</li>
              <li>• 标注物品和过期日期</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Family Plan */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">家庭应急计划</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-red-400 font-semibold mb-2">集合地点</h3>
            <input
              type="text"
              placeholder="记录家庭集合地点..."
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
            />
          </div>
          <div>
            <h3 className="text-red-400 font-semibold mb-2">紧急联系人</h3>
            <input
              type="text"
              placeholder="记录紧急联系人电话..."
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
            />
          </div>
          <div>
            <h3 className="text-red-400 font-semibold mb-2">撤离路线</h3>
            <textarea
              placeholder="记录撤离路线和避难所位置..."
              rows="3"
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
            ></textarea>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmergencyChecklist
