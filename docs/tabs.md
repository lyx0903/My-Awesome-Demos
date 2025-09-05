# Tabs 标签页

分隔内容上有关联但属于不同类别的数据集合。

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

<style>
.tab {
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 20px;
}
.tab .tab-nav {
  display: flex;
  border-bottom: 1px solid #ddd;
}
.tab .tab-nav .btn {
  padding: 10px 20px;
  cursor: pointer;
}
.tab .tab-nav .btn:hover {
  color: #1890ff;
}
.tab .tab-nav .btn.active {
  color: #1890ff;
  border-bottom: 1px solid #1890ff;
  margin-bottom: -1px; /* 解决边框不重叠问题 */
}
.tab .tab-content {
  padding: 20px 0;
  font-size: 16px;
}
.tab .tab-content .content {
  display: none;
}
.tab .tab-content .content.active {
  display: block;
}
</style>


<script setup>
// VitePress 支持在 Markdown 中直接使用 Vue 的组合式 API，通过 <script setup> 编写脚本，确保在 DOM 渲染完成后执行，
// onMounted 是 Vue 的生命周期钩子，会在组件（页面）挂载到 DOM 后执行，此时 Markdown 中的元素已经渲染完成，能确保选择器找到元素。
import { onMounted } from 'vue';
  // 页面挂载完成后执行（确保DOM已渲染）
  onMounted(() => {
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
</script>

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
