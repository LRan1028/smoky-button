# Smoky Button

[English](./README.md) | [简体中文](./README.zh-CN.md)

一个使用 WebGL 实现、支持自定义丝绸质感动态烟雾的按钮组件。

![Smoky Button 预览](./assets/preview.gif)

## 特性

- 在按钮内部渲染动态 WebGL 烟雾
- 克莱因蓝、棕色和黑色自然混合
- 适配桌面端与移动端布局
- 支持悬停、按下、键盘焦点、禁用和减少动态效果状态
- 同时提供原生 HTML 演示和可复用 React 组件
- React 渲染器没有额外运行时依赖

## 静态演示

仓库根目录包含一个可直接部署到 GitHub Pages 的静态演示：

```text
index.html
style.css
script.js
```

在仓库目录运行 `python -m http.server 8000`，然后打开 `http://localhost:8000` 即可本地预览。

静态演示会从 `esm.sh` 加载 `fragment-canvas`，因此运行时需要网络连接。

## React / 21st.dev

可复用组件位于 [`21st-dev`](./21st-dev/) 目录。

```tsx
import SmokyButton from "@/components/ui/component";

export default function Example() {
  return (
    <SmokyButton
      colors={{
        primary: "#002FA7",
        secondary: "#5C331F",
        shadow: "#050506",
      }}
      speed={1}
      status="ready"
    >
      Smoky Button
    </SmokyButton>
  );
}
```

在 21st.dev Studio 中，请分别将 `component.tsx`、`index.css` 和 `demos/default.tsx` 放入对应面板。Studio 会单独加载 `index.css`，因此组件文件不会主动导入它。

## 仓库结构

```text
.
|-- assets/
|   `-- preview.gif
|-- 21st-dev/
|   |-- demos/default.tsx
|   |-- component.tsx
|   `-- index.css
|-- index.html
|-- script.js
|-- style.css
|-- LICENSE
|-- README.md
`-- README.zh-CN.md
```

## 致谢

本项目基于 Tim Wilson 发布在 CodePen 上的原始作品修改。署名与许可证详情请查看 [`LICENSE`](./LICENSE)。

## 许可证

MIT
