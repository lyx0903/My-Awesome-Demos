---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: "我的前端创意集合" #主标题
  text: "A VitePress Site" #副标题
  tagline: 每一个 Demo 都是技术与创意的结晶 #标语
  actions: # 操作按钮
   - theme: brand  # 品牌主色调按钮
     text: demos  # 按钮文字
     link: /gradient-text  # 跳转链接
   - theme: alt  # 备用色调按钮
     text: examples
     link: /api-examples

features:  # 以三栏布局展示特性
  - title: HTML（超文本标记语言）
    details: 构建网页结构的基础，通过各类标签来定义网页中的不同元素，像标题、段落、图片、链接等，搭建起网页的骨架，确定内容的呈现方式和层级关系。
  - title: CSS（层叠样式表）
    details: 用于美化网页，对 HTML 构建的结构进行样式设置，比如调整元素的颜色、字体、大小、布局（如宽高、边距、定位）等，让网页在视觉上更具吸引力，实现丰富的外观效果。
  - title: JavaScript（实现网页交互功能的脚本语言）
    details: 能够响应用户的各类操作（如点击、输入），完成动态效果（如轮播图切换、弹窗显示）、数据处理（如表单验证、从服务器异步获取数据），还能动态修改网页的内容和样式，使网页从静态变为可与用户交互的动态页面。

---
