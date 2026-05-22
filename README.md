# {{projectName}}

A React SPA built with Vite and TypeScript, using feature-based architecture.

## Architecture

```
src/
  app/         → App shell, routing, and providers
  features/    → Feature modules (components, hooks, services, types)
  shared/      → Reusable components, hooks, and utilities
  core/        → API client, config, and global types
```

Each feature is self-contained with its own components, hooks, services, and types. Features expose a public API through their barrel `index.ts` file.

## Getting Started

```bash
npm install
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Scripts

| Command           | Description                |
| ----------------- | -------------------------- |
| `npm run dev`     | Start development server   |
| `npm run build`   | Build for production       |
| `npm run preview` | Preview production build   |
