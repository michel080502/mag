# AGENTS.md - Developer Guidelines for MAG Project

## Project Overview

This is a React 19 + Vite portfolio website using Tailwind CSS v4 for styling. The project uses modern React patterns including hooks, Headless UI for transitions, and Motion for animations.

---

## Build, Lint & Test Commands

### Available npm scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint on all files |

### Running a Single Test

**No test framework is currently configured.** If adding tests, use:
```bash
npm run test              # Run all tests
npm run test -- --run     # Run tests once (Vitest)
npm run test singleFile   # Run single test file (Vitest)
```

---

## Code Style Guidelines

### General Principles

- Use functional components with hooks exclusively
- Keep components small and focused (single responsibility)
- Prefer composition over inheritance
- Use descriptive variable and function names

### Formatting

- Use 4 spaces for indentation
- Use double quotes for strings in JSX, single quotes elsewhere
- Use trailing commas in multi-line objects/arrays
- Maximum line length: 100 characters (soft limit)
- Use Prettier for code formatting (install extension)

### Imports

**Order imports consistently:**
1. React/built-in imports
2. External libraries (lucide-react, motion, @headlessui/react)
3. Relative imports (components, utils, hooks)
4. Asset imports

```jsx
// Correct import order
import { useState, useEffect } from "react"
import { Menu } from "lucide-react"
import { Transition } from '@headlessui/react'
import { Fragment } from "react"

import { Hero } from "./components/Hero"
import { Skills } from "./components/Skills"
import { useScrollPosition } from "../hooks/useScrollPosition"
```

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `NavBar`, `HeroSection` |
| Hooks | camelCase starting with `use` | `useScrollPosition`, `useLocalStorage` |
| Functions | camelCase | `handleClick`, `fetchData` |
| Variables | camelCase | `isOpen`, `activeSection` |
| Constants | UPPER_SNAKE_CASE | `MAX_ITEMS`, `API_BASE_URL` |
| CSS Classes | kebab-case (Tailwind) | `flex items-center` |
| Files | kebab-case | `nav-bar.jsx`, `use-auth.js` |

### Component Structure

```jsx
// Preferred component structure
import { useState, useEffect } from "react"
import { ExternalLib } from "external-package"

export const ComponentName = () => {
  // 1. State
  const [state, setState] = useState(initialValue)

  // 2. Effects
  useEffect(() => {
    // effect logic
  }, [])

  // 3. Event handlers
  const handleEvent = () => {
    // handler logic
  }

  // 4. Render
  return (
    <div className="...">
      {/* JSX */}
    </div>
  )
}
```

### Types (Prop Handling)

- Use TypeScript if the project requires it (currently JS-only)
- Document props with JSDoc comments when needed
- Use default props for optional values

### Error Handling

- Use try/catch for async operations
- Handle loading and error states in components
- Return early for error conditions

```jsx
const fetchData = async () => {
  try {
    const response = await api.getData()
    return response.data
  } catch (error) {
    console.error('Fetch failed:', error)
    return null
  }
}
```

### React Hooks Rules

- Only call hooks at the top level (not inside loops, conditions, or nested functions)
- Only call hooks from React functions (components or custom hooks)
- Use `eslint-plugin-react-hooks` to enforce rules

### Tailwind CSS Guidelines

- Use Tailwind utility classes for all styling (v4 syntax)
- Use arbitrary values sparingly: `[color:#123456]`
- Group related classes logically in JSX
- Use `clsx` or template literals for conditional classes

```jsx
// Good
<div className={`flex items-center ${isActive ? 'bg-blue-500' : 'bg-gray-500'}`>

// Avoid
<div className="flex items-center bg-blue-500">
```

### Accessibility

- Always include `aria-label` on icon-only buttons
- Use semantic HTML (`<nav>`, `<main>`, `<section>`, `<button>`)
- Ensure keyboard navigation works
- Use proper heading hierarchy (h1 > h2 > h3)

---

## ESLint Configuration

The project uses ESLint flat config with these rules:
- Extends: ESLint recommended, react-hooks recommended, react-refresh
- Custom rule: `no-unused-vars` allows variables starting with `_` or uppercase (for React components)

### Running ESLint

```bash
npm run lint        # Lint all files
npm run lint -- --fix  # Auto-fix issues
```

---

## File Organization

```
src/
├── components/     # Reusable UI components
├── ui/             # Small UI primitives (buttons, text effects)
├── hooks/          # Custom React hooks
├── assets/         # Images, fonts, static files
├── App.jsx         # Main app component
├── main.jsx        # Entry point
└── index.css       # Global styles (Tailwind imports)
```

---

## Common Issues & Solutions

1. **Tailwind not applying styles**: Ensure `@import "tailwindcss"` is in index.css
2. **ESLint errors on valid code**: Check `.eslint.config.js` rules
3. **HMR not working**: Restart dev server with `npm run dev`
4. **Build fails**: Check for unused exports (ESLint rule)

---

## Dependencies

| Package | Purpose |
|---------|---------|
| react, react-dom | Core React |
| vite | Build tool |
| tailwindcss | CSS framework |
| @headlessui/react | Accessible UI components |
| motion | Animations |
| lucide-react | Icons |
| @gsap/react | GSAP React integration |
