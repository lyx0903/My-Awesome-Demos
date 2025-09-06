# Tabs 标签页

分隔内容上有关联但属于不同类别的数据集合。

## 基础用法

<div class="tab">
  <div class="tab-nav">
    <div class="btn active">tab1</div>
    <div class="btn">tab2</div>
    <div class="btn">tab3</div>
    <div class="btn">tab4</div>
  </div>
  <div class="tab-content">
    <div class="content active">这是 tab1 的内容</div>
    <div class="content">这是 tab2 的内容</div>
    <div class="content">这是 tab3 的内容</div>
    <div class="content">这是 tab4 的内容</div>
  </div>
</div>

::: code-group

```html
<div class="tab">
  <div class="tab-nav">
    <div class="btn active">tab1</div>
    <div class="btn">tab2</div>
    <div class="btn">tab3</div>
    <div class="btn">tab4</div>
  </div>
  <div class="tab-content">
    <div class="content active">这是 tab1 的内容</div>
    <div class="content">这是 tab2 的内容</div>
    <div class="content">这是 tab3 的内容</div>
    <div class="content">这是 tab4 的内容</div>
  </div>
</div>
```

```css
.tab {
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 20px;
}
.tab-nav {
  display: flex;
  border-bottom: 1px solid #ddd;
}
.btn {
  color: #909399;
  padding: 10px 20px;
  cursor: pointer;
}
.btn:hover {
  color: #1890ff;
}
.btn.active {
  color: #1890ff;
  border-bottom: 1px solid #1890ff;
  margin-bottom: -1px; /* 解决边框不重叠问题 */
}
.tab-content {
  padding: 20px 0;
  font-size: 16px;
}
.content {
  display: none;
}
.content.active {
  display: block;
}
```

```js
document.addEventListener("DOMContentLoaded", function () {
  const tabBtns = document.querySelectorAll(".tab-nav .btn");
  const tabContents = document.querySelectorAll(".tab-content .content");

  // 使用索引绑定
  tabBtns.forEach((btn, index) => {
    btn.addEventListener("click", function () {
      // 移除所有按钮和内容的active类
      tabBtns.forEach((btn) => btn.classList.remove("active"));
      tabContents.forEach((content) => content.classList.remove("active"));

      // 为当前按钮和对应内容添加active类
      btn.classList.add("active");
      tabContents[index].classList.add("active");
    });
  });
});
```

:::

## 选项卡样式

<div class="tab">
  <div class="tab-header">
    <div class="header-item active">tab1</div>
    <div class="header-item">tab2</div>
    <div class="header-item">tab3</div>
    <div class="header-item">tab4</div>
  </div>
  <div class="tab-pane">
    <div class="pane active">这是 tab1 的内容</div>
    <div class="pane">这是 tab2 的内容</div>
    <div class="pane">这是 tab3 的内容</div>
    <div class="pane">这是 tab4 的内容</div>
  </div>
</div>

::: code-group

```html
<div class="tab">
  <div class="tab-header">
    <div class="header-item active">tab1</div>
    <div class="header-item">tab2</div>
    <div class="header-item">tab3</div>
    <div class="header-item">tab4</div>
  </div>
  <div class="tab-pane">
    <div class="pane active">这是 tab1 的内容</div>
    <div class="pane">这是 tab2 的内容</div>
    <div class="pane">这是 tab3 的内容</div>
    <div class="pane">这是 tab4 的内容</div>
  </div>
</div>
```

```css
.tab {
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 20px;
}
.tab .tab-header {
  display: flex;
  border-bottom: 1px solid #ddd;
}
.tab .tab-header .header-item {
  color: #909399;
  border: 1px solid #ddd;
  margin-right: -1px;
  margin-bottom: -1px; /* 解决边框不重叠问题 */
  padding: 10px 20px;
  cursor: pointer;
}
.tab .tab-header .header-item:hover {
  color: #1890ff;
}
.tab .tab-header .header-item.active {
  color: #1890ff;
  border-bottom: 1px solid #fff;
}
.tab .tab-pane {
  padding: 20px 0;
  font-size: 16px;
}
.tab .tab-pane .pane {
  display: none;
}
.tab .tab-pane .pane.active {
  display: block;
}
```

```js
const tabItems = document.querySelectorAll(".tab-header .header-item");
const tabPanes = document.querySelectorAll(".tab-pane .pane");

// 使用索引绑定
tabItems.forEach((item, index) => {
  item.addEventListener("click", function () {
    // 移除所有按钮和内容的active类
    tabItems.forEach((item) => item.classList.remove("active"));
    tabPanes.forEach((pane) => pane.classList.remove("active"));

    // 为当前按钮和对应内容添加active类
    item.classList.add("active");
    tabPanes[index].classList.add("active");
  });
});
```

:::

## 卡片化

<div class="card">
  <div class='wrap'>
    <div class="card-header">
      <div class="header-item active">tab1</div>
      <div class="header-item">tab2</div>
      <div class="header-item">tab3</div>
      <div class="header-item">tab4</div>
    </div>
    <div class="card-pane">
      <div class="pane active">这是 tab1 的内容</div>
      <div class="pane">这是 tab2 的内容</div>
      <div class="pane">这是 tab3 的内容</div>
      <div class="pane">这是 tab4 的内容</div>
    </div>
  </div>
</div>

<style>
/* ========== 容器 ========== */
.tab,
.card {
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 20px;
}
.card .wrap{
  border-radius: 4px;
  border:1px solid #ddd;
  box-shadow:0 2px 4px 0 rgba(0, 0, 0, .12), 0 0 6px 0 rgba(0, 0, 0, .04);
  /* 水平偏移量，垂直偏移量，模糊半径，扩散半径，颜色（复合阴影效果，由两层阴影组成，常用于创建具有层次感的 UI 元素） */
}
/* ========== 头部切换项容器 ========== */
.tab .tab-nav,
.tab .tab-header,
.card .card-header {
  display: flex;
  border-bottom: 1px solid #ddd;
}
.card .card-header {
  background-color:#f5f7fa;
}
/* ========== 头部切换项内容 ========== */
.tab .tab-nav .btn,
.tab .tab-header .header-item,
.card .card-header .header-item {
  color: #909399;
  padding: 10px 20px;
  cursor: pointer;
}
.tab .tab-header .header-item {
  border: 1px solid #ddd;
  margin-right: -1px;
  margin-bottom: -1px; /* 解决边框不重叠问题 */
}
.tab .tab-nav .btn:hover,
.tab .tab-header .header-item:hover,
.card .card-header .header-item:hover {
  color: #1890ff;
}
.tab .tab-nav .btn.active {
  color: #1890ff;
  border-bottom: 1px solid #1890ff;
  margin-bottom: -1px; /* 解决边框不重叠问题*/
}
.card .card-header .header-item.active {
  color: #1890ff;
  background-color: #fff;
  border-left: 1px solid #e4e7ed;
  border-right: 1px solid #e4e7ed;
  border-bottom: 1px solid #fff;
  margin-bottom: -1px;
}
.card .card-header .header-item:first-child.active{
  border-left: none;
}
.tab .tab-header .header-item.active {
  color: #1890ff;
  border-bottom: 1px solid #fff;
}
/* ========== 内容 ========== */
.tab .tab-content,
.tab .tab-pane {
  padding: 20px 0;
  font-size: 16px;
}
.card .card-pane {
  padding: 20px;
  font-size: 16px;
}
.tab .tab-content .content,
.tab .tab-pane .pane,
.card .card-pane .pane {
  display: none;
}
.tab .tab-content .content.active,
.tab .tab-pane .pane.active,
.card .card-pane .pane.active {
  display: block;
}
</style>

<script setup>
// VitePress 支持在 Markdown 中直接使用 Vue 的组合式 API，通过 <script setup> 编写脚本，确保在 DOM 渲染完成后执行，
// onMounted 是 Vue 的生命周期钩子，会在组件（页面）挂载到 DOM 后执行，此时 Markdown 中的元素已经渲染完成，能确保选择器找到元素。
import { onMounted } from 'vue';
  // 页面挂载完成后执行（确保DOM已渲染）
  onMounted(() => {
    // ========================== 基础样式js ==========================
    const tabBtns = document.querySelectorAll(".tab-nav .btn");
    const tabContents = document.querySelectorAll(".tab-content .content");

    // 使用索引绑定
    tabBtns.forEach((btn, index) => {
      btn.addEventListener("click", function () {
        // 移除所有按钮和内容的active类
        tabBtns.forEach((btn) => btn.classList.remove("active"));
        tabContents.forEach((content) => content.classList.remove("active"));

        // 为当前按钮和对应内容添加active类
        btn.classList.add("active");
        tabContents[index].classList.add("active");
      });
    });

    // ========================== 选项卡样式js ==========================
    const tabItems = document.querySelectorAll(".tab-header .header-item");
    const tabPanes = document.querySelectorAll(".tab-pane .pane");

    // 使用索引绑定
    tabItems.forEach((item, index) => {
      item.addEventListener("click", function () {
        // 移除所有按钮和内容的active类
        tabItems.forEach((item) => item.classList.remove("active"));
        tabPanes.forEach((pane) => pane.classList.remove("active"));

        // 为当前按钮和对应内容添加active类
        item.classList.add("active");
        tabPanes[index].classList.add("active");
      });
    });
    // ========================== 卡片样式js ==========================
    const headerItems = document.querySelectorAll(".card-header .header-item");
    const cadrPanes = document.querySelectorAll(".card-pane .pane");

    // 使用索引绑定
    headerItems.forEach((item, index) => {
      item.addEventListener("click", function () {
        // 移除所有按钮和内容的active类
        headerItems.forEach((item) => item.classList.remove("active"));
        cadrPanes.forEach((pane) => pane.classList.remove("active"));

        // 为当前按钮和对应内容添加active类
        item.classList.add("active");
        cadrPanes[index].classList.add("active");
      });
    });
  });
</script>

::: code-group

```html
<div class="card">
  <div class="wrap">
    <div class="card-header">
      <div class="header-item active">tab1</div>
      <div class="header-item">tab2</div>
      <div class="header-item">tab3</div>
      <div class="header-item">tab4</div>
    </div>
    <div class="card-pane">
      <div class="pane active">这是 tab1 的内容</div>
      <div class="pane">这是 tab2 的内容</div>
      <div class="pane">这是 tab3 的内容</div>
      <div class="pane">这是 tab4 的内容</div>
    </div>
  </div>
</div>
```

```css
.card {
  background-color: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  padding: 20px;
}
.card .wrap {
  border-radius: 4px;
  border: 1px solid #ddd;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.12), 0 0 6px 0 rgba(0, 0, 0, 0.04);
}
.card .card-header {
  background-color: #f5f7fa;
  display: flex;
  border-bottom: 1px solid #ddd;
}
.card .card-header .header-item {
  padding: 10px 20px;
  cursor: pointer;
  color: #909399;
}
.card .card-header .header-item:hover {
  color: #1890ff;
}
.card .card-header .header-item.active {
  color: #1890ff;
  background-color: #fff;
  border-left: 1px solid #e4e7ed;
  border-right: 1px solid #e4e7ed;
  border-bottom: 1px solid #fff;
  margin-bottom: -1px;
}
.card .card-header .header-item:first-child.active {
  border-left: none;
}
.card .card-pane {
  padding: 20px;
  font-size: 16px;
}
.card .card-pane .pane {
  display: none;
}
.card .card-pane .pane.active {
  display: block;
}
```

```js
const headerItems = document.querySelectorAll(".card-header .header-item");
const cadrPanes = document.querySelectorAll(".card-pane .pane");

// 使用索引绑定
headerItems.forEach((item, index) => {
  item.addEventListener("click", function () {
    // 移除所有按钮和内容的active类
    headerItems.forEach((item) => item.classList.remove("active"));
    cadrPanes.forEach((pane) => pane.classList.remove("active"));

    // 为当前按钮和对应内容添加active类
    item.classList.add("active");
    cadrPanes[index].classList.add("active");
  });
});
```

:::
