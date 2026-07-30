<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/badge/Lumina-Components-8B5CF6?style=for-the-badge&logo=react&logoColor=white">
  <img alt="Lumina Components" src="https://img.shields.io/badge/Lumina-Components-8B5CF6?style=for-the-badge&logo=react&logoColor=white">
</picture>

<h1 align="center">✨ Lumina Components</h1>

<p align="center">
  <strong>A modern, accessible, and feature-rich React component library.</strong>
  <br>
  Beautiful UI primitives built with <a href="https://react.dev">React 19</a>, <a href="https://www.typescriptlang.org">TypeScript</a>, and <a href="https://class-variance-authority.com">CVA</a>.
</p>

<p align="center">
  <a href="#-components">Components</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-documentation">Documentation</a> •
  <a href="#-development">Development</a> •
  <a href="#-testing">Testing</a>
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
- **Accessible by design** — full ARIA support, keyboard navigation, and screen reader friendly
- **Dark mode ready** — works seamlessly with your theming strategy
- **Customizable styling** — SCSS Modules + CVA variant system
- **TypeScript first** — fully typed with comprehensive generics
- **Tested thoroughly** — unit + browser tests with Vitest and Playwright
- **Storybook documentation** — interactive playground for every component
- **Tree-shakeable** — import only what you need
- **No external runtime dependencies** — lightweight and fast

## 🧩 Components

| Component | Description |
|-----------|-------------|
| **Accordion** | Collapsible content sections with smooth animations |
| **Avatar** | User avatar with image fallback and status indicators |
| **Badge** | Notification and status badges |
| **Breadcrumb** | Navigation trail with auto-collapse |
| **Button** | Multi-variant button (`primary`, `secondary`, `outline`, `ghost`, `danger`) with icon support |
| **Calendar** | Full-featured date calendar with multi-select |
| **Carousel** | Touch-enabled image/content carousel |
| **Checkbox** | Custom checkbox with indeterminate state |
| **DatePicker** | Date picker with calendar dropdown |
| **Drawer** | Slide-in panels for navigation and content |
| **IconButton** | Round icon button with tooltip integration |
| **Modal** | Accessible modal dialog with portal rendering |
| **MultiSelect** | Multi-value select with search and grouping |
| **Pagination** | Full-featured pagination with Ant Design + Material UI features |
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

```tsx
// At your app's entry point
import "lumina-components/dist/style.css";
```

## 📚 Documentation

Interactive documentation is available via **Storybook**:

```bash
npm run storybook
```

This starts Storybook on `http://localhost:6006` with:
- Live component playground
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
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production (TypeScript + Vite) |
| `npm run lint` | Run ESLint across the codebase |
| `npm run preview` | Preview production build |
| `npm run storybook` | Start Storybook on port 6006 |
| `npm run build-storybook` | Build static Storybook site |
| `npm test` | Run tests (Vitest) |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run test:ui` | Run tests with Vitest UI dashboard |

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
│   │   └── ... (26 components)
│   ├── App.tsx
│   └── index.ts             # Library entry point (barrel exports)
├── .storybook/              # Storybook configuration
├── vite.config.ts
└── tsconfig.json
```

### Creating a new component

Each component follows a consistent structure:

1. Create a folder under `src/components/<name>/
2. Add the component implementation (`<name>.tsx`)
3. Add styles (`<name>.module.scss`)
4. Write tests (`<name>.test.tsx`)
5. Create stories (`<name>.stories.tsx`)
6. Export from `index.ts`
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

Each component includes tests for:
- Basic rendering and functionality
- Controlled and uncontrolled modes
- Keyboard navigation and ARIA attributes
- Edge cases (empty states, disabled states, etc.)
- Browser compatibility (via Playwright)

## 🎨 Styling

Components use **SCSS Modules** with **class-variance-authority** (CVA) for variant management:

```tsx
const buttonVariants = cva(styles.button, {
  variants: {
    variant: { primary: styles.primary, secondary: styles.secondary },
    size: { small: styles.small, medium: styles.medium, large: styles.large },
  },
});
```

Override styles with:

```tsx
<Button className="my-custom-class" style={{ backgroundColor: "red" }} />
```

## ♿ Accessibility

All components follow WAI-ARIA guidelines:
- Proper `role`, `aria-*`, and semantic HTML
- Full keyboard navigation (Tab, Arrow keys, Enter, Escape, Space)
- Focus management for modals, drawers, and dropdowns
- Screen reader announcements for dynamic content

## 📋 Component naming conventions

| Package | Style |
|---------|-------|
| **lumina-components** | `<Button variant="primary" />` |

## 🤝 Contributing

Contributions are welcome! Please see our [contributing guidelines](CONTRIBUTING.md).

1. Fork the repository
2. Create your feature branch (`git checkout -b feat/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feat/amazing-feature`)
5. Open a Pull Request

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<p align="center">
  Built with ❤️ using <a href="https://react.dev">React</a>, <a href="https://www.typescriptlang.org">TypeScript</a>, and <a href="https://vite.dev">Vite</a>
  <br>
  <sub>Lumina Components — Illuminate your UI</sub>
</p>
