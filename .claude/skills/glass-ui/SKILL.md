---
name: glass-ui
description: Design rules for this project's React frontend (frontend/src). Covers two looks — the glass auth pages (night-sky background, frosted card, white text, Poppins) and the light logged-in app (sidebar, top bar, white panel, kanban board, Plus Jakarta Sans, orange accent) — plus the atomic component structure. Use when building, restyling, or reviewing any frontend page or component, so new UI matches the existing look and stays responsive.
---

# Frontend design rules

The frontend has **two looks**. Pick the right one and reuse it; don't invent a third style.

| Where | Look | Template |
|-------|------|----------|
| Logged out (`/login`, `/register`) | Glass UI (dark, white text) | `AuthTemplate` |
| Logged in (`/`, `/profile`, any new page) | App UI (light, orange accent) | `MainTemplate` via `AppLayout` |

## App UI (logged-in pages)

Its tokens are defined with `@theme` in `src/index.css`, so use these class names and never raw hex values:

| Token | Value | Classes |
|-------|-------|---------|
| canvas | `#F3F3F4` | `bg-canvas` (sidebar, page, board columns as `bg-canvas/70`) |
| ink | `#0D0C22` | `text-ink` (headings, body) |
| ink-soft | `#655C7A` | `text-ink-soft` (labels, meta, inactive nav) |
| line | `#E7E7E9` | `border-line`, `divide-line` |
| brand | `#F46230` | `bg-brand`, `text-brand`, `bg-brand/10` (active tab, pills, primary button) |
| font | Plus Jakarta Sans | `font-app` (set on the shell, so pages inherit it) |

Shapes: cards `rounded-2xl`, columns `rounded-3xl`, the main panel `lg:rounded-tl-[28px]`, inputs `rounded-lg`, and pills, avatars and search use `rounded-full`. Shadows stay soft, for example `shadow-[0_1px_3px_rgba(13,12,34,0.05)]`.

Shell: `AppSidebar` (sticky at lg+, a drawer below lg) + `AppTopbar` (☰ below lg, `SearchBox`, avatar) + the white `<main>` panel. Search is kept in the URL as `?q=`, and `HomePage` filters by it.

Reuse these:
- **Atoms:** `AppIcon` (outline icons; add new shapes there), `Avatar`, `Badge` (`brand` or `neutral`), `Logo`, `SkeletonCard`
- **Molecules:** `SidebarItem` (`to` makes a link, `onClick` makes a button, neither makes a "coming soon" item), `TabBar`, `TaskCard`, `AddTaskForm`, `SearchBox`
- **Organisms:** `BoardColumn`, `TaskBoard`, `TaskListView`

Privacy: every user sees **only their own data**. The backend scopes tasks and users to the JWT's user, and `GET /users/me` returns the profile (`ProfilePage`). Never build UI that lists other users, and never send a `userId` to create a task.

Data limits: a task has only `id`, `title`, `completed` and `userId`. To Do means `!completed` and Done means `completed`. In Progress stays empty until the backend adds a status. Don't invent dates, priorities or tags in the UI.

Show loading with `SkeletonCard`s, not spinners. An empty column or list gets a dashed-border box with a short label.

## Glass UI (auth pages)

The login and register pages use this look.

## Stack

- React 19 + TypeScript, Vite, React Router (`react-router`).
- **Tailwind v4** for all styling (utility classes in `className`).
- MUI is installed, but only `Alert` (in `MessageAlert`) and `CssBaseline` use it. Don't add MUI inputs or buttons to new UI; use the atoms below.
- No icon package. Add new icons as SVG paths in `atoms/Icon.tsx`.
- Layer order in `src/index.css`: `theme, base, mui, components, utilities`. Global rules that must beat MUI go **unlayered** (like the `body` font rule).

## Look and feel (tokens)

| What | Value | Tailwind |
|------|-------|----------|
| Font | Poppins 400/500/600 (loaded in `index.html`) | inherited from `body` |
| Text on glass | white | `text-white` |
| Soft text (labels) | white 85% | `text-white/85` |
| Navy (text on white buttons) | `#162938` | `text-[#162938]` |
| Page background | night-sky gradient + optional `public/auth-bg.jpg` | `auth-bg` class in `index.css` |
| Glass card | white 10% fill, 20px blur, 2px white/50 border | `bg-white/10 backdrop-blur-[20px] border-2 border-white/50` |
| Card radius | 20px | `rounded-[20px]` |
| Card shadow | `0 0 30px rgba(0,0,0,.5)` | `shadow-[0_0_30px_rgba(0,0,0,0.5)]` |
| Button radius | 6px | `rounded-md` |
| Primary button | white fill, navy text, 45px tall | see `SubmitButton` |
| Input | transparent, 2px white/80 underline, floating label, icon right | see `IconInput` |
| Title | 2em, semibold, white, centered | `text-[2em] font-semibold text-white text-center` |

**Rule:** text on the dark background or glass is always white. Never put navy text directly on glass, because it disappears on the dark background (this already happened once).

## Components (atomic design)

```
src/components/
  atoms/      Icon, CloseButton, SubmitButton, MessageAlert, PageTitle, LoadingSpinner
  molecules/  IconInput, AuthSwitchLink
  organisms/  AuthNavbar, LoginForm, RegisterForm
  templates/  AuthTemplate (auth-bg + AuthNavbar + glass card)
pages/        LoginPage, RegisterPage: own state + API calls, pass props down
```

- **Pages** own state and API calls. **Organisms/forms** own only the field values and pass data up via `onSubmit`.
- Reuse before creating: inputs use `IconInput`, submit uses `SubmitButton`, errors and successes use `MessageAlert`, and the "switch page" line uses `AuthSwitchLink`.
- For titles, use a plain `<h2>` with the title classes above, not MUI `PageTitle`.
- Anything placed in the glass card's corner relies on the card being `relative overflow-hidden`.

## Responsive rules

Build mobile-first and test at **320px**, **500px**, **768px** and **1400px**.

- Navbar padding: `px-4 sm:px-8 lg:px-[100px]`. Below `md` the nav links collapse into the ☰ menu in `AuthNavbar`.
- Card: `w-full max-w-[400px]`, padding `px-6 sm:px-10`. The page wrapper has `px-4 pt-24 pb-8` so the fixed navbar never covers the card.
- Rows with two items (for example "Remember me" and "Forgot Password?") use `flex flex-wrap gap-2`, so they wrap instead of overflowing.
- No horizontal scroll at any width.

## States every interactive element needs

- `hover:` (for example `hover:bg-white/85`, or `hover:underline` for links)
- `focus-visible:` outline (white on glass, navy on white buttons)
- `disabled:` → `disabled:opacity-60 disabled:cursor-not-allowed`
- Icon-only buttons need an `aria-label`. Inputs need a `<label htmlFor>` (`IconInput` does this with `useId`).
- Set `autoComplete` on auth inputs (`username`, `current-password`, `new-password`, `name`).

## Don't

- Don't use the backend field names wrong: login is **username + password**, not email.
- Don't add new packages (icon libraries, UI kits) for styling.
- Don't hardcode new colours. Stick to white, white/opacity and `#162938`.
- Don't nest a `<button>` inside a `<Link>`/`<a>`.

## Check your work

From `frontend/` (Node lives in nvm: `export PATH="$HOME/.nvm/versions/node/v26.9.0/bin:$PATH"`):

```bash
npm run typecheck && npm run lint && npm run build
```

To see it, run `npx vite --port 5199 --strictPort` in the background, then screenshot with headless Chrome (its narrowest window is about 500px):

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --hide-scrollbars --window-size=1400,850 --virtual-time-budget=4000 \
  --screenshot=<scratchpad>/shot.png http://localhost:5199/login
```

Open the screenshot and confirm that all the text is readable, then stop the server.
