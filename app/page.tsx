"use client"

import { Button } from "@/components/ui/8bit/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/8bit/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/8bit/alert"
import { Badge } from "@/components/ui/8bit/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/8bit/avatar"
import { Input } from "@/components/ui/8bit/input"
import { Switch } from "@/components/ui/8bit/switch"
import { Progress } from "@/components/ui/8bit/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/8bit/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/8bit/dialog"

const components = [
  {
    id: "button",
    title: "Button",
    description:
      "A button component used to trigger actions, supporting various styles and sizes. Suitable for form submissions, page navigation, and user interactions.",
    component: (
      <div className="flex flex-wrap gap-2">
        <Button>默认按钮</Button>
        <Button variant="secondary">次要按钮</Button>
        <Button variant="destructive">危险按钮</Button>
        <Button variant="outline">轮廓按钮</Button>
        <Button variant="ghost">幽灵按钮</Button>
      </div>
    ),
  },
  {
    id: "card",
    title: "Card 卡片",
    description: "用于展示内容的卡片容器组件，可以包含标题、描述和内容。常用于信息展示和内容分组。",
    component: (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>卡片标题</CardTitle>
          <CardDescription>这是一个卡片组件的示例</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm">这是卡片的内容区域，可以放置任何内容。</p>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "alert",
    title: "Alert 警告",
    description: "用于显示重要信息的警告提示组件，可以展示通知、警告或错误信息。",
    component: (
      <div className="space-y-2">
        <Alert>
          <AlertTitle>提示信息</AlertTitle>
          <AlertDescription>这是一条默认的提示信息，用于向用户传达重要内容。</AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <AlertTitle>错误提示</AlertTitle>
          <AlertDescription>
            这是一条错误提示信息，用于告知用户操作失败或出现异常。
          </AlertDescription>
        </Alert>
      </div>
    ),
  },
  {
    id: "badge",
    title: "Badge 徽章",
    description: "用于显示状态或数量的徽章标签组件，常用于标记、状态显示和数字统计。",
    component: (
      <div className="flex flex-wrap gap-2">
        <Badge>默认徽章</Badge>
        <Badge variant="secondary">次要徽章</Badge>
        <Badge variant="destructive">危险徽章</Badge>
        <Badge variant="outline">轮廓徽章</Badge>
      </div>
    ),
  },
  {
    id: "avatar",
    title: "Avatar 头像",
    description: "用于展示用户头像的组件，支持图片、初始字符和加载状态。常用于用户资料和评论系统。",
    component: (
      <div className="flex gap-4">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>8B</AvatarFallback>
        </Avatar>
      </div>
    ),
  },
  {
    id: "input",
    title: "Input 输入框",
    description: "用于用户输入文本的输入框组件，支持多种类型和样式。适用于表单输入和数据录入。",
    component: (
      <div className="space-y-2 w-full">
        <Input type="text" placeholder="请输入文本内容" />
        <Input type="email" placeholder="请输入邮箱地址" />
        <Input type="password" placeholder="请输入密码" />
      </div>
    ),
  },
  {
    id: "switch",
    title: "Switch 开关",
    description: "用于切换两种状态的开关组件，常用于设置页面和功能开关。提供清晰的视觉反馈。",
    component: (
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Switch id="switch1" />
          <label htmlFor="switch1" className="text-sm font-medium">
            启用通知
          </label>
        </div>
        <div className="flex items-center space-x-2">
          <Switch id="switch2" defaultChecked />
          <label htmlFor="switch2" className="text-sm font-medium">
            已启用
          </label>
        </div>
      </div>
    ),
  },
  {
    id: "progress",
    title: "Progress 进度条",
    description: "用于展示任务进度的组件，可以显示加载、上传或完成进度。支持自定义进度值。",
    component: (
      <div className="space-y-2 w-full">
        <Progress value={33} className="w-full" />
        <Progress value={66} className="w-full" />
        <Progress value={100} className="w-full" />
      </div>
    ),
  },
  {
    id: "tabs",
    title: "Tabs 标签页",
    description: "用于内容分组的标签页组件，可以在不同内容之间切换。常用于信息分类和内容导航。",
    component: (
      <Tabs defaultValue="tab1" className="w-full">
        <TabsList>
          <TabsTrigger value="tab1">标签一</TabsTrigger>
          <TabsTrigger value="tab2">标签二</TabsTrigger>
          <TabsTrigger value="tab3">标签三</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1" className="p-4 border rounded-md">
          这是第一个标签页的内容
        </TabsContent>
        <TabsContent value="tab2" className="p-4 border rounded-md">
          这是第二个标签页的内容
        </TabsContent>
        <TabsContent value="tab3" className="p-4 border rounded-md">
          这是第三个标签页的内容
        </TabsContent>
      </Tabs>
    ),
  },
  {
    id: "dialog",
    title: "Dialog 对话框",
    description: "用于弹出模态对话框的组件，可以展示确认信息、表单或详细内容。常用于重要操作确认。",
    component: (
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">打开对话框</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>对话框标题</DialogTitle>
            <DialogDescription>
              这是一个对话框示例。你可以在这里放置任何内容，包括表单、确认信息等。
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-muted-foreground">
              点击对话框外部或按 ESC 键可以关闭对话框。
            </p>
          </div>
        </DialogContent>
      </Dialog>
    ),
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold tracking-tight">8bitcn 组件展示</h1>
          <p className="text-muted-foreground mt-2">
            探索 8bitcn 组件库的精彩组件，体验复古像素风格的现代化 UI
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {components.map((item) => (
            <Card key={item.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="text-xl">{item.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex items-center justify-center p-6 bg-muted/50 rounded-lg border-2 border-dashed">
                {item.component}
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t mt-12">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            Built with 8bitcn/ui · Retro Pixel Style Components
          </p>
        </div>
      </footer>
    </div>
  )
}
