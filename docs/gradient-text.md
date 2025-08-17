---
outline: deep
---

<style>
.gradient-text{
  background: linear-gradient(to right, #ff8a00, #e52e71);  
  -webkit-background-clip: text;
  background-clip: text;      
  -webkit-text-fill-color: transparent;      
  display: inline-block;
}
</style>

# 渐变文字

渐变文字样式和代码如下：

<div class="gradient-text">我是渐变色的文字--使用 background-clip 和 text-fill-color</div>

::: code-group

```html
<div class="gradient-text">
  我是渐变色的文字--使用 background-clip 和 text-fill-color
</div>
```

```css
.gradient-text {
  /* 创建渐变背景 */
  background: linear-gradient(to right, #ff8a00, #e52e71);

  /* 将背景裁剪为文字形状 */
  -webkit-background-clip: text;
  background-clip: text;

  /* 使文字本身透明以显示背景 */
  -webkit-text-fill-color: transparent;
  text-fill-color: transparent;

  /* 兼容性设置 */
  display: inline-block; /* 确保渐变效果正确应用 */
}
```

:::
