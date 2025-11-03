# 8bitcn 组件展示项目

这是一个基于 Next.js 和 8bitcn/ui 组件库的组件展示项目，展示了 10 个精选组件的使用方法和效果。

## 项目特性

- ✨ 展示了 10 个精选组件（Button、Card、Alert、Badge、Avatar、Input、Switch、Progress、Tabs、Dialog）
- 📱 完全响应式设计，适配移动端、平板和桌面端
- 🎨 与 8bitcn 视觉风格保持一致
- 🚀 基于 Next.js 14+ (App Router) + TypeScript + Tailwind CSS

## 开始使用

### 安装依赖

```bash
npm install
# 或
pnpm install
# 或
yarn install
```

### 运行开发服务器

```bash
npm run dev
# 或
pnpm dev
# 或
yarn dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看组件展示页面。

### 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
├── app/
│   ├── layout.tsx      # 根布局
│   ├── page.tsx        # 主展示页面
│   └── globals.css     # 全局样式
├── components/
│   └── ui/             # UI 组件
├── lib/
│   └── utils.ts        # 工具函数
└── components.json     # shadcn/ui 配置
```

## 组件列表

1. **Button 按钮** - 用于触发操作的按钮组件
2. **Card 卡片** - 用于展示内容的卡片容器
3. **Alert 警告** - 用于显示重要信息的警告提示
4. **Badge 徽章** - 用于显示状态或数量的徽章标签
5. **Avatar 头像** - 用于展示用户头像
6. **Input 输入框** - 用于用户输入文本
7. **Switch 开关** - 用于切换两种状态
8. **Progress 进度条** - 用于展示任务进度
9. **Tabs 标签页** - 用于内容分组和切换
10. **Dialog 对话框** - 用于弹出模态对话框

## 技术栈

- [Next.js](https://nextjs.org/) - React 框架
- [TypeScript](https://www.typescriptlang.org/) - 类型安全
- [Tailwind CSS](https://tailwindcss.com/) - 样式框架
- [8bitcn/ui](https://www.8bitcn.com/) - 组件库
- [Radix UI](https://www.radix-ui.com/) - 无障碍组件基础

## 许可证

MIT
