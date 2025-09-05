# Carousel 轮播

在有限空间内，循环播放同一类型的图片、文字等内容

<div class="slider">
  <div class="slider-wrap">
    <div class="slider-wrap-item">1</div>
    <div class="slider-wrap-item">2</div>
    <div class="slider-wrap-item">3</div>
  </div>
  <button class="prev">《</button>
  <button class="next">》</button>
</div>

<style>
.slider {
  /* width: 400px; */
  height: 200px;
  border: 1px solid red;
  margin: 0 auto;
  position: relative;
  overflow: hidden;
}
.slider .slider-wrap {
  width: 100%;
  height: 100%;
  display: flex;
}
.slider-wrap-item {
  width: 100%;
  flex-shrink: 0; /*禁止缩放*/
  background-color: #ddd;
}
.slider .prev,
.slider .next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  color: #fff;
  background-color: rgba(0, 0, 0, 0.5);
  border: none;
  padding: 5px;
}
.slider .prev {
  left: 10px;
}
.slider .next {
  right: 10px;
}
</style>

<script setup>
// VitePress 支持在 Markdown 中直接使用 Vue 的组合式 API，通过 <script setup> 编写脚本，确保在 DOM 渲染完成后执行，
// onMounted 是 Vue 的生命周期钩子，会在组件（页面）挂载到 DOM 后执行，此时 Markdown 中的元素已经渲染完成，能确保选择器找到元素。
import { onMounted } from 'vue';
  // 页面挂载完成后执行（确保DOM已渲染）
  onMounted(() => {
   const wrap = document.querySelector(".slider-wrap"); //容器
      const wrapItems = document.querySelectorAll(".slider-wrap-item"); //轮播项
      const prevBtn = document.querySelector(".prev"); //上一页按钮
      const nextBtn = document.querySelector(".next"); //下一页按钮

      let timer = null;
      let currentIndex = 0;
      let totalItem = wrapItems.length;
      // let 和 const 声明变量需要先声明在使用，否则会出现暂时性死区，wrapItems 应该写在前面，totalItem 再去使用

      //   上一张(计算上一张的索引赋值给 currentIndex 展示 currentIndex 同时自动播放)
      function prevItem() {
        currentIndex = (currentIndex - 1 + totalItem) % totalItem; // 计算上一张索引，取余避免负数
        showItem(currentIndex);
        autoPlay();
      }

      //   下一张
      function nextItem() {
        currentIndex = (currentIndex + 1) % totalItem;
        showItem(currentIndex);
        autoPlay();
      }

      //    显示当前
      function showItem(curIndex) {
        const offset = curIndex * 100; //计算偏移量
        wrap.style.transform = `translateX(${-offset}%)`;
      }

      //   自动播放
      function autoPlay() {
        if (timer) {
          clearInterval(timer);
        }
        timer = setInterval(() => {
          nextItem();
        }, 5000);
      }

      prevBtn.addEventListener("click", () => prevItem());
      nextBtn.addEventListener("click", () => nextItem());

      autoPlay();
  });
</script>

::: code-group

```html
<div class="slider">
  <div class="slider-wrap">
    <div class="slider-wrap-item">1</div>
    <div class="slider-wrap-item">2</div>
    <div class="slider-wrap-item">3</div>
  </div>
  <button class="prev">《</button>
  <button class="next">》</button>
</div>
```

```css
.slider {
  width: 400px;
  height: 300px;
  border: 1px solid red;
  margin: 0 auto;
  position: relative;
  overflow: hidden;
}
.slider-wrap {
  width: 100%;
  height: 100%;
  display: flex;
}
.slider-wrap-item {
  width: 100%;
  flex-shrink: 0; /*禁止缩放*/
  background-color: #ddd;
}
.prev,
.next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  color: #fff;
  background-color: rgba(0, 0, 0, 0.5);
  border: none;
  padding: 5px;
}
.prev {
  left: 10px;
}
.next {
  right: 10px;
}
```

```js
const wrap = document.querySelector(".slider-wrap"); //容器
const wrapItems = document.querySelectorAll(".slider-wrap-item"); //轮播项
const prevBtn = document.querySelector(".prev"); //上一页按钮
const nextBtn = document.querySelector(".next"); //下一页按钮

let timer = null;
let currentIndex = 0;
let totalItem = wrapItems.length;
// let 和 const 声明变量需要先声明在使用，否则会出现暂时性死区，wrapItems 应该写在前面，totalItem 再去使用

//   上一张(计算上一张的索引赋值给 currentIndex 展示 currentIndex 同时自动播放)
function prevItem() {
  currentIndex = (currentIndex - 1 + totalItem) % totalItem; // 计算上一张索引，取余避免负数
  showItem(currentIndex);
  autoPlay();
}

//   下一张
function nextItem() {
  currentIndex = (currentIndex + 1) % totalItem;
  showItem(currentIndex);
  autoPlay();
}

//    显示当前
function showItem(curIndex) {
  const offset = curIndex * 100; //计算偏移量
  wrap.style.transform = `translateX(${-offset}%)`;
}

//   自动播放
function autoPlay() {
  if (timer) {
    clearInterval(timer);
  }
  timer = setInterval(() => {
    nextItem();
  }, 5000);
}

prevBtn.addEventListener("click", () => prevItem());
nextBtn.addEventListener("click", () => nextItem());

autoPlay();
```

:::
