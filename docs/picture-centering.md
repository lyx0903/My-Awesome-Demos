---
outline: deep
---

<style>
.wrap{
  display: flex;
  gap: 20px;
}
.flex-wrapper {
  width: 200px;
  height: 200px;
  display: flex;
  align-items: center; /* 垂直居中 */
  justify-content: center; /* 水平居中 */
  border: 1px solid #ddd;
}
.flex-wrapper img {
  max-width: 100%;
  max-height: 100%;
}

.position-wrapper {
  width: 200px;
  height: 200px;
  position: relative;
  border: 1px solid #ddd;
}
.position-wrapper img {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-width: 100%;
  max-height: 100%;
}

.line-height-wrapper {
  width: 200px;
  height: 200px;
  line-height: 200px;
  text-align: center;
  border: 1px solid #ddd;
  overflow: hidden;
}

.line-height-wrapper img {
  vertical-align: middle;
  max-width: 100%;
  max-height: 100%;
  display: inline;
}

.cont{
  display:table;
  border-spacing: 20px 20px; /* 水平间距0，垂直间距10px */
  border-collapse: separate; /* 必须设置 */
}
.table-cell-wrapper {
  display: table-cell;
  vertical-align: middle;
  text-align: center;
  height: 200px;
  width: 200px;
  border: 1px solid #ddd;
}
.table-cell-wrapper img {
  max-width: 100%;
  max-height: 100%;
  display: inline;
}
</style>

# 图片垂直水平居中

## flex 实现（推荐）

<div class="wrap">
  <div class="flex-wrapper">
    <img src="/17521341556509.jpg" alt="" />
  </div>
  <div class="flex-wrapper">
    <img src="/17524587917005.jpg" alt="" />
  </div>
</div>

::: code-group

```html
<div class="flex-wrapper">
  <img src="/17521341556509.jpg" alt="" />
</div>
<div class="flex-wrapper">
  <img src="/17524587917005.jpg" alt="" />
</div>
```

```css
.flex-wrapper {
  width: 200px;
  height: 200px;
  display: flex;
  align-items: center; /* 垂直居中 */
  justify-content: center; /* 水平居中 */
  border: 1px solid #ddd;
}
.flex-wrapper img {
  max-width: 100%;
  max-height: 100%;
}
```

:::

## 绝对定位实现（推荐）

<div class="wrap">
 <div class="position-wrapper">
    <img src="/17521341556509.jpg" alt="" />
  </div>
  <div class="position-wrapper">
    <img src="/17524587917005.jpg" alt="" />
  </div>
</div>

::: code-group

```html
<div class="position-wrapper">
  <img src="/17521341556509.jpg" alt="" />
</div>
<div class="position-wrapper">
  <img src="/17524587917005.jpg" alt="" />
</div>
```

```css
.position-wrapper {
  width: 400px;
  height: 400px;
  position: relative;
  border: 1px solid #ddd;
}
.position-wrapper img {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-width: 100%;
  max-height: 100%;
}
```

:::

## line-height 实现（会有空白间隙）

<div class="wrap">
  <div class="line-height-wrapper">
    <img src="/17521341556509.jpg" alt="" />
  </div>
  <div class="line-height-wrapper">
    <img src="/17524587917005.jpg" alt="" />
  </div>
</div>

::: code-group

```html
<div class="line-height-wrapper">
  <img src="/17521341556509.jpg" alt="" />
</div>
<div class="line-height-wrapper">
  <img src="/17524587917005.jpg" alt="" />
</div>
```

```css
.line-height-wrapper {
  width: 200px;
  height: 200px;
  line-height: 200px;
  text-align: center;
  border: 1px solid #ddd;
  overflow: hidden;
}

.line-height-wrapper img {
  vertical-align: middle;
  max-width: 100%;
  max-height: 100%;
}
```

:::

::: tip
系统会默认设置为 display:block ;如果没有居中，需要给子元素设置 display: inline;
:::

## table-cell 实现（会有空白间隙）

<div class="cont">
  <div class="table-cell-wrapper">
    <img src="/17521341556509.jpg" alt="" />
  </div>
  <div class="table-cell-wrapper">
    <img src="/17524587917005.jpg" alt="" />
  </div>
</div>

::: code-group

```html
<div class="table-cell-wrapper">
  <img src="/17521341556509.jpg" alt="" />
</div>
<div class="table-cell-wrapper">
  <img src="/17524587917005.jpg" alt="" />
</div>
```

```css
.table-cell-wrapper {
  display: table-cell;
  vertical-align: middle;
  text-align: center;
  height: 200px;
  width: 200px;
  border: 1px solid #ddd;
}

.table-cell-wrapper img {
  max-width: 100%;
  max-height: 100%;
}
```

:::

