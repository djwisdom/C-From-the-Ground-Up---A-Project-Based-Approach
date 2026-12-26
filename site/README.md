# cfromthegroundup.com

SvelteKit 3, Svelte 5, TypeScript and Tailwind CSS 4 build the course with
adapter-static. The build reads the repository's lesson sources, chapters and
exercise solutions. Caddy serves the resulting files directly. No database,
credentials or application process is required.

Use Node 26.13.1 and pnpm 12.18.0. From this directory run

```sh
pnpm install --frozen-lockfile
pnpm run dev
```

Run `pnpm run check`, `pnpm run lint`, `pnpm test` and `pnpm run build`, or
`make site-verify` from the repository root. Keep dependencies pinned and
commit manifest and lockfile changes together.

For an accurate preview, install Caddy 2, build, then run
`bash ../deploy/preview` and open http://127.0.0.1:4173. Stop the preview
before running `pnpm run test:e2e`. Playwright rebuilds and starts its own
Caddy instance. Run `pnpm exec playwright install chromium` once first.

The browser stores completion and last-viewed lesson in `cftgu-progress`
(version 1), preferences in `theme` and `run-panel-os`. Changes to progress
work offline on an already loaded page. Download the course ZIP to work on
lessons without a connection. See the [deployment runbook](../deploy/README.md).
