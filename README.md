<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/badge/Lumina-Components-8B5CF6?style=for-the-badge&logo=react&logoColor=white">
  <img alt="Lumina Components" src="https://img.shields.io/badge/Lumina-Components-8B5CF6?style=for-the-badge&logo=react&logoColor=white">
</picture>

<h1 align="center">✨ Lumina Components</h1>

<p align="center">
  <strong>A modern, accessible, and feature-rich React component library.</strong>
  <br>
  Beautiful UI primitives built with <a href="https://react.dev">React 19</a>, <a href="https://www.typescriptlang.org">TypeScript</a>, and <a href="https://cva.style">class-variance-authority</a>.
</p>

<p align="center">
  <a href="#-components">Components</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-documentation">Documentation</a> •
  <a href="#-development">Development</a> •
  <a href="#-testing">Testing</a> •
  <a href="#-contributing">Contributing</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5.9">
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" alt="Vite 7">
  <img src="https://img.shields.io/badge/Storybook-10-FF4785?logo=storybook&logoColor=white" alt="Storybook 10">
  <img src="https://img.shields.io/badge/Vitest-4-6E9F18?logo=vitest&logoColor=white" alt="Vitest 4">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License">
</p>

---

## ✨ Features

- **26 production-ready components** — everything from buttons to datepickers
- **Accessible by design** — full ARIA support, keyboard navigation, and screen-reader support
- **Dark mode ready** — works seamlessly with your existing theming strategy
- **Customizable styling** — SCSS Modules paired with a CVA-based variant system
- **TypeScript first** — fully typed, with comprehensive generics
- **Thoroughly tested** — unit and browser tests powered by Vitest and Playwright
- **Storybook documentation** — an interactive playground for every component
- **Tree-shakeable** — import only what you use
- **Minimal footprint** — no unnecessary runtime dependencies

## 🧩 Components

| Component | Description |
|---|---|
| **Accordion** | Collapsible content sections with smooth animations |
| **Avatar** | User avatar with image fallback and status indicators |
| **Badge** | Notification and status badges |
| **Breadcrumb** | Navigation trail with auto-collapse |
| **Button** | Multi-variant button (`primary`, `secondary`, `outline`, `ghost`, `danger`) with icon support |
| **Calendar** | Full-featured date calendar with multi-select |
| **Carousel** | Touch-enabled image and content carousel |
| **Checkbox** | Custom checkbox with indeterminate state |
| **DatePicker** | Date picker with calendar dropdown |
| **Drawer** | Slide-in panels for navigation and content |
| **IconButton** | Round icon button with tooltip integration |
| **Modal** | Accessible modal dialog with portal rendering |
| **MultiSelect** | Multi-value select with search and grouping |
| **Pagination** | Full-featured pagination with page-size control and jump-to-page |
| **ProgressBar** | Animated progress indicator |
| **Radio** | Radio button group |
| **Select** | Native-like select with custom styling |
| **Sidebar** | Navigation sidebar with collapsible items |
| **Skeleton** | Loading placeholder with shimmer effect |
| **Spinner** | Loading spinner with configurable size |
| **Textbox** | Input and textarea with validation states |
| **Timeline** | Vertical timeline with icons and statuses |
| **TimePicker** | Time selection with dropdown |
| **Toast** | Toast notification system with provider |
| **Toggle** | Toggle switch |
| **Tooltip** | Hover tooltip with positioning |

## 🚀 Getting Started

### Installation

```bash
npm install lumina-components
```

### Basic usage

```tsx
import { Button } from "lumina-components";

function App() {
  return (
    <Button variant="primary" size="medium" onClick={() => alert("Hello!")}>
      Click me
    </Button>
  );
}
```

### Import styles

Import the stylesheet once at your app's entry point:

```tsx
import "lumina-components/dist/lumina-components.css";
```

## 📚 Documentation

Interactive documentation is available via **Storybook**:

```bash
npm run storybook
```

This starts Storybook on `http://localhost:6006` with:

- A live component playground
- Accessibility reports via `@storybook/addon-a11y`
- Auto-generated docs via `@storybook/addon-docs`

## 🛠️ Development

### Prerequisites

- Node.js 18+
- npm 9+

### Setup

```bash
git clone https://github.com/Gokul652003/lumina-components.git
cd lumina-components
npm install
```

### Available scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production (TypeScript + Vite) |
| `npm run lint` | Run ESLint across the codebase |
| `npm run preview` | Preview the production build |
| `npm run storybook` | Start Storybook on port 6006 |
| `npm run build-storybook` | Build a static Storybook site |
| `npm test` | Run tests with Vitest |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with a coverage report |
| `npm run test:ui` | Run tests with the Vitest UI dashboard |

### Project structure

```
lumina-components/
├── src/
│   ├── components/
│   │   ├── button/          # Each component has its own folder
│   │   │   ├── button.tsx
│   │   │   ├── button.module.scss
│   │   │   ├── button.test.tsx
│   │   │   ├── button.stories.tsx
│   │   │   └── index.ts
│   │   ├── modal/
│   │   ├── pagination/
│   │   └── ...               # 26 components total
│   ├── App.tsx
│   └── index.ts              # Library entry point (barrel exports)
├── .storybook/                # Storybook configuration
├── vite.config.ts
└── tsconfig.json
```

### Creating a new component

Each component follows a consistent structure:

1. Create a folder under `src/components/<name>/`
2. Add the implementation (`<name>.tsx`)
3. Add styles (`<name>.module.scss`)
4. Write tests (`<name>.test.tsx`)
5. Create stories (`<name>.stories.tsx`)
6. Export from the component's `index.ts`
7. Re-export from `src/index.ts`

## 🧪 Testing

The library uses **Vitest** with **Playwright** for browser-based testing:

```bash
# Run all tests
npm test

# With coverage
npm run test:coverage

# Watch mode
npm run test:watch

# UI dashboard
npm run test:ui
```

Each component includes tests covering:

- Basic rendering and functionality
- Controlled and uncontrolled modes
- Keyboard navigation and ARIA attributes
- Edge cases (empty states, disabled states, etc.)
- Cross-browser compatibility (via Playwright)

## 🎨 Styling

Components use **SCSS Modules** together with **class-variance-authority (CVA)** for variant management:

```tsx
const buttonVariants = cva(styles.button, {
  variants: {
    variant: { primary: styles.primary, secondary: styles.secondary },
    size: { small: styles.small, medium: styles.medium, large: styles.large },
  },
});
```

Override styles as needed:

```tsx
<Button className="my-custom-class" style={{ backgroundColor: "red" }} />
```

### 🎨 Theming & overriding styles

The built CSS is fully tokenized using CSS custom properties, so you can theme or override any part of the library without touching the source. Every component references semantic tokens (like `--accent` or `--text-primary`) that you can redefine in plain CSS.

```css
/* app.css */
:root {
  --accent: #7C3AED;
  --accent-hover: #6D28D9;
  --surface-border: #E5E7EB;
  --text-primary: #111827;
}
```

Each token maps to a specific component part. For example, button colors live under `--button-*`, textbox colors under `--textbox-*`, and so on.

```css
:root {
  --button-primary-bg: #7C3AED;
  --button-primary-hover: #6D28D9;
  --textbox-border: #D1D5DB;
  --textbox-border-focus: #7C3AED;
}
```

Dark mode tokens can be overridden the same way under `[data-theme="dark"]`:

```css
[data-theme="dark"] {
  --accent: #A78BFA;
  --surface-bg: #111827;
  --surface-border: #374151;
}
```

> **Note:** CSS variables are case-sensitive and inherit, so overriding a token on `:root` affects every component in the tree unless you scope it to a subset of your app.

## ♿ Accessibility

All components follow WAI-ARIA guidelines:

- Proper `role`, `aria-*`, and semantic HTML
- Full keyboard navigation (Tab, Arrow keys, Enter, Escape, Space)
- Focus management for modals, drawers, and dropdowns
- Screen reader announcements for dynamic content

## 📋 Naming convention

Components are exported in PascalCase and used with camelCase props, for example:

```tsx
<Button variant="primary" />
```

## 🤝 Contributing

Contributions are welcome! Please see our [contributing guidelines](CONTRIBUTING.md).

1. Fork the repository
2. Create your feature branch (`git checkout -b feat/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feat/amazing-feature`)
5. Open a Pull Request

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

---

<p align="center">
  Built with ❤️ using <a href="https://react.dev">React</a>, <a href="https://www.typescriptlang.org">TypeScript</a>, and <a href="https://vite.dev">Vite</a>
  <br>
  <sub>Lumina Components — Illuminate your UI</sub>
</p>