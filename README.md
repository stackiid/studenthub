# StudentHub

Academic management and analytics dashboard for a fictional institute, built as a front-end product exercise - profile-based dashboards, a full CRUD student roster, and real data visualization, all running client-side.

[![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Chart.js](https://img.shields.io/badge/Chart.js-4-ff6384?style=flat-square&logo=chartdotjs&logoColor=white)](https://www.chartjs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-6E7B46?style=flat-square)](./LICENSE)

**Live demo:** not yet deployed. Once you enable GitHub Pages for this repo (see _Deployment_ under _Getting Started_ below), it publishes automatically to `https://<your-username>.github.io/<your-repo>/`.

## 🎓 Overview

StudentHub is a single-page dashboard where you pick a student profile and get that student's own academic view - attendance, grades, quizzes, assignments, presentations, and an activity feed - alongside a separate admin-style "Students" section for searching, filtering, adding, editing, and deleting profiles.

There's no backend. It's a React + Vite front end with a small, deliberately-designed data layer: every number the dashboard shows (GPA, overall performance, attendance percentage, grade letters) is _calculated_ from raw records in `src/data/students.js`, not stored as a separate duplicated value. Changes you make in the UI persist to the browser's `localStorage`, so they survive a refresh without needing a database.

I built it to practice putting together a complete front-end product from scratch: a real component architecture, a small custom design system, working data visualization, and a CI pipeline that deploys it - not just a single page or a UI-kit demo.

## ✨ Features

- **Student profile selector** - a searchable grid of student cards; picking one loads that student's personal dashboard.
- **Overview dashboard** - metric cards (GPA, overall performance, attendance, quiz/assignment/presentation averages, pending work, completed credits) plus a performance-trend line chart and an attendance doughnut.
- **Academic performance view** - trend line across graded work, a per-subject bar chart, and a radar chart summarizing attendance/quizzes/assignments/presentations/coursework as one "skill breakdown."
- **Attendance view** - present/absent/late/excused breakdown with a per-course attendance bar list and a status message that reacts to the actual percentage.
- **Assignments, quizzes, and presentations views** - dedicated stat rows plus per-item cards or tables with status badges (Graded / Pending / Late) and, for presentations, written instructor feedback.
- **Courses view** - every enrolled course as a card with marks, grade letter, credit hours, and attendance.
- **Activity timeline** - a chronological feed of academic events with a staggered entrance animation.
- **Student management (CRUD)** - real-time search, filter chips (all / high performers / low performers / good attendance / poor attendance), a semester filter, and add / view / edit / delete, each backed by a modal or confirm dialog.
- **Notifications & toasts** - a per-student notification dropdown with unread counts and mark-as-read, plus toast confirmations for create/update/delete actions.
- **Settings** - a couple of real, working preferences (stored in `localStorage`), a log-out action, and a reset-to-seed-data option.
- **Fully responsive shell** - full sidebar on desktop, an icon-only rail on tablet, and a slide-in drawer on mobile; a header search that quick-switches between student profiles.
- **A small custom design system** - an olive/sand Tailwind palette (no default indigo/purple), a custom `<Select>` dropdown replacing native `<select>` elements, a custom toggle switch, and a styled scrollbar, all built by hand rather than pulled from a UI kit.

## 🧩 Concepts Demonstrated

| Area               | What's used                                                                                                                                                           |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| React              | Function components, hooks (`useState`, `useEffect`, `useMemo`, `useCallback`, `useContext`, `useRef`), controlled forms                                              |
| Custom hooks       | `useLocalStorage`, `useDebounce`, `useModal`, `useClickOutside`, `useStudents` (CRUD logic)                                                                           |
| State management   | React Context (`StudentContext`) for the roster, selected profile, and toast queue - no external state library                                                        |
| Data design        | Derived/computed values (GPA, attendance %, grade letters, performance tiers) instead of duplicated stored fields; client-side search, filtering, and form validation |
| Persistence        | `localStorage`, with graceful fallback if storage is unavailable or corrupted                                                                                         |
| Data visualization | Chart.js via `react-chartjs-2` - doughnut, line, bar, and radar charts                                                                                                |
| Animation          | GSAP for entrance and stagger transitions (cards, modals, timeline items)                                                                                             |
| Styling            | Tailwind CSS with a fully custom theme (colors, shadows, radii, keyframes) - no default palette                                                                       |
| Accessibility      | `aria-*` attributes on interactive controls, `role="dialog"` / `role="switch"` / `role="listbox"`, focus-visible outlines, `Escape`-to-close modals                   |
| Tooling            | Vite, Oxlint, npm                                                                                                                                                     |
| CI/CD              | GitHub Actions workflow that lints, builds, and deploys to GitHub Pages on every push to `main`                                                                       |

## 📁 Project Structure

```
studenthub/
├── .github/workflows/
│   └── deploy.yml          # CI: lint + build + publish dist/ to GitHub Pages
├── public/
│   ├── favicon.svg
│   └── .nojekyll            # tells GitHub Pages not to run Jekyll on the build output
├── index.html
├── src/
│   ├── main.jsx              # React root
│   ├── App.jsx                # <StudentProvider> + selector/dashboard switch
│   ├── index.css              # Tailwind layers, global scrollbar, focus styles
│   │
│   ├── pages/
│   │   ├── StudentSelection.jsx   # landing screen - profile grid
│   │   └── DashboardPage.jsx      # sidebar-driven section router for a selected student
│   │
│   ├── context/
│   │   └── StudentContext.jsx     # roster, selected student, toasts - the app's global state
│   │
│   ├── data/
│   │   └── students.js            # seed dataset: 7 students with full academic records
│   │
│   ├── hooks/
│   │   ├── useStudents.js         # CRUD operations, backed by useLocalStorage
│   │   ├── useLocalStorage.js
│   │   ├── useDebounce.js
│   │   ├── useModal.js
│   │   └── useClickOutside.js
│   │
│   ├── utils/
│   │   ├── calculations.js        # GPA, grades, attendance %, performance tiers - all derived
│   │   ├── helpers.js             # search/filter/validate
│   │   ├── constants.js           # thresholds, nav config, chart palette
│   │   └── chartSetup.js          # one-time Chart.js component registration
│   │
│   └── components/
│       ├── common/                # Button, Modal, Select, Badge, Avatar, Toast, SearchBar, Icon, ...
│       ├── layout/                # Sidebar, Header, DashboardLayout, NotificationsMenu, ProfileMenu
│       ├── students/               # StudentCard/Selector/Table/Form/Details/Management (CRUD UI)
│       ├── dashboard/               # Overview, AttendanceCard, PerformanceCard, ActivityTimeline, ...
│       └── charts/                   # AttendanceChart, PerformanceChart, SubjectChart, SkillsChart
│
├── tailwind.config.js       # custom color/shadow/radius/animation tokens
├── vite.config.js            # relative `base: './'` - see Deployment below
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) 20 or later
- npm 9 or later (ships with Node)

### Install & run

```bash
git clone <your-repo-url>
cd studenthub
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

### Build & preview

```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build locally
```

### Lint

```bash
npx oxlint src
```

### 🌐 Deployment

This repo includes `.github/workflows/deploy.yml`, which builds and publishes the app to GitHub Pages automatically on every push to `main` using GitHub's official Pages actions - no `gh-pages` branch, no extra dependencies.

**One-time setup:**

1. Push this project to a GitHub repository.
2. In the repo, go to **Settings → Pages → Source** and select **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab). The site publishes to `https://<your-username>.github.io/<your-repo>/`.

**Why it works from any subpath:** GitHub Pages serves a project site from `/<repo-name>/`, not from the domain root, which normally breaks absolute asset paths like `/favicon.svg`. This project sets `base: './'` in `vite.config.js` and references the favicon via `%BASE_URL%favicon.svg` in `index.html`, so every built asset resolves relative to wherever `index.html` is served from - no repo name to hardcode, no broken assets.

**If this project lives in a subfolder of a larger repo:** the workflow assumes `package.json` sits at the repo root. If not, prefix the `paths` filter, and the artifact `path: ./dist`, with your subfolder name (the workflow file has a comment marking exactly where).

## 📝 Notes

- **Client-only, by design.** There's no backend or database - everything lives in the browser's `localStorage`, per device. This is a front-end exercise, not a production student-records system.
- **The student selector isn't a login.** Anyone with the app open can select any profile; there's no authentication layer.
- **Editing is scoped to identity fields.** The Edit-student form updates name, email, program, semester, section, and similar fields - it intentionally doesn't let you hand-edit the nested per-course grade arrays, since a flat form can't safely rewrite structured data like that.
- **Newly added students get a simplified academic record.** Adding a student seeds one synthetic course/quiz/assignment/presentation from the form's marks/attendance/quiz/assignment/presentation inputs, rather than the five-course structure the seeded demo students have.
- **Avatars are remote images with a fallback.** Student photos load from Unsplash; if a URL ever fails, the `Avatar` component falls back to a colored initials badge automatically.
- **Single JS bundle.** The production build is one ~660 KB (~207 KB gzipped) chunk. Fine at this size; a candidate for route-based code-splitting if the app grows.
- **No automated tests yet.** CI currently runs lint + build on every push; unit/component tests would be the next thing I'd add.

**Ideas for later:** code-splitting by section, a real backend instead of `localStorage`, CSV/PDF export of a student's dashboard, dark mode, basic test coverage.

## 🙏 Acknowledgments

- [Unsplash](https://unsplash.com) - student profile photography
- [Font Awesome](https://fontawesome.com) - icon set
- [Google Fonts](https://fonts.google.com) - Plus Jakarta Sans and Manrope
- [Chart.js](https://www.chartjs.org) / [react-chartjs-2](https://react-chartjs-2.js.org) - charts
- [GSAP](https://gsap.com) - animation

## License

MIT - see [LICENSE](./LICENSE).
