# CardOrn 卡片装饰

<div class="box orn">
  <i class="lt"></i>
  <i class="lb"></i>
  <i class="rt"></i>
  <i class="rb"></i>
</div>

<style>
  .orn {
    position: relative;
  }
  .orn .lt,
  .orn .lb,
  .orn .rt,
  .orn .rb {
    width: 20px;
    height: 20px;
    background-color: pink;
    color: #fff;
    position: absolute;
  }
  .orn .lt {
    top: 0;
    left: 0;
  }
  .orn .lb {
    bottom: 0;
    left: 0;
  }
  .orn .rt {
    top: 0;
    right: 0;
  }
  .orn .rb {
    bottom: 0;
    right: 0;
  }
  .box{
    /* width: 500px; */
    height: 200px;
    border: #ddd 1px solid;
  }
</style>

::: code-group

```html
<div class="box orn">
  <i class="lt"></i>
  <i class="lb"></i>
  <i class="rt"></i>
  <i class="rb"></i>
</div>
```

```css
.orn {
  position: relative;
}
.orn .lt,
.orn .lb,
.orn .rt,
.orn .rb {
  width: 20px;
  height: 20px;
  background-color: pink;
  color: #fff;
  position: absolute;
}
.orn .lt {
  top: 0;
  left: 0;
}
.orn .lb {
  bottom: 0;
  left: 0;
}
.orn .rt {
  top: 0;
  right: 0;
}
.orn .rb {
  bottom: 0;
  right: 0;
}
.box {
  /* width: 500px; */
  height: 200px;
  border: #ddd 1px solid;
}
```

:::
