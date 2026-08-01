# Smoky Button

[English](./README.md) | [简体中文](./README.zh-CN.md)

A WebGL-powered button with customizable, silk-like animated smoke.

![Smoky Button preview](./assets/preview.gif)

## Features

- Animated WebGL smoke rendered inside the button
- Klein blue, brown, and black color blending
- Responsive desktop and mobile layout
- Hover, active, focus, disabled, and reduced-motion states
- Standalone HTML demo and reusable React component
- No runtime dependency for the React renderer

## Standalone Demo

The repository root contains a static demo that can be deployed directly with GitHub Pages.

```text
index.html
style.css
script.js
```

For local preview, run `python -m http.server 8000` in the repository directory and open `http://localhost:8000`.

The standalone demo loads `fragment-canvas` from `esm.sh`, so an internet connection is required.

## React / 21st.dev

The reusable component is located in [`21st-dev`](./21st-dev/).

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

When using 21st.dev Studio, place `component.tsx`, `index.css`, and `demos/default.tsx` in their matching panels. The Studio loads `index.css` separately, so the component intentionally does not import it.

## Repository Structure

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

## Credits

Based on the original CodePen work by Tim Wilson. See [`LICENSE`](./LICENSE) for attribution and license details.

## License

MIT
