import { Biohazard, Shield, Droplets, Wind, AlertTriangle, Trash2 } from 'lucide-react'

function BiologicalThreats() {
  const sections = [
    {
      title: '识别生物威胁',
      icon: AlertTriangle,
      content: [
        '注意异常的气味、颜色或烟雾',
        '观察周围人和动物的健康状况',
        '注意官方发布的生物威胁警报',
        '了解常见生物制剂的症状',
        '可疑的粉末或液体要远离',
        '注意昆虫或动物的异常行为',
        '保持对环境的警惕',
        '及时报告可疑情况'
      ]
    },
    {
      title: '个人防护',
      icon: Shield,
      content: [
        '佩戴N95或更高级别的口罩',
        '穿戴防护服和手套',
        '护目镜保护眼睛',
        '避免接触可疑物质',
        '立即清洗暴露的皮肤',
        '脱下受污染的衣物',
        '不要用手触摸面部',
        '保持个人卫生'
      ]
    },
    {
      title: '紧急撤离',
      icon: Wind,
      content: [
        '立即向上风向撤离',
        '远离可疑物质来源',
        '选择高处或通风良好的地方',
        '不要使用电梯',
        '协助他人撤离',
        '关闭门窗和通风系统',
        '用湿布封堵门窗缝隙',
        '等待官方进一步指示'
      ]
    },
    {
      title: '消毒措施',
      icon: Shield,
      content: [
        '使用漂白剂消毒受污染区域',
        '用肥皂和水彻底清洗皮肤',
        '受污染衣物要单独清洗',
        '对受污染物品进行适当处理',
        '通风换气，减少污染物',
        '使用消毒剂清洁表面',
        '不要重复使用受污染物品',
        '遵循专业消毒指导'
      ]
    },
    {
      title: '水源和食物安全',
      icon: Droplets,
      content: [
        '只使用经过处理的水源',
        '煮沸至少5分钟消毒',
        '使用商业净水设备',
        '避免食用可疑食物',
        '食物要彻底煮熟',
        '清洗所有水果和蔬菜',
        '储存食物在密封容器中',
        '定期检查食物保质期'
      ]
    },
    {
      title: '废物处理',
      icon: Trash2,
      content: [
        '受污染物品要密封处理',
        '标记为生物危害废物',
        '不要随意丢弃',
        '联系专业处理机构',
        '避免二次污染',
        '消毒废物容器',
        '远离生活区域处理',
        '遵循官方处理指南'
      ]
    }
  ]

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <Biohazard className="h-16 w-16 text-purple-500 mx-auto" />
        <h1 className="text-4xl font-bold text-white">生物威胁防护指南</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          应对生物武器、有毒物质和生物袭击的防护措施
        </p>
      </div>

      <div className="bg-purple-900/30 border border-purple-600 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="h-6 w-6 text-purple-500 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="text-purple-500 font-semibold mb-1">⚠️ 严重警告</h3>
          <p className="text-purple-200/80 text-sm">
            生物威胁可能致命，遇到疑似生物袭击时，立即撤离并联系相关部门。不要自行处理可疑物质。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sections.map((section, index) => (
          <div key={index} className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-600 rounded-lg">
                <section.icon className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">{section.title}</h2>
            </div>
            <ul className="space-y-2">
              {section.content.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-300">
                  <span className="text-purple-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">常见生物制剂</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-purple-400 font-semibold mb-2">炭疽杆菌</h3>
            <p className="text-gray-300 text-sm mb-2">
              通过吸入、皮肤接触或摄入感染。症状包括发热、咳嗽、皮肤溃疡。
            </p>
            <p className="text-gray-400 text-xs">抗生素治疗有效，早期发现关键</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-purple-400 font-semibold mb-2">肉毒杆菌毒素</h3>
            <p className="text-gray-300 text-sm mb-2">
              最强毒素之一，通过食物或吸入感染。导致肌肉麻痹、呼吸衰竭。
            </p>
            <p className="text-gray-400 text-xs">需要抗毒素治疗，支持性护理重要</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-purple-400 font-semibold mb-2">鼠疫杆菌</h3>
            <p className="text-gray-300 text-sm mb-2">
              通过跳蚤叮咬或吸入传播。引起高热、淋巴结肿大、肺炎。
            </p>
            <p className="text-gray-400 text-xs">抗生素治疗，隔离措施必要</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-purple-400 font-semibold mb-2">天花病毒</h3>
            <p className="text-gray-300 text-sm mb-2">
              高度传染性，通过飞沫传播。引起高热、皮疹、可能致命。
            </p>
            <p className="text-gray-400 text-xs">疫苗有效，隔离措施至关重要</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">应急响应步骤</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">1</div>
            <div>
              <h3 className="text-white font-semibold">立即撤离</h3>
              <p className="text-gray-400 text-sm">向上风向撤离，远离污染源</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">2</div>
            <div>
              <h3 className="text-white font-semibold">去污处理</h3>
              <p className="text-gray-400 text-sm">脱去受污染衣物，清洗皮肤</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">3</div>
            <div>
              <h3 className="text-white font-semibold">寻求医疗</h3>
              <p className="text-gray-400 text-sm">尽快就医，告知可能的暴露</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">4</div>
            <div>
              <h3 className="text-white font-semibold">报告情况</h3>
              <p className="text-gray-400 text-sm">向相关部门报告可疑事件</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BiologicalThreats
