# Astro Portfolio Prototype

This directory contains the minimal Astro prototype for the portfolio.

Supported runtime: Node.js 22.23.5 or newer.

```sh
corepack enable
pnpm install
pnpm dev
```

## Commands

| Command             | Action                               |
| ------------------- | ------------------------------------ |
| `pnpm dev`          | Start the local development server   |
| `pnpm check`        | Run Astro and TypeScript diagnostics |
| `pnpm format:check` | Check formatting                     |
| `pnpm format`       | Format project files                 |
| `pnpm build`        | Create a production build            |
| `pnpm preview`      | Preview the production build locally |

Astro looks for `.astro` or `.md` files in `src/pages/`. Static assets can be placed in `public/`.
