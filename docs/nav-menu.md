# NavMenu 导航菜单

为网站提供导航功能的菜单。

## 二级菜单显隐

### css 实现

<nav  class='css-menu'>
  <!-- 导航容器 -->
  <div class="nav-container">
    <!-- 普通导航 -->
    <div class="nav-item"><a href="#" class="nav-link">首页</a></div>
    <!-- 带二级菜单的导航 -->
    <div class="nav-item">
      <a href="#" class="nav-link">产品</a>
      <!-- 二级菜单容器 -->
      <div class="submenu">
        <div class="submenu-item">
          <a href="#" class="submenu-link">产品一</a>
        </div>
        <div class="submenu-item">
          <a href="#" class="submenu-link">产品二</a>
        </div>
        <div class="submenu-item">
          <a href="#" class="submenu-link">产品三</a>
        </div>
      </div>
    </div>
    <!-- 普通导航 -->
    <div class="nav-item">
      <a href="#" class="nav-link">联系我们</a>
    </div>
  </div>
</nav>

<style>
 /* 导航栏容器样式 */
  .css-menu {
    background-color: #2c3e50;
    padding: 0 20px;
  }
  /* 导航项容器：使用flex布局使菜单项横向排列 */
  .nav-container {
    display: flex;
  }
  /* 主菜单项样式：相对定位用于二级菜单的绝对定位参考 */
  .nav-item {
    position: relative;
  }
  /* 主菜单链接样式：设置显示方式和交互效果 */
  .nav-link {
    color: white !important;
    text-decoration: none  !important; /* 去除下划线 */
    padding: 15px 20px;
    display: block; /* 转为块级元素，使点击区域充满整个菜单项 */
    transition: background-color 0.3s; /* 背景色变化的过渡动画 */
  }
  /* 主菜单链接 hover 效果：鼠标悬停时改变背景色 */
  .nav-link:hover {
    background-color: #34495e;
  }
  /* 二级菜单容器样式：绝对定位在主菜单下方 */
  .submenu {
    position: absolute;
    top: 100%; /* 顶部与主菜单底部对齐 */
    left: 0; /* 左侧与主菜单左侧对齐 */
    background-color: white;
    min-width: 200px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    border-radius: 0 0 4px 4px;
    z-index:9;

    /* 默认隐藏二级菜单 */
    opacity: 0;
    visibility: hidden; /* 不可见，且不占据空间 */
    transform: translateY(10px); /* 稍微下移，为动画做准备 */

    /* 过渡动画 */
    transition: opacity 0.3s, visibility 0.3s, transform 0.3s;
  }

  /* 鼠标悬停主菜单项时显示二级菜单 */
  .nav-item:hover .submenu {
    opacity: 1;
    visibility: visible;
    transform: translateY(0); /* 回到正常位置 */
  }

  /* 二级菜单链接样式 */
  .submenu-link {
    display: block;
    color: #333 !important;
    text-decoration: none !important;
    padding: 10px 20px;
    transition: background-color 0.2s;
  }
  .submenu-link:hover {
    background-color: #f5f5f5;
  }
</style>

::: code-group

```html
<nav>
  <!-- 导航容器 -->
  <div class="nav-container">
    <!-- 普通导航 -->
    <div class="nav-item"><a href="#" class="nav-link">首页</a></div>
    <!-- 带二级菜单的导航 -->
    <div class="nav-item">
      <a href="#" class="nav-link">产品</a>
      <!-- 二级菜单容器 -->
      <div class="submenu">
        <div class="submenu-item">
          <a href="#" class="submenu-link">产品一</a>
        </div>
        <div class="submenu-item">
          <a href="#" class="submenu-link">产品二</a>
        </div>
        <div class="submenu-item">
          <a href="#" class="submenu-link">产品三</a>
        </div>
      </div>
    </div>
    <!-- 普通导航 -->
    <div class="nav-item">
      <a href="#" class="nav-link">联系我们</a>
    </div>
  </div>
</nav>
```

```css
/* 导航栏容器样式 */
nav {
  background-color: #2c3e50;
  padding: 0 20px;
}
/* 导航项容器：使用flex布局使菜单项横向排列 */
.nav-container {
  display: flex;
}
/* 主菜单项样式：相对定位用于二级菜单的绝对定位参考 */
.nav-item {
  position: relative;
  /* margin-right: 20px; */
}
/* 主菜单链接样式：设置显示方式和交互效果 */
.nav-link {
  color: white;
  text-decoration: none; /* 去除下划线 */
  padding: 15px 20px;
  display: block; /* 转为块级元素，使点击区域充满整个菜单项 */
  transition: background-color 0.3s; /* 背景色变化的过渡动画 */
}
/* 主菜单链接 hover 效果：鼠标悬停时改变背景色 */
.nav-link:hover {
  background-color: #34495e;
}
/* 二级菜单容器样式：绝对定位在主菜单下方 */
.submenu {
  position: absolute;
  top: 100%; /* 顶部与主菜单底部对齐 */
  left: 0; /* 左侧与主菜单左侧对齐 */
  background-color: white;
  min-width: 200px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border-radius: 0 0 4px 4px;
  z-index: 9;

  /* 默认隐藏二级菜单 */
  opacity: 0;
  visibility: hidden; /* 不可见，且不占据空间 */
  transform: translateY(10px); /* 稍微下移，为动画做准备 */

  /* 过渡动画 */
  transition: opacity 0.3s, visibility 0.3s, transform 0.3s;
}

/* 鼠标悬停主菜单项时显示二级菜单 */
.nav-item:hover .submenu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0); /* 回到正常位置 */
}

/* 二级菜单链接样式 */
.submenu-link {
  display: block;
  color: #333;
  text-decoration: none;
  padding: 10px 20px;
  transition: background-color 0.2s;
}
.submenu-link:hover {
  background-color: #f5f5f5;
}
```

:::

### js 实现

<nav class='js-menu'>
  <!-- 导航容器 -->
  <div class="nav-container">
    <!-- 普通导航 -->
    <div class="nav-item"><a href="#" class="nav-link">首页</a></div>
    <!-- 带二级菜单的导航 -->
    <div class="nav-item">
      <a href="#" class="nav-link">产品</a>
      <!-- 二级菜单容器 -->
      <div class="js-submenu">
        <div class="js-submenu-item">
          <a href="#" class="js-submenu-link">产品一</a>
        </div>
        <div class="js-submenu-item">
          <a href="#" class="js-submenu-link">产品二</a>
        </div>
        <div class="js-submenu-item">
          <a href="#" class="js-submenu-link">产品三</a>
        </div>
      </div>
    </div>
    <div class="nav-item">
      <a href="#" class="nav-link">产品2</a>
      <!-- 二级菜单容器 -->
      <div class="js-submenu">
        <div class="js-submenu-item">
          <a href="#" class="js-submenu-link">一</a>
        </div>
        <div class="js-submenu-item">
          <a href="#" class="js-submenu-link">二</a>
        </div>
        <div class="js-submenu-item">
          <a href="#" class="js-submenu-link">三</a>
        </div>
      </div>
    </div>
    <!-- 普通导航 -->
    <div class="nav-item">
      <a href="#" class="nav-link">联系我们</a>
    </div>
  </div>
</nav>

<style>
    
  /* 导航栏容器样式 */
  .js-menu {
    background-color: #2c3e50;
    padding: 0 20px;
  }
  /* 导航项容器：使用flex布局使菜单项横向排列 */
  .nav-container {
    display: flex;
  }
  /* 主菜单项样式：相对定位用于二级菜单的绝对定位参考 */
  .nav-item {
    position: relative;
  }
  /* 主菜单链接样式：设置显示方式和交互效果 */
  .nav-link {
    color: white;
    text-decoration: none; /* 去除下划线 */
    padding: 15px 20px;
    display: block; /* 转为块级元素，使点击区域充满整个菜单项 */
    transition: background-color 0.3s; /* 背景色变化的过渡动画 */
  }
  /* 主菜单链接 hover 效果：鼠标悬停时改变背景色 */
  .nav-link:hover {
    background-color: #34495e;
  }
  /* 二级菜单容器样式：绝对定位在主菜单下方 */
  .js-submenu {
    position: absolute;
    top: 100%; /* 顶部与主菜单底部对齐 */
    left: 0; /* 左侧与主菜单左侧对齐 */
    background-color: white;
    min-width: 200px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    border-radius: 0 0 4px 4px;
    z-index:9;

    /* 默认隐藏二级菜单 */
    opacity: 0;
    visibility: hidden; /* 不可见，且不占据空间 */
    transform: translateY(10px); /* 稍微下移，为动画做准备 */

    /* 过渡动画 不透明度、可见性、位移 0.3秒动画 */
    transition: opacity 0.3s, visibility 0.3s, transform 0.3s;
  }

  /* 显示子菜单的类 */
  .js-submenu.show {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  /* 二级菜单链接样式 */
  .js-submenu-link {
    display: block;
    color: #333 !important;
    text-decoration: none !important;
    padding: 10px 20px;
    transition: background-color 0.2s;
  }
  .js-submenu-link:hover {
    background-color: #f5f5f5;
  }
</style>

<script setup>
import { onMounted } from 'vue';
  // 页面挂载完成后执行（确保DOM已渲染）
  onMounted(() => {
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach((item) => {
      const submenu = item.querySelector(".js-submenu");
      if (submenu) {
        item.addEventListener("mouseenter", () => {
          submenu.classList.add("show");
        });
        item.addEventListener("mouseleave", () => {
          submenu.classList.remove("show");
        });
      }
    });
  });
</script>

::: code-group

```html
<nav>
  <!-- 导航容器 -->
  <div class="nav-container">
    <!-- 普通导航 -->
    <div class="nav-item"><a href="#" class="nav-link">首页</a></div>
    <!-- 带二级菜单的导航 -->
    <div class="nav-item">
      <a href="#" class="nav-link">产品</a>
      <!-- 二级菜单容器 -->
      <div class="submenu">
        <div class="submenu-item">
          <a href="#" class="submenu-link">产品一</a>
        </div>
        <div class="submenu-item">
          <a href="#" class="submenu-link">产品二</a>
        </div>
        <div class="submenu-item">
          <a href="#" class="submenu-link">产品三</a>
        </div>
      </div>
    </div>

    <div class="nav-item">
      <a href="#" class="nav-link">产品2</a>
      <!-- 二级菜单容器 -->
      <div class="submenu">
        <div class="submenu-item">
          <a href="#" class="submenu-link">一</a>
        </div>
        <div class="submenu-item">
          <a href="#" class="submenu-link">二</a>
        </div>
        <div class="submenu-item">
          <a href="#" class="submenu-link">三</a>
        </div>
      </div>
    </div>
    <!-- 普通导航 -->
    <div class="nav-item">
      <a href="#" class="nav-link">联系我们</a>
    </div>
  </div>
</nav>
```

```css
/* 导航栏容器样式 */
nav {
  background-color: #2c3e50;
  padding: 0 20px;
}
/* 导航项容器：使用flex布局使菜单项横向排列 */
.nav-container {
  display: flex;
}
/* 主菜单项样式：相对定位用于二级菜单的绝对定位参考 */
.nav-item {
  position: relative;
}
/* 主菜单链接样式：设置显示方式和交互效果 */
.nav-link {
  color: white;
  text-decoration: none; /* 去除下划线 */
  padding: 15px 20px;
  display: block; /* 转为块级元素，使点击区域充满整个菜单项 */
  transition: background-color 0.3s; /* 背景色变化的过渡动画 */
}
/* 主菜单链接 hover 效果：鼠标悬停时改变背景色 */
.nav-link:hover {
  background-color: #34495e;
}
/* 二级菜单容器样式：绝对定位在主菜单下方 */
.submenu {
  position: absolute;
  top: 100%; /* 顶部与主菜单底部对齐 */
  left: 0; /* 左侧与主菜单左侧对齐 */
  background-color: white;
  min-width: 200px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border-radius: 0 0 4px 4px;
  z-index：9；
  /* 默认隐藏二级菜单 */
  opacity: 0;
  visibility: hidden; /* 不可见，且不占据空间 */
  transform: translateY(10px); /* 稍微下移，为动画做准备 */

  /* 过渡动画 不透明度、可见性、位移 0.3秒动画 */
  transition: opacity 0.3s, visibility 0.3s, transform 0.3s;
}

/* 显示子菜单的类 */
.submenu.show {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

/* 二级菜单链接样式 */
.submenu-link {
  display: block;
  color: #333;
  text-decoration: none;
  padding: 10px 20px;
  transition: background-color 0.2s;
}
.submenu-link:hover {
  background-color: #f5f5f5;
}
```

```js
document.addEventListener("DOMContentLoaded", () => {
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach((item) => {
    const submenu = item.querySelector(".submenu");
    if (submenu) {
      item.addEventListener("mouseenter", () => {
        submenu.classList.add("show");
      });
      item.addEventListener("mouseleave", () => {
        submenu.classList.remove("show");
      });
    }
  });
});
```

:::
