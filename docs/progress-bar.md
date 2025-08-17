---
outline: deep
---

<style>
  .progress {
  width: 500px;
  height: 30px;
  background-color: #f5f5f5;
}
.progress .bar {
  width: 60%;
  height: 100%;
  background-color: green;
  color: #ffffff;
  padding: 0 5px;
  box-sizing: border-box;
  display: flex;
  justify-content: end;
  align-items: center;
  min-width: 30px;
}
.progress .bar span {
  font-size: 14px;
}

.progress2 {
  width: 500px;
  height: 30px;
  background-color: #f5f5f5;
}
.progress2 .bar {
  text-align: right;
  width: 10%;
  height: 100%;
  background-color: green;
}
.progress2 .bar span {
  vertical-align: middle;
  color: #fff;
  text-shadow: 0px 0px 2px #000000;
  font-size: 14px;
  margin: 0 5px;
}
</style>

## 原生进度条

progress 标签直接实现

<progress value="70" max="100">70%</progress>

::: code-group

```html
<progress value="70" max="100">70%</progress>
```

:::

## flex 布局自定义进度条

flex 布局，需要设置最小值，不然文字会溢出

<div class="progress">
      <div class="bar"><span>7%</span></div>
    </div>

::: code-group

```html
<div class="progress">
  <div class="bar"><span>7%</span></div>
</div>
```

```css
.progress {
  width: 500px;
  height: 30px;
  background-color: #f5f5f5;
}
.progress .bar {
  width: 60%;
  height: 100%;
  background-color: green;
  color: #ffffff;
  padding: 0 5px;
  box-sizing: border-box;
  display: flex;
  justify-content: end;
  align-items: center;
  min-width: 30px;
}
.progress .bar span {
  font-size: 14px;
}
```

:::

## 定位实现自定义进度条

::: warning
百分比文字需要设置阴影，避免百分比很小时文字看不清
:::

 <div class="progress2">
      <div class="bar"><span>70%</span></div>
    </div>

::: code-group

```html
<div class="progress2">
  <div class="bar"><span>70%</span></div>
</div>
```

```css
.progress2 {
  width: 500px;
  height: 30px;
  background-color: #f5f5f5;
}
.progress2 .bar {
  text-align: right;
  width: 10%;
  height: 100%;
  background-color: green;
}
.progress2 .bar span {
  vertical-align: middle;
  color: #fff;
  text-shadow: 0px 0px 2px #000000;
  font-size: 14px;
  margin: 0 5px;
}
```

:::
