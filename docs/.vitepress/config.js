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
          { text: "渐变文字", link: "/gradient-text" },
          { text: "进度条", link: "/progress-bar" },
          { text: "图片水平垂直居中", link: "/picture-centering" },
        ],
      },
      {
        text: "代码片段",
        collapsed: true,
        items: [
          { text: "Markdown Examples", link: "/markdown-examples" },
          { text: "Runtime API Examples", link: "/api-examples" },
          { text: "符号使用", link: "/symbol" },

        ],
      },
    ],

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
      message: "Released under the MIT License.",
      copyright: "Copyright © 2019-present Evan You",
    },

    //上一篇/下一篇文字
    i18nRouting: true,
    outlineTitle: "本页目录", // 右侧大纲标题
    docFooter: {
      prev: "上一篇",
      next: "下一篇",
    },

    // # 最后更新时间
    lastUpdated: true,

    // 搜索
    search: {
      provider: "local",
    },
  },
});
