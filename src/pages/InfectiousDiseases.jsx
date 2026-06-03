import { Microscope, Shield, Droplets, Home, AlertTriangle, Syringe } from 'lucide-react'

function InfectiousDiseases() {
  const sections = [
    {
      title: '个人防护',
      icon: Shield,
      content: [
        '佩戴医用口罩或N95口罩',
        '勤洗手，使用肥皂或洗手液',
        '避免触摸面部（眼、鼻、口）',
        '保持社交距离',
        '咳嗽和打喷嚏时遮住口鼻',
        '定期清洁常用物品表面',
        '避免去人群密集场所',
        '保持良好的个人卫生'
      ]
    },
    {
      title: '隔离措施',
      icon: Home,
      content: [
        '确诊或疑似病例立即隔离',
        '单独居住在通风良好的房间',
        '使用独立卫生间',
        '避免与家人接触',
        '家人送餐到门口',
        '每天测量体温',
        '观察症状变化',
        '遵循医疗建议'
      ]
    },
    {
      title: '环境消毒',
      icon: Shield,
      content: [
        '使用含氯消毒剂清洁表面',
        '定期通风换气',
        '清洁门把手、开关等高频接触点',
        '正确处理医疗废物',
        '衣物和床单要高温清洗',
        '餐具要煮沸消毒',
        '保持卫生间清洁',
        '垃圾分类处理'
      ]
    },
    {
      title: '疫苗接种',
      icon: Syringe,
      content: [
        '按时接种推荐疫苗',
        '了解疫苗禁忌症',
        '接种后观察不良反应',
        '保留接种记录',
        '关注疫苗加强针',
        '咨询医生疫苗相关问题',
        '不要相信疫苗谣言',
        '疫苗是预防疾病的重要手段'
      ]
    },
    {
      title: '症状识别',
      icon: AlertTriangle,
      content: [
        '发热是最常见症状',
        '咳嗽、喉咙痛',
        '呼吸困难或胸闷',
        '乏力、肌肉酸痛',
        '嗅觉或味觉丧失',
        '腹泻、恶心',
        '出现症状立即就医',
        '不要隐瞒病情'
      ]
    },
    {
      title: '医疗自救',
      icon: Droplets,
      content: [
        '储备常用药品',
        '学习基本急救知识',
        '了解远程医疗资源',
        '准备体温计',
        '记录症状变化',
        '保持与医生联系',
        '不要自行服用处方药',
        '重症立即就医'
      ]
    }
  ]

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <Microscope className="h-16 w-16 text-pink-500 mx-auto" />
        <h1 className="text-4xl font-bold text-white">传染病防护指南</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          疫情防护、隔离措施、个人卫生和医疗自救知识
        </p>
      </div>

      <div className="bg-pink-900/30 border border-pink-600 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="h-6 w-6 text-pink-500 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="text-pink-500 font-semibold mb-1">⚠️ 疫情防控</h3>
          <p className="text-pink-200/80 text-sm">
            传染病可能快速传播，做好个人防护是保护自己和家人的关键。遵循官方防疫指导，及时接种疫苗。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sections.map((section, index) => (
          <div key={index} className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-pink-600 rounded-lg">
                <section.icon className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">{section.title}</h2>
            </div>
            <ul className="space-y-2">
              {section.content.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-300">
                  <span className="text-pink-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">正确洗手步骤</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center text-white font-bold">1</div>
              <h3 className="text-white font-semibold">湿润双手</h3>
            </div>
            <p className="text-gray-400 text-sm">用流动水湿润双手，涂抹肥皂</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center text-white font-bold">2</div>
              <h3 className="text-white font-semibold">搓手心</h3>
            </div>
            <p className="text-gray-400 text-sm">掌心相对，手指并拢相互揉搓</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center text-white font-bold">3</div>
              <h3 className="text-white font-semibold">洗手背</h3>
            </div>
            <p className="text-gray-400 text-sm">手心对手背沿指缝相互揉搓</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center text-white font-bold">4</div>
              <h3 className="text-white font-semibold">洗指缝</h3>
            </div>
            <p className="text-gray-400 text-sm">掌心相对，双手交叉沿指缝揉搓</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center text-white font-bold">5</div>
              <h3 className="text-white font-semibold">洗拇指</h3>
            </div>
            <p className="text-gray-400 text-sm">弯曲手指关节，在另一手掌心旋转揉搓</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center text-white font-bold">6</div>
              <h3 className="text-white font-semibold">洗指尖</h3>
            </div>
            <p className="text-gray-400 text-sm">指尖在另一手掌心旋转揉搓</p>
          </div>
        </div>
        <div className="mt-4 text-center">
          <p className="text-gray-400 text-sm">洗手至少持续20秒，然后用流动水冲洗干净，用干净毛巾擦干</p>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">家庭防疫物资清单</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <h3 className="text-pink-400 font-semibold mb-2">防护用品</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 医用口罩</li>
              <li>• N95口罩</li>
              <li>• 手套</li>
              <li>• 护目镜</li>
            </ul>
          </div>
          <div>
            <h3 className="text-pink-400 font-semibold mb-2">消毒用品</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 含氯消毒剂</li>
              <li>• 酒精（75%）</li>
              <li>• 消毒湿巾</li>
              <li>• 洗手液</li>
            </ul>
          </div>
          <div>
            <h3 className="text-pink-400 font-semibold mb-2">医疗用品</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 体温计</li>
              <li>• 常用药品</li>
              <li>• 急救包</li>
              <li>• 血氧仪</li>
            </ul>
          </div>
          <div>
            <h3 className="text-pink-400 font-semibold mb-2">生活用品</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• 充足的食物</li>
              <li>• 饮用水</li>
              <li>• 纸巾</li>
              <li>• 垃圾袋</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">心理健康</h2>
        <p className="text-gray-300 mb-4">
          疫情期间的心理健康同样重要：
        </p>
        <ul className="space-y-2 text-gray-300">
          <li>• 保持正常的生活节奏</li>
          <li>• 限制疫情信息摄入时间</li>
          <li>• 通过视频与亲友保持联系</li>
          <li>• 进行适度的室内运动</li>
          <li>• 培养新的兴趣爱好</li>
          <li>• 必要时寻求专业心理帮助</li>
          <li>• 保持积极乐观的心态</li>
          <li>• 帮助他人，建立社区支持</li>
        </ul>
      </div>
    </div>
  )
}

export default InfectiousDiseases
