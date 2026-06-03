# 生存指南 - 突发事件生存手册

一个全面的在线生存指南网站，提供应对各种突发事件的生存知识和技能。

## 功能特点

- 🏔️ **户外生存** - 野外迷路、水源寻找、食物识别、庇护所搭建
- ⚡ **自然灾害** - 地震、海啸、台风、洪水、火山、森林火灾应对
- 💀 **战争生存** - 战时避难、物资储备、防空洞使用、紧急撤离
- ☣️ **生物威胁** - 生物武器防护、有毒物质应对
- ☢️ **辐射防护** - 核辐射防护、辐射病应对
- ☀️ **高温应对** - 中暑预防、热浪生存技巧
- 🌊 **洪涝灾害** - 洪水应对、水上生存、灾后防疫
- 🦠 **传染病** - 疫情防护、隔离措施、个人卫生
- ✅ **应急清单** - 交互式应急物资准备清单

## 技术栈

- React 18
- React Router
- TailwindCSS
- Lucide Icons
- Vite

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 部署

### GitHub Pages

1. 构建项目：`npm run build`
2. 将 `dist` 目录推送到 GitHub
3. 在 GitHub 仓库设置中启用 GitHub Pages
4. 选择 `gh-pages` 分支或 `/dist` 目录作为源

### Vercel

1. 访问 [vercel.com](https://vercel.com)
2. 导入 GitHub 仓库
3. Vercel 会自动检测 Vite 配置
4. 点击部署

### Netlify

1. 访问 [netlify.com](https://netlify.com)
2. 连接 GitHub 仓库
3. 构建命令：`npm run build`
4. 发布目录：`dist`
5. 点击部署

## 免费部署选项对比

| 平台 | 免费额度 | 特点 | 推荐度 |
|------|---------|------|--------|
| **Vercel** | 无限带宽，100GB/月 | 自动部署，全球CDN，最佳性能 | ⭐⭐⭐⭐⭐ |
| **Netlify** | 100GB/月 | 表单处理，函数支持 | ⭐⭐⭐⭐ |
| **GitHub Pages** | 1GB存储，100GB/月 | 与GitHub集成，简单直接 | ⭐⭐⭐ |

## 许可证

MIT License

## 免责声明

本指南仅供参考和学习目的。在真实紧急情况下，请始终遵循当地政府和官方救援机构的指导。
