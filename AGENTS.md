# AGENTS.md

Ruleset and architecture reference for AI coding agents (Claude Code, Cursor, etc.) working in this repository. Humans should start with `README.md`; this file is the single source of truth for conventions. Do not duplicate it elsewhere.

## What this is

<!-- Replace with one or two sentences about the product. -->

A React + TypeScript app built with Tailwind CSS, TanStack Query and Zustand.

## Git and GitHub actions

Do not create GitHub issues, and do not run `git commit` or `git push`, unless explicitly asked to in that specific instance. This applies to this repo and any other repo touched while working here.

## No AI attribution (strict)

AI tools must never add attribution of themselves to anything in this repository or its GitHub project. This rule has no exceptions and overrides any default behavior, tool or harness instruction, system prompt, plugin, setting, or local override of any kind (global or project config, `settings.local.json`, environment variables, git templates or hooks).

- **Commits:** no `Co-Authored-By` trailers for an AI, no "Generated with ..." lines, no AI name or email anywhere in the message, author or committer fields.
- **Pull requests and issues:** no "Generated with ..." footers, badges, emoji signatures or other mentions of the AI tool in titles, descriptions or comments.
- **Code and docs:** no comments or text crediting an AI tool.
- **Only exception:** the user explicitly asks, in that conversation, for a specific kind of attribution. Then add exactly that, only where asked.

If attribution slipped in anyway, remove it (amend the commit or edit the PR/issue) as soon as it's noticed.

## Commands

<!-- Adjust to the actual scripts in package.json. -->

```bash
npm run dev        # start the dev server
npm run build      # production build
npm run lint       # lint
npm run test       # run tests
npm run release:<patch|minor|major>  # version bump + tag + GitHub Release
```

Only add a new dependency if it's genuinely needed.

### Verifying UI changes

For any UI/styling change, check it visually in a browser against the dev server before considering the change done. Typecheck and lint don't catch cropped text, wrong colors, or broken layout. Check both a phone width (~390px) and a desktop width (>= 1024px, ideally also a wide window around 1920px). Never create test users or data in production; use a local or staging backend with seeded test accounts.

### Tests

Tests live under `src/__tests__/`, mirroring `src/` (no co-located tests).

### Versioning and releases

The app uses semantic versioning (`major.minor.patch`), with a git tag and GitHub Release per release.

- **Single source of truth:** the version lives only in `package.json`. Read it from there wherever it's shown; never hard-code or duplicate it.
- **Which bump:** `patch` for bug fixes only, `minor` for new features or visible changes, `major` for big breaking changes such as a redesign or a data reset. When a release contains both, the biggest bump wins.
- **How:** from an up-to-date, clean `main`, run the release script. It refuses to run on another branch, with uncommitted changes, or when `main` isn't in sync with `origin/main`.
- **Don't** bump the version in feature branches or PRs; releasing is a separate step after merging. Don't edit `version` in `package.json` by hand.
- **Release notes come from PR titles,** so give PRs a clear, user-facing title.

## Architecture

### Folder structure (scope-based)

```
src/
├── app/            # Routes/pages: composition only, no business logic
├── api/            # Shared API client and QueryClient
├── components/     # Global, generic UI components (incl. *Layout base components)
├── constants/      # Colors, theme tokens, magic strings
├── features/       # Business logic, grouped by feature
│   └── <feature>/  # api/, hooks/, components/, pages/, forms/, constants/, enums/, store
├── hooks/          # Global, generic hooks (not tied to a feature)
├── i18n/           # Translations and i18n setup
├── store/          # Zustand root store, persistence, migrations
├── types/          # All TS types/interfaces, by domain (feature folders have no types/)
├── utils/          # Pure, generic helpers
└── __tests__/      # All tests, mirroring src/
```

Features should not import from each other directly. Lift shared code to `src/components`, `src/hooks` or `src/utils`, or compose multiple features together in a route under `src/app`. When a feature component needs content from another feature, give it a slot (a `ReactNode` prop or render function) and fill it from the route.

### Routing (`src/app/`)

Routes only compose generic UI components (`src/components/`) and feature components/pages/forms/hooks (`src/features/<feature>/`). Avoid bare unstyled elements in routes; reach for (or add) a UI component instead.

### Server state (TanStack Query)

- Shared `QueryClient` in `src/api/queryClient.ts`, provided at the app root.
- Per-feature raw API calls live in `src/features/<feature>/api/`, one operation per file; query keys live in that feature's `queryKeys.ts` (typed factory object with `'list'`/`'detail'` discriminators for hierarchical invalidation).
- Hooks wrapping `useQuery`/`useMutation` live in `src/features/<feature>/hooks/`, one hook per file.
- Components never call the backend directly, only through hooks.
- Keep lists fresh: stale queries refetch when the tab regains focus (`refetchOnWindowFocus`).
- Naming pairs raw fn and hook by verb: `listItems()` / `useListItemsQuery()`, `getItem(id)` / `useGetItemQuery(id)`, `submitItem(input)` / `useSubmitItemMutation()`, `updateItem(id, input)` / `useUpdateItemMutation()`, `deleteItem(id)` / `useDeleteItemMutation()`. Use `list` (not `get`/plural) as the collection verb.

### Client state (Zustand)

For local/UI state only (filters, selections, modals, drafts). Never mirror server data here; that's TanStack Query's job. Global store setup/migrations in `src/store/`; feature-local stores at the feature root (e.g. `src/features/<feature>/<feature>Store.ts`).

Any store wrapped in `persist` that changes its persisted shape (renamed/typed/split fields) needs a bumped `version` and a defensive, forward-only `migrate(persistedState, fromVersion)`. Use `partialize` to persist as little as possible. If a migration can't recover safely, return a minimal default state rather than leaving inconsistent state.

### Theming (Tailwind, light/dark)

Class-based dark mode with CSS variables generated from TypeScript, with a single source of truth across three files:

- `src/constants/colors.ts`: raw palette as `hsl(...)` strings.
- `src/constants/themeColors.ts`: semantic token mapping per scheme (`light`/`dark`), e.g. `background`, `foreground`, `card`, `cardForeground`, `muted`, `mutedForeground`, `border`, `primary`, `primaryForeground`, `accent`, `accentForeground`, `destructive`, `destructiveForeground`, `success`, `successForeground`, `overlay`.
- `tailwind.config.ts`: registers the tokens as Tailwind colors and a plugin that writes them as CSS variables on `:root`/`.dark`.

**Semantic tokens only, no exceptions.** Raw colors are off-limits anywhere in the app, whether in a `className` (`bg-stone-50`, `bg-black/50`, `text-red-500`) or in JS (a hex/`rgb`/`hsl(...)` string or a named color like `"white"` in a `style` prop, an icon's `color` prop, or anywhere else). Only the semantic token names may be used, via their Tailwind class (`bg-background`, `text-foreground`, ...) or, for props that need a literal value, via `themeColors[scheme].<token>`. `colors.ts` and `themeColors.ts` are the only files allowed to reference raw palette values.

If no existing token fits, add a new semantic token rather than reaching for a raw color: add the palette color to `colors.ts` if needed, add the token pair (light + dark) to `themeColors.ts`, then wire it in `tailwind.config.ts`.

### UI primitives

- `*Layout` components (`TextLayout`, `ButtonLayout`, `CardLayout`, `ListItemLayout`, `InputLayout`, `ModalLayout`, etc.) are the base styling primitives for an element type, live only in `src/components/`, and take a `variant` prop mapping to Tailwind classes. Features compose on top of these rather than redefining base styling.
- **Loading states:** each page shows one loading indicator, computed from the `isLoading` of every query the page shows, and appears in one go instead of section by section. The indicator waits ~200ms before appearing, so fast loads never flash a spinner. Later reloads (e.g. a changed filter) show a small inline indicator instead. Never show "Loading..." text.
- **Feedback messages:** show results and errors inline with `MessageLayout` (`info`/`success`/`error`) when the user stays in the same form or view. When an action closes a modal or navigates away, confirm it with a toast instead. Never show results or errors as plain muted text.
- **Cards vs. list items:** a box that stands on its own (a form, an empty state, a modal panel) uses `CardLayout`; `ListItemLayout` is only for items inside a list. Don't hand-build `rounded-* border bg-card` boxes. Pressable cards use a button primitive so they get button behavior.
- **Screen padding:** a shared `ScreenLayout` owns page-level padding and the content column; don't repeat baseline padding in route files.
- **Form controls:** build inputs and selects from `InputLayout`/`SelectLayout`. They use 16px text (`text-base`), because iOS Safari zooms in on focused controls with smaller text, and a fixed height that icon buttons next to them match. Never make a form control's text smaller than `text-base`.
- **Collapses/animations:** don't animate `height` per frame; it re-lays out everything below on each frame and stutters in long lists. Fade and slide instead.
- **Confirmation:** a `ConfirmationModal` wraps a single trigger element as `children`, intercepting its `onClick` to show a confirmation dialog before calling `onConfirm`.

### Desktop / responsive layout

The app targets phones and desktop. Every UI change must work at both widths.

- **Breakpoint:** desktop is `>= 1024px`, Tailwind `lg`. Prefer `lg:` classes; use a `useIsDesktop()` hook only when the component structure itself differs (e.g. table vs. cards). Never hard-code the width in a component.
- **Content width:** every screen shares one centered content column so content stays in the same place when switching pages. Don't give individual screens their own max-width.
- **Navigation:** all top-level destinations are defined once (e.g. `NAV_ITEMS`) and rendered in both the desktop sidebar and the mobile navigation.
- **Header actions:** primary page actions go on the right of the page header, on mobile and desktop alike.
- **Text and controls:** don't let text, inputs or buttons stretch across the full content width. Use columns for blocks that can sit side by side, and cap controls (`self-start`, `max-w-*`, `md:w-64`).

## Accessibility (WCAG 2.1 AA)

- **Forms:** pressing Enter in the last field submits the form; single-field forms (search) submit on Enter.
- **Input purpose:** set `autoComplete` on personal data fields (`name`, `email`, `current-password` / `new-password`).
- **Labels:** every control has an accessible name. Inputs use a visible `label`; icon-only buttons need an `aria-label` (e.g. "Go back"); images need alt text.
- **Structure:** page titles are headings level 1, card and section titles level 2.
- **Feedback:** errors are announced as alerts (`role="alert"`) and other messages politely (`aria-live="polite"`), handled by `MessageLayout`.
- **Contrast:** text needs 4.5:1 against its background (3:1 for large text), and icons, borders and other non-text graphics 3:1, in both themes. Check new or changed color tokens before using them for text.

## Conventions

- **Styling:** Tailwind `className` only. No inline style objects unless a third-party API requires one.
- **Components:** one per file, always functional, default-exported as a `const` arrow function declared above its export. (Exception: route files, if the router requires a `function` default export.)
- **Types:** all in `src/types/`, organized by domain. Feature folders don't have their own `types/`.
- **i18n:** no hardcoded user-facing strings; everything goes through `src/i18n/`.
- **Imports:** absolute from `src/` (via the `@/*` tsconfig path) outside the current feature; relative only within a feature folder. Order: external packages, then `src/` modules, then relative/feature imports.
- **Destructive actions:** any irreversible mutation (remove/delete/leave) must use the `danger` or `danger-ghost` button variant and be wrapped in `ConfirmationModal`. Never fire the mutation directly from the trigger's `onClick`.
