# AGENT.md — React Engineering & Architecture Guide (`philler-pharma`)

This document is the single source of truth for building, structuring, and reviewing React code in `philler-pharma`. Follow these standards for every component, page, hook, and refactor.

---

## 1. Project Stack & Tooling

- **Framework:** React `19.3` + TypeScript `~6.0` (Vite `8.4`)
- **Compiler:** React Compiler (`babel-plugin-react-compiler` via `@rolldown/plugin-babel`)
- **Animations & Scroll:** `@gsap/react`, `lenis`, `motion-v`
- **Linting:** ESLint 10 (`@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- **Performance Reference:** `.agents/skills/vercel-react-best-practices/SKILL.md`

### Key Commands

```bash
npm run dev      # Start Vite dev server
npm run build    # Type-check (tsc -b) + production bundle (vite build)
npm run lint     # Run ESLint across the repository
npm run preview  # Preview production build locally
```

> **Verification Rule:** Before considering any task complete, run `npm run lint` and `npm run build` and ensure both pass with zero errors.

---

## 2. Folder Structure

Organize `src/` by **responsibility and feature**, keeping routes thin, UI primitives reusable, and domain logic isolated.

```text
src/
├── app/                      # App shell, router, global providers, ErrorBoundary
│   ├── App.tsx               # Root composition (providers + router)
│   └── routes.tsx            # Route definitions with React.lazy()
├── assets/                   # Static images, SVGs, fonts imported as ES modules
├── components/               # Shared, domain-agnostic UI building blocks
│   ├── ui/                   # Pure primitives (Button.tsx, Card.tsx, Modal.tsx, Badge.tsx)
│   ├── layout/               # Structural chrome (Header.tsx, Footer.tsx, PageLayout.tsx)
│   └── common/               # Cross-cutting helpers (ErrorBoundary.tsx, ScrollToTop.tsx)
├── constants/                # Static config, route paths, navigation items
├── features/                 # Domain-driven feature modules (co-located logic)
│   └── <feature-name>/       # e.g., products/, contact/, about/
│       ├── components/       # Feature-specific UI components
│       ├── hooks/            # Feature-specific hooks
│       ├── api.ts            # Feature data fetching / service calls
│       └── types.ts          # Feature TypeScript interfaces
├── hooks/                    # Reusable global hooks (useLenis.ts, useMediaQuery.ts)
├── lib/                      # Third-party setup & pure utilities (gsap.ts, cn.ts, format.ts)
├── pages/                    # Route-level page components (1 file per route)
│   ├── HomePage.tsx
│   ├── ProductsPage.tsx
│   └── NotFoundPage.tsx
├── styles/                   # Global styles, CSS variables, font/animation rules
│   └── index.css
├── types/                    # Shared global TypeScript types
└── main.tsx                  # React DOM entry point
```

### Placement Rules

1. **Can it be reused across unrelated features?** → `src/components/ui/` or `src/hooks/`.
2. **Is it page chrome (navbar, footer, sidebar, wrapper)?** → `src/components/layout/`.
3. **Is it tied to a specific business domain?** → `src/features/<feature-name>/`.
4. **Is it a URL route?** → `src/pages/<Name>Page.tsx`.
5. **Never create barrel files (`index.ts`)** that re-export multiple components. Import directly from the target file (`bundle-barrel-imports`) so Vite/Rollup can tree-shake effectively.

---

## 3. How to Build Pages, Features, and Components

### A. Pages (`src/pages/`)
Pages are **route orchestrators**. They compose layout + feature sections, handle route params/SEO, and stay thin.

- Lazy-load every page in `src/app/routes.tsx` with `React.lazy()` and wrap with `<Suspense>` (`bundle-dynamic-imports`, `async-suspense-boundaries`).
- Keep heavy JSX and business logic out of page files; delegate to `src/features/`.

```tsx
// src/pages/ProductsPage.tsx
import { PageLayout } from '../components/layout/PageLayout'
import { ProductCatalog } from '../features/products/components/ProductCatalog'

export function ProductsPage() {
  return (
    <PageLayout title="Products">
      <ProductCatalog />
    </PageLayout>
  )
}
```

### B. UI Components (`src/components/ui/`)
UI primitives must be **pure, stateless or minimally stateful, and domain-agnostic**.

- Define explicit `interface <Name>Props` for props.
- Use **composition (`children`)** rather than dozens of boolean/config props.
- **No data fetching** or domain copy inside `components/ui/`.
- In React 19, pass `ref` directly as a prop instead of wrapping with `forwardRef`.

```tsx
// src/components/ui/Button.tsx
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  children: ReactNode
  ref?: Ref<HTMLButtonElement>
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  ref,
  ...props
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={props.type ?? 'button'}
      className={`btn btn-${variant} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
}
```

### C. Feature Modules (`src/features/<feature>/`)
Keep state, data fetching, types, and feature-only components together. Only promote a component to `src/components/` when at least two features need it.

### D. Custom Hooks (`src/hooks/` or `src/features/<feature>/hooks/`)
- Prefix every hook with `use` (`useDebounce.ts`, `useMediaQuery.ts`).
- Split hooks that manage independent concerns rather than combining unrelated effects into one mega-hook (`rerender-split-combined-hooks`).

---

## 4. TypeScript Rules (Enforced by `tsconfig.app.json`)

Our `tsconfig.app.json` enables strict bundler and erasable-syntax rules. Always follow these:

1. **`verbatimModuleSyntax: true`**
   Always use `import type` for types and interfaces:
   ```ts
   import type { ReactNode } from 'react'
   import type { Product } from '../types'
   ```
2. **`erasableSyntaxOnly: true`**
   **Never use TypeScript `enum`** or constructor parameter properties (`constructor(private x: string)`). Use `as const` objects and union types instead:
   ```ts
   export const ORDER_STATUS = {
     PENDING: 'pending',
     SHIPPED: 'shipped',
   } as const

   export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS]
   ```
3. **`noUnusedLocals` & `noUnusedParameters`:** Remove unused imports, variables, and parameters immediately.
4. **No `any`:** Use `unknown` with type guards or explicit interfaces.

---

## 5. React 19 & React Compiler Rules

`babel-plugin-react-compiler` is active in `vite.config.ts`.

- **Respect the Rules of React:**
  - Components and hooks must be pure during render (no mutating props, state, or external objects during render).
  - Never call hooks conditionally or inside loops.
  - **Never define components inside other components** (`rerender-no-inline-components`) — it destroys state and remounts on every render.
- **Skip premature `useMemo` / `useCallback` / `React.memo`:**
  The React Compiler automatically memoizes values and components. Only add manual memoization if profiling shows a specific bottleneck or an external non-React API requires a stable reference.
- **Prefer React 19 primitives:**
  - Use `useTransition` for non-urgent updates and pending UI state (`rerender-transitions`, `rendering-usetransition-loading`).
  - Use `useDeferredValue` to keep text inputs responsive during expensive filtering (`rerender-use-deferred-value`).

---

## 6. Performance & Best Practices (Vercel React Guidelines)

Derived from `.agents/skills/vercel-react-best-practices/SKILL.md`, prioritized by impact:

### Critical: Eliminating Waterfalls & Bundle Bloat
- **Parallelize independent async work** with `Promise.all()` instead of sequential `await` (`async-parallel`).
- **Defer `await`** into the branch where the result is actually used (`async-defer-await`).
- **No barrel imports** (`bundle-barrel-imports`): import directly from the component/utility file.
- **Code-split heavy UI** (routes, modals, charts, rich editors) with `React.lazy()` + `<Suspense>` (`bundle-dynamic-imports`).
- **Preload on intent** (hover/focus) for routes or heavy views when appropriate (`bundle-preload`).

### Re-render & State Discipline
- **Derive state during render — never in `useEffect`** (`rerender-derived-state-no-effect`):
  ```tsx
  // Bad: extra render + effect sync
  const [fullName, setFullName] = useState('')
  useEffect(() => setFullName(`${first} ${last}`), [first, last])

  // Good: compute directly
  const fullName = `${first} ${last}`
  ```
- **Put user-interaction logic in event handlers, not `useEffect`** (`rerender-move-effect-to-event`).
- **Use functional state updates** when next state depends on previous state (`rerender-functional-setstate`):
  `setCount((prev) => prev + 1)`
- **Use lazy initialization** for expensive initial state (`rerender-lazy-state-init`):
  `useState(() => parseSavedFilters())`
- **Use `useRef` for transient, high-frequency values** (scroll Y, mouse coordinates, animation timers) that should not trigger re-renders (`rerender-use-ref-transient-values`).
- **Primitive effect dependencies** (`rerender-dependencies`): depend on `user.id` rather than the entire `user` object.

### Rendering & JSX
- **Use ternary (`condition ? <Comp /> : null`) instead of `condition && <Comp />`** when `condition` can be `0`, `NaN`, or `""` (`rendering-conditional-render`).
- **Hoist static JSX** (icons, empty-state markup, constant elements) outside the component function (`rendering-hoist-jsx`).
- **Animate wrapper `<div>` elements, not `<svg>` directly**, for GPU acceleration (`rendering-animate-svg-wrapper`).
- **Use `content-visibility: auto`** on long scrollable lists (`rendering-content-visibility`).

### JavaScript Hot Paths
- Use `Set` / `Map` for repeated `O(1)` lookups instead of `Array.includes` / `Array.find` in loops (`js-set-map-lookups`, `js-index-maps`).
- Use `toSorted()` instead of `.sort()` to avoid mutating state arrays (`js-tosorted-immutable`).
- Return early from functions to keep nesting shallow (`js-early-exit`).
- Hoist `RegExp` creation outside loops and render functions (`js-hoist-regexp`).

---

## 7. Animation & Smooth Scroll (`@gsap/react`, `lenis`, `motion-v`)

- **GSAP:** Always use `useGSAP()` from `@gsap/react` with a container `scope` ref so timelines and ScrollTriggers are automatically reverted on unmount. Never write raw `gsap.to()` inside `useEffect` without cleanup.
  ```tsx
  import { useRef } from 'react'
  import gsap from 'gsap'
  import { useGSAP } from '@gsap/react'

  export function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null)

    useGSAP(
      () => {
        gsap.from('.hero-title', { y: 24, opacity: 0, duration: 0.6 })
      },
      { scope: containerRef }
    )

    return (
      <section ref={containerRef}>
        <h1 className="hero-title">Philler Pharma</h1>
      </section>
    )
  }
  ```
- **Lenis:** Initialize smooth scrolling once at the app/layout level (`src/hooks/useLenis.ts`), clean up on unmount, and respect `prefers-reduced-motion`.
- **GPU-only properties:** Animate `transform` (`x`, `y`, `scale`, `rotate`) and `opacity`. Avoid animating `width`, `height`, `top`, `left`, or `margin`.

---

## 8. Naming & Code Quality Checklist

| Item | Convention | Example |
| :--- | :--- | :--- |
| Components & Pages | `PascalCase.tsx`, named export | `ProductCard.tsx` → `export function ProductCard()` |
| Hooks | `camelCase.ts` starting with `use` | `useDebounce.ts` → `export function useDebounce()` |
| Utilities & Services | `camelCase.ts` | `formatPrice.ts`, `productsApi.ts` |
| Types / Interfaces | `PascalCase` | `interface ProductItemProps` |
| Constants | `UPPER_SNAKE_CASE` | `MAX_ITEMS_PER_PAGE` |

### Pre-Commit / Agent Checklist
- [ ] Component/page lives in the right folder (`pages/`, `features/`, `components/ui/`, `components/layout/`).
- [ ] No barrel `index.ts` files added; direct imports used.
- [ ] `import type` used for all type-only imports; no TypeScript `enum`s.
- [ ] No derived state in `useEffect`; no components defined inside components.
- [ ] GSAP animations use `useGSAP` with `{ scope }`.
- [ ] `npm run lint` and `npm run build` both pass cleanly.
