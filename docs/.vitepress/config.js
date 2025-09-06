import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: "cn",
  title: "我的前端案例",
  description: "温故而知新",
  head: [
    [
      "link",
      { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "32x32" },
    ],
  ],
  themeConfig: {
    logo: "/logo.svg",
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "首页", link: "/" },
      { text: "案例", link: "/gradient-text" },
    ],

    sidebar: [
      {
        text: "demos",
        collapsed: true, //可折叠
        items: [
          { text: "GradientText 渐变文字", link: "/gradient-text" },
          { text: "Progress 进度条", link: "/progress-bar" },
          { text: "PictureCentering 图片居中", link: "/picture-centering" },
          { text: "Tabs 标签页", link: "/tabs" },
          { text: "NavMenu 导航菜单", link: "/nav-menu" },
          { text: "Carousel 轮播", link: "/carousel" },
          { text: "CardOrn 卡片装饰", link: "/card-orn" },
          { text: "Ellipsis 超出显示省略号", link: "/ellipsis" },
        ],
      },
      {
        text: "API",
        collapsed: true,
        items: [
          { text: "Markdown Examples", link: "/markdown-examples" },
          { text: "Runtime API Examples", link: "/api-examples" },
          { text: "符号使用", link: "/symbol" },
        ],
      },
    ],

    // 带有图标的社交帐户链接
    // socialLinks: [
    //   { icon: "github", link: "https://github.com/vuejs/vitepress" },
    // ],

    // 右侧大纲
    outline: {
      level: [2, 3], // 控制显示的标题层级
      label: "大纲", // 自定义标题
    },

    // 页脚
    footer: {
      message: "✨ 代码与灵感在此生长 ✨",
      copyright: "Copyright © 2019 - 2025 Evan You",
    },

    //上一篇/下一篇文字
    i18nRouting: true,
    outlineTitle: "本页目录", // 右侧大纲标题
    docFooter: {
      prev: "上一篇",
      next: "下一篇",
    },

    // # 最后更新时间
    // lastUpdated: true,
    lastUpdated: {
      text: "最后更新于",
      formatOptions: {
        year: "numeric", // 四位年份（如：2025）
        month: "2-digit", // 两位月份（如：09）
        day: "2-digit", // 两位日期（如：05）
        hour: "2-digit", // 两位小时（24小时制，如：23）
        minute: "2-digit", // 两位分钟（如：29）
        hour12: false, // 禁用12小时制，使用24小时制

        // 以下是默认设置
        // dateStyle: "full",日期显示为最完整的格式：年月日星期，如果不显示星期，值改成 long
        // timeStyle: "medium", //时间显示为中等详细程度：时分秒
      },
    },

    // 搜索
    search: {
      provider: "local",
    },
  },
});
