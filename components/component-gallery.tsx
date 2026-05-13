"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { toast } from "sonner"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  InformationCircleIcon,
  UserIcon,
  Home01Icon,
  Settings01Icon,
} from "@hugeicons/core-free-icons"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group"
import { Calendar } from "@/components/ui/calendar"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { DirectionProvider } from "@/components/ui/direction"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { Input } from "@/components/ui/input"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

const chartData = [
  { month: "Jan", desktop: 186 },
  { month: "Feb", desktop: 305 },
  { month: "Mar", desktop: 237 },
  { month: "Apr", desktop: 260 },
]

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

const comboboxItems = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"]

function Section({
  id,
  title,
  children,
  className,
}: {
  id: string
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 rounded-xl border border-primary/25 bg-card/90 p-6 shadow-[0_0_48px_-18px] shadow-primary/20 ring-1 ring-primary/15 backdrop-blur-sm",
        className
      )}
    >
      <h2 className="font-heading text-primary mb-4 text-lg font-semibold tracking-wide uppercase">
        {title}
      </h2>
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  )
}

export function ComponentGallery() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const [sliderVal, setSliderVal] = React.useState([42])
  const [checked, setChecked] = React.useState(true)
  const [switchOn, setSwitchOn] = React.useState(false)
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [sheetOpen, setSheetOpen] = React.useState(false)
  const [drawerOpen, setDrawerOpen] = React.useState(false)

  return (
    <div className="bg-background text-foreground min-h-svh">
      <header className="border-primary/25 bg-background/75 sticky top-0 z-30 border-b shadow-[0_0_40px_-20px] shadow-primary/25 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-primary mb-1 text-xs font-medium tracking-[0.35em] uppercase">
              Cosmo // UI Matrix
            </p>
            <h1 className="font-heading text-foreground text-2xl font-bold tracking-tight drop-shadow-[0_0_24px_oklch(0.55_0.22_312_/_0.45)] sm:text-3xl">
              UI 组件展示
            </h1>
            <p className="text-muted-foreground mt-1 max-w-xl text-sm">
              本页汇总 <code className="text-foreground">components/ui</code>{" "}
              下的 shadcn 组件，便于预览与联调。按{" "}
              <KbdGroup className="inline-flex gap-1">
                <Kbd>d</Kbd>
              </KbdGroup>{" "}
              切换深色模式。
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => toast("示例通知")}>
            Sonner 通知
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-10 px-4 py-10 pb-24">
        <Section id="accordion" title="Accordion">
          <Accordion type="single" collapsible className="w-full max-w-md">
            <AccordionItem value="a">
              <AccordionTrigger>第一节</AccordionTrigger>
              <AccordionContent>折叠面板示例内容。</AccordionContent>
            </AccordionItem>
            <AccordionItem value="b">
              <AccordionTrigger>第二节</AccordionTrigger>
              <AccordionContent>更多说明文字。</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Section>

        <Section id="alert" title="Alert">
          <div className="flex max-w-xl flex-col gap-3">
            <Alert>
              <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={2} />
              <AlertTitle>提示</AlertTitle>
              <AlertDescription>这是一条默认样式的提示信息。</AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={2} />
              <AlertTitle>错误</AlertTitle>
              <AlertDescription>需要用户注意的问题描述。</AlertDescription>
              <AlertAction>
                <Button size="sm" variant="outline">
                  操作
                </Button>
              </AlertAction>
            </Alert>
          </div>
        </Section>

        <Section id="alert-dialog" title="Alert Dialog">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline">打开确认框</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>确认操作？</AlertDialogTitle>
                <AlertDialogDescription>
                  此操作无法撤销，是否继续？
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>取消</AlertDialogCancel>
                <AlertDialogAction>继续</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Section>

        <Section id="aspect-ratio" title="Aspect Ratio">
          <div className="w-full max-w-sm overflow-hidden rounded-xl border">
            <AspectRatio ratio={16 / 9}>
              {/* eslint-disable-next-line @next/next/no-img-element -- 展示页外链示意 */}
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop&q=60"
                alt="Landscape"
                className="h-full w-full object-cover"
              />
            </AspectRatio>
          </div>
        </Section>

        <Section id="avatar" title="Avatar">
          <div className="flex flex-wrap items-center gap-6">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
              <AvatarBadge />
            </Avatar>
            <AvatarGroup>
              <Avatar>
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>B</AvatarFallback>
              </Avatar>
              <AvatarGroupCount>+3</AvatarGroupCount>
            </AvatarGroup>
          </div>
        </Section>

        <Section id="badge" title="Badge">
          <div className="flex flex-wrap gap-2">
            <Badge>默认</Badge>
            <Badge variant="secondary">次要</Badge>
            <Badge variant="destructive">危险</Badge>
            <Badge variant="outline">描边</Badge>
          </div>
        </Section>

        <Section id="breadcrumb" title="Breadcrumb">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">首页</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbEllipsis />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>当前页</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Section>

        <Section id="button" title="Button & Button group">
          <div className="flex flex-wrap gap-2">
            <Button>默认</Button>
            <Button variant="secondary">次要</Button>
            <Button variant="destructive">危险</Button>
            <Button variant="outline">描边</Button>
            <Button variant="ghost">幽灵</Button>
            <Button size="icon-sm" aria-label="加载中">
              <Spinner />
            </Button>
          </div>
          <ButtonGroup>
            <Button size="sm">左</Button>
            <ButtonGroupSeparator />
            <Button size="sm" variant="secondary">
              中
            </Button>
            <ButtonGroupText>或</ButtonGroupText>
            <Button size="sm" variant="outline">
              右
            </Button>
          </ButtonGroup>
        </Section>

        <Section id="calendar" title="Calendar">
          <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-xl border" />
        </Section>

        <Section id="card" title="Card">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>卡片标题</CardTitle>
              <CardDescription>副标题或说明文案。</CardDescription>
              <CardAction>
                <Button size="sm" variant="outline">
                  操作
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">卡片主体内容区域。</p>
            </CardContent>
            <CardFooter className="justify-end gap-2">
              <Button variant="ghost" size="sm">
                取消
              </Button>
              <Button size="sm">确定</Button>
            </CardFooter>
          </Card>
        </Section>

        <Section id="carousel" title="Carousel">
          <Carousel className="max-w-xs">
            <CarouselContent>
              {[1, 2, 3].map((i) => (
                <CarouselItem key={i}>
                  <div className="bg-muted flex aspect-square items-center justify-center rounded-xl p-6 text-2xl font-medium">
                    {i}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-10" />
            <CarouselNext className="-right-10" />
          </Carousel>
        </Section>

        <Section id="chart" title="Chart">
          <ChartContainer config={chartConfig} className="h-56 w-full max-w-lg">
            <BarChart data={chartData} margin={{ left: 0, right: 8 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} width={32} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
            </BarChart>
          </ChartContainer>
        </Section>

        <Section id="checkbox" title="Checkbox">
          <div className="flex items-center gap-2">
            <Checkbox id="c1" checked={checked} onCheckedChange={(v) => setChecked(v === true)} />
            <Label htmlFor="c1">同意条款</Label>
          </div>
        </Section>

        <Section id="collapsible" title="Collapsible">
          <Collapsible className="w-full max-w-md space-y-2">
            <CollapsibleTrigger asChild>
              <Button variant="outline" className="w-full justify-between">
                展开详情
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="text-muted-foreground text-sm">
              这里是可折叠区域的补充说明。
            </CollapsibleContent>
          </Collapsible>
        </Section>

        <Section id="combobox" title="Combobox">
          <Combobox items={comboboxItems}>
            <ComboboxInput placeholder="选择框架…" className="max-w-xs" />
            <ComboboxContent>
              <ComboboxList>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
              <ComboboxEmpty>无匹配项</ComboboxEmpty>
            </ComboboxContent>
          </Combobox>
        </Section>

        <Section id="command" title="Command">
          <Command className="border shadow-md">
            <CommandInput placeholder="搜索…" />
            <CommandList>
              <CommandEmpty>无结果</CommandEmpty>
              <CommandGroup heading="建议">
                <CommandItem>日历</CommandItem>
                <CommandItem>搜索</CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="快捷键">
                <CommandItem>
                  设置
                  <CommandShortcut>⌘S</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </Section>

        <Section id="context-menu" title="Context Menu">
          <ContextMenu>
            <ContextMenuTrigger className="bg-muted flex h-24 w-full max-w-md items-center justify-center rounded-xl border border-dashed text-sm">
              在此区域右键
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem>复制</ContextMenuItem>
              <ContextMenuItem>粘贴</ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem variant="destructive">删除</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </Section>

        <Section id="direction" title="Direction (RTL)">
          <DirectionProvider dir="rtl">
            <p className="text-sm">这段文字在从右到左排版下展示。</p>
          </DirectionProvider>
        </Section>

        <Section id="dialog" title="Dialog">
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">打开对话框</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>标题</DialogTitle>
                <DialogDescription>对话框说明内容。</DialogDescription>
              </DialogHeader>
              <p className="text-sm">正文区域。</p>
            </DialogContent>
          </Dialog>
        </Section>

        <Section id="drawer" title="Drawer">
          <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
            <DrawerTrigger asChild>
              <Button variant="outline">打开抽屉</Button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>抽屉标题</DrawerTitle>
                <DrawerDescription>移动端底部抽屉示例。</DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <DrawerClose asChild>
                  <Button className="w-full">关闭</Button>
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </Section>

        <Section id="dropdown-menu" title="Dropdown Menu">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">打开菜单</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>账户</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>个人资料</DropdownMenuItem>
              <DropdownMenuItem variant="destructive">退出</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Section>

        <Section id="empty" title="Empty">
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={2} />
              </EmptyMedia>
              <EmptyTitle>暂无数据</EmptyTitle>
              <EmptyDescription>创建第一条记录以开始使用。</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button size="sm">新建</Button>
            </EmptyContent>
          </Empty>
        </Section>

        <Section id="field" title="Field">
          <FieldSet className="max-w-md">
            <FieldLegend>表单分组</FieldLegend>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="g-name">名称</FieldLabel>
                <FieldContent>
                  <Input id="g-name" placeholder="输入名称" />
                  <FieldDescription>简短说明。</FieldDescription>
                </FieldContent>
              </Field>
              <FieldSeparator />
              <FieldTitle>附加信息</FieldTitle>
              <FieldDescription>可选区块描述。</FieldDescription>
            </FieldGroup>
          </FieldSet>
        </Section>

        <Section id="hover-card" title="Hover Card">
          <HoverCard>
            <HoverCardTrigger asChild>
              <Button variant="link" className="h-auto p-0">
                悬停查看
              </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-64">
              <p className="text-sm">悬停卡片中的补充说明。</p>
            </HoverCardContent>
          </HoverCard>
        </Section>

        <Section id="input" title="Input & Textarea">
          <div className="grid max-w-md gap-3">
            <Input placeholder="单行输入" />
            <Textarea placeholder="多行文本" rows={3} />
          </div>
        </Section>

        <Section id="input-group" title="Input Group">
          <InputGroup className="max-w-md">
            <InputGroupAddon>
              <span className="text-muted-foreground">https://</span>
            </InputGroupAddon>
            <InputGroupInput placeholder="example.com" />
            <InputGroupAddon align="inline-end">
              <InputGroupButton>跳转</InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup className="max-w-md">
            <InputGroupAddon>
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </InputGroupAddon>
            <InputGroupInput placeholder="搜索…" />
            <InputGroupText className="text-muted-foreground pr-3 text-xs">
              12 条结果
            </InputGroupText>
          </InputGroup>
        </Section>

        <Section id="input-otp" title="Input OTP">
          <InputOTP maxLength={6}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </Section>

        <Section id="item" title="Item">
          <ItemGroup className="max-w-md">
            <Item variant="outline">
              <ItemMedia variant="icon">
                <HugeiconsIcon icon={UserIcon} strokeWidth={2} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>列表项标题</ItemTitle>
                <ItemDescription>辅助说明文案。</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button size="sm" variant="ghost">
                  编辑
                </Button>
              </ItemActions>
            </Item>
            <ItemSeparator />
            <Item size="sm" variant="muted">
              <ItemContent>
                <ItemTitle>紧凑项</ItemTitle>
              </ItemContent>
            </Item>
          </ItemGroup>
        </Section>

        <Section id="kbd" title="Kbd">
          <p className="text-muted-foreground text-sm">
            保存{" "}
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>S</Kbd>
            </KbdGroup>
          </p>
        </Section>

        <Section id="label" title="Label">
          <div className="flex max-w-xs flex-col gap-2">
            <Label htmlFor="email">邮箱</Label>
            <Input id="email" type="email" placeholder="you@example.com" />
          </div>
        </Section>

        <Section id="menubar" title="Menubar">
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>文件</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>新建</MenubarItem>
                <MenubarSeparator />
                <MenubarItem>退出</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>编辑</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>撤销</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </Section>

        <Section id="native-select" title="Native Select">
          <NativeSelect className="max-w-xs">
            <NativeSelectOption value="">选择语言</NativeSelectOption>
            <NativeSelectOptGroup label="常用">
              <NativeSelectOption value="ts">TypeScript</NativeSelectOption>
              <NativeSelectOption value="rs">Rust</NativeSelectOption>
            </NativeSelectOptGroup>
          </NativeSelect>
        </Section>

        <Section id="navigation-menu" title="Navigation Menu">
          <NavigationMenu viewport={false}>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>产品</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[220px] gap-2 p-2">
                    <li>
                      <NavigationMenuLink href="#" className="block rounded-lg p-2 hover:bg-muted">
                        分析
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink href="#" className="block rounded-lg p-2 hover:bg-muted">
                        自动化
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="#" className="px-3 py-2 text-sm">
                  定价
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
            <NavigationMenuIndicator />
            <NavigationMenuViewport />
          </NavigationMenu>
        </Section>

        <Section id="pagination" title="Pagination">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </Section>

        <Section id="popover" title="Popover">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">日期</Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={date} onSelect={setDate} />
            </PopoverContent>
          </Popover>
        </Section>

        <Section id="progress" title="Progress">
          <Progress value={62} className="max-w-xs" />
        </Section>

        <Section id="radio-group" title="Radio Group">
          <RadioGroup defaultValue="a" className="max-w-xs gap-3">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="a" id="r-a" />
              <Label htmlFor="r-a">选项 A</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="b" id="r-b" />
              <Label htmlFor="r-b">选项 B</Label>
            </div>
          </RadioGroup>
        </Section>

        <Section id="resizable" title="Resizable">
          <ResizablePanelGroup orientation="horizontal" className="max-w-lg rounded-xl border">
            <ResizablePanel defaultSize={50} minSize={20}>
              <div className="flex h-32 items-center justify-center p-4 text-sm">左侧面板</div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={50} minSize={20}>
              <div className="flex h-32 items-center justify-center p-4 text-sm">右侧面板</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </Section>

        <Section id="scroll-area" title="Scroll Area">
          <ScrollArea className="h-36 w-full max-w-xs rounded-xl border">
            <div className="space-y-2 p-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <p key={i} className="text-sm">
                  滚动行 {i + 1}
                </p>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </Section>

        <Section id="select" title="Select">
          <Select defaultValue="apple">
            <SelectTrigger className="max-w-xs">
              <SelectValue placeholder="选择水果" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">苹果</SelectItem>
              <SelectItem value="banana">香蕉</SelectItem>
            </SelectContent>
          </Select>
        </Section>

        <Section id="separator" title="Separator">
          <div className="max-w-xs space-y-2">
            <div className="text-sm">上方</div>
            <Separator />
            <div className="text-sm">下方</div>
          </div>
        </Section>

        <Section id="sheet" title="Sheet">
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline">打开侧边栏</Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>面板标题</SheetTitle>
                <SheetDescription>从侧边滑出的表单或详情。</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </Section>

        <Section id="sidebar" title="Sidebar">
          <SidebarProvider className="min-h-0 items-stretch rounded-xl border">
            <div className="flex h-72 w-full overflow-hidden rounded-[inherit]">
              <Sidebar collapsible="none" className="relative h-full border-r">
                <SidebarHeader className="border-b p-2">
                  <span className="text-sidebar-foreground px-2 text-xs font-medium">
                    应用
                  </span>
                </SidebarHeader>
                <SidebarContent>
                  <SidebarGroup>
                    <SidebarGroupLabel>菜单</SidebarGroupLabel>
                    <SidebarGroupContent>
                      <SidebarMenu>
                        <SidebarMenuItem>
                          <SidebarMenuButton>
                            <HugeiconsIcon icon={Home01Icon} strokeWidth={2} />
                            <span>首页</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                          <SidebarMenuButton>
                            <HugeiconsIcon icon={Settings01Icon} strokeWidth={2} />
                            <span>设置</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      </SidebarMenu>
                    </SidebarGroupContent>
                  </SidebarGroup>
                </SidebarContent>
              </Sidebar>
              <SidebarInset className="min-h-0 min-w-0">
                <header className="flex h-12 items-center gap-2 border-b px-3">
                  <SidebarTrigger />
                  <span className="text-muted-foreground text-sm">主内容区</span>
                </header>
                <div className="text-muted-foreground flex flex-1 items-center justify-center p-4 text-sm">
                  与 SidebarTrigger 联动（桌面端折叠）
                </div>
              </SidebarInset>
            </div>
          </SidebarProvider>
        </Section>

        <Section id="skeleton" title="Skeleton">
          <div className="flex max-w-xs flex-col gap-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </Section>

        <Section id="slider" title="Slider">
          <Slider
            className="max-w-xs"
            value={sliderVal}
            onValueChange={setSliderVal}
            max={100}
            step={1}
          />
          <p className="text-muted-foreground text-xs">值：{sliderVal[0]}</p>
        </Section>

        <Section id="spinner" title="Spinner">
          <Spinner className="size-8" />
        </Section>

        <Section id="switch" title="Switch">
          <div className="flex items-center gap-2">
            <Switch id="sw" checked={switchOn} onCheckedChange={setSwitchOn} />
            <Label htmlFor="sw">启用通知</Label>
          </div>
        </Section>

        <Section id="table" title="Table">
          <Table>
            <TableCaption>示例表格</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox aria-label="全选" />
                </TableHead>
                <TableHead>名称</TableHead>
                <TableHead>状态</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>
                  <Checkbox defaultChecked aria-label="行 1" />
                </TableCell>
                <TableCell>项目 A</TableCell>
                <TableCell>完成</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  <Checkbox aria-label="行 2" />
                </TableCell>
                <TableCell>项目 B</TableCell>
                <TableCell>进行中</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Section>

        <Section id="tabs" title="Tabs">
          <Tabs defaultValue="one" className="max-w-md">
            <TabsList>
              <TabsTrigger value="one">标签一</TabsTrigger>
              <TabsTrigger value="two">标签二</TabsTrigger>
            </TabsList>
            <TabsContent value="one">第一个标签页内容。</TabsContent>
            <TabsContent value="two">第二个标签页内容。</TabsContent>
          </Tabs>
        </Section>

        <Section id="toggle" title="Toggle & Toggle group">
          <div className="flex flex-wrap items-center gap-3">
            <Toggle aria-label="加粗">B</Toggle>
            <ToggleGroup type="single" defaultValue="left">
              <ToggleGroupItem value="left" aria-label="左对齐">
                左
              </ToggleGroupItem>
              <ToggleGroupItem value="center" aria-label="居中">
                中
              </ToggleGroupItem>
              <ToggleGroupItem value="right" aria-label="右对齐">
                右
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </Section>

        <Section id="tooltip" title="Tooltip">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">悬停我</Button>
            </TooltipTrigger>
            <TooltipContent>提示内容</TooltipContent>
          </Tooltip>
        </Section>
      </main>
    </div>
  )
}
