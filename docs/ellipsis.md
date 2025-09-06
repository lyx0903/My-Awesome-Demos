# Ellipsis 超出显示省略号

## 单行文本省略

<div class="ellipsis">
  这是一段单行显示的文本，超出容器宽度时会自动显示省略号。4269平方公里，习近平关切这个绿色国宝这只猴子，为什么诞生在西湖边
</div>

::: code-group

```html
<div class="ellipsis">
  这是一段单行显示的文本，超出容器宽度时会自动显示省略号。4269平方公里，习近平关切这个绿色国宝这只猴子，为什么诞生在西湖边
</div>
```

```css
.ellipsis {
  white-space: nowrap; /* 禁止换行 */
  overflow: hidden; /* 隐藏超出内容 */
  text-overflow: ellipsis; /* 显示省略号 */
  width: 100%; /* 或指定固定宽度 */
}
```

:::

## 多行文本省略

<div class="ellipsis-multiline">
  这是一段多行显示的文本，超出容器宽度时会自动显示省略号。这是一段多行显示的文本，超出容器宽度时会自动显示省略号。这是一段多行显示的文本，超出容器宽度时会自动显示省略号。这是一段多行显示的文本，超出容器宽度时会自动显示省略号。这是一段多行显示的文本，超出容器宽度时会自动显示省略号。
</div>

<style>
  /* 单行文本超出省略 */
.ellipsis {
  white-space: nowrap; /* 禁止换行 */
  overflow: hidden; /* 隐藏超出内容 */
  text-overflow: ellipsis; /* 显示省略号 */
  width: 100%; /* 或指定固定宽度 */
}
/* 多行文本超出省略（主要兼容webkit内核浏览器） */
.ellipsis-multiline {
  display: -webkit-box; /* 将元素设置为弹性盒子模型（WebKit内核浏览器专用）用于配合下面的属性实现多行文本的垂直排列和截断*/
  -webkit-line-clamp: 2; /* 限制显示的行数，需要配合-webkit-box使用 */
  -webkit-box-orient: vertical; /* 设置弹性盒子内的子元素（文本内容）垂直排列，必须与display: -webkit-box配合使用，否则无法生效 */
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>

::: code-group

```html
<div class="ellipsis-multiline">
  这是一段多行显示的文本，超出容器宽度时会自动显示省略号。这是一段多行显示的文本，超出容器宽度时会自动显示省略号。这是一段多行显示的文本，超出容器宽度时会自动显示省略号。这是一段多行显示的文本，超出容器宽度时会自动显示省略号。这是一段多行显示的文本，超出容器宽度时会自动显示省略号。
</div>
```

```css
.ellipsis-multiline {
  display: -webkit-box; /* 将元素设置为弹性盒子模型（WebKit内核浏览器专用）用于配合下面的属性实现多行文本的垂直排列和截断*/
  -webkit-line-clamp: 2; /* 限制显示的行数，需要配合-webkit-box使用 */
  -webkit-box-orient: vertical; /* 设置弹性盒子内的子元素（文本内容）垂直排列，必须与display: -webkit-box配合使用，否则无法生效 */
  overflow: hidden;
  text-overflow: ellipsis;
}
```

:::
