# StudentHub

![React](https://img.shields.io/badge/React-19-61DAFB)
![Vite](https://img.shields.io/badge/Vite-8-646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-06B6D4)
![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384)
![License](https://img.shields.io/badge/license-MIT-green)

A front-end academic management and analytics dashboard for a fictional institute, built with React, Vite, and Tailwind CSS. Pick a student profile to see that student's attendance, grades, quizzes, assignments, presentations, and activity, or open the Students section to search, filter, add, edit, and delete profiles. There is no backend; all data is calculated in the browser and saved to `localStorage`.

## Live Demo

[https://stackiid.github.io/studenthub/](https://stackiid.github.io/studenthub/)

## Table of Contents

- [Features](#features)
- [Dashboard Sections](#dashboard-sections)
- [Seed Data](#seed-data)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [How the Numbers Are Calculated](#how-the-numbers-are-calculated)
- [Architecture](#architecture)
- [Data Storage](#data-storage)
- [Design System](#design-system)
- [Responsive Design](#responsive-design)
- [Accessibility](#accessibility)
- [SEO](#seo)
- [Deployment](#deployment)
- [Performance Considerations](#performance-considerations)
- [Known Limitations](#known-limitations)
- [License](#license)
- [Acknowledgements](#acknowledgements)

## Features

- Landing screen with a searchable grid of student profile cards (search by name, ID, or program)
- Per-student dashboard with an overview of eight metric cards: overall performance, attendance, quiz average, assignment average, presentation average, current GPA, completed credits, and pending work
- Line, doughnut, bar, and radar charts drawn with Chart.js
- Dedicated views for academic performance, attendance, assignments, quizzes, presentations, courses, and an activity timeline
- Student management with a table, live search, five filter chips (all, high performers, low performers, good attendance, poor attendance), a semester filter, and add, view, edit, and delete actions
- Form validation for the add and edit student forms
- Per-student notification menu with an unread count and mark-as-read
- Header search for switching quickly to another student
- Toast messages for create, update, and delete actions, and confirmation dialogs for destructive actions
- Settings panel with two preference switches, a log-out button, and a reset-to-demo-data button
- Help panel with frequently asked questions
- Entrance animations built with GSAP on section changes, dialogs, student cards, and the timeline
- Custom-built UI components (select dropdown, toggle switch, modal, toast, avatar with an initials fallback) with no UI kit

## Dashboard Sections

| Section | Content |
| --- | --- |
| Overview | Academic profile, eight metric cards, performance and attendance charts |
| Students | Roster table with search, filters, and add, view, edit, and delete |
| Academic Performance | Performance trend line, per-subject bar chart, and a radar summary |
| Attendance | Present, absent, late, and excused breakdown, with per-course attendance |
| Assignments | Assignment statistics and a list with Graded, Pending, and Late statuses |
| Quizzes | Quiz statistics and score list |
| Presentations | Communication, technical, and presentation scores with written feedback |
| Courses | Academic profile and a card for every enrolled course |
| Activity | Chronological timeline of academic events |
| Settings and Help | Preferences, log out, reset demo data, and FAQs (pinned at the bottom of the sidebar) |

## Seed Data

`src/data/students.js` contains seven fictional students at Al-Sadiq Institute of Technology, all enrolled in BS Computer Science from semester 1 to semester 7. Each record includes courses, an attendance breakdown, quizzes, assignments, presentations, an activity feed, and notifications. All names and records are sample content.

## Tech Stack

| Category | Technology |
| --- | --- |
| UI library | React 19 (JavaScript with JSX) |
| Build tool | Vite 8 with `@vitejs/plugin-react` |
| Styling | Tailwind CSS 3 with PostCSS and Autoprefixer, using a custom theme |
| Charts | Chart.js 4 through `react-chartjs-2` |
| Animation | GSAP 3 |
| Icons | Font Awesome Free (SVG packages with `@fortawesome/react-fontawesome`) |
| Fonts | Google Fonts: Plus Jakarta Sans (body) and Manrope (display) |
| Linting | oxlint |
| State | React Context and custom hooks, with no external state library |
| Storage | Browser `localStorage` |

## Project Structure

```text
studenthub/
|-- .github/workflows/
|   `-- deploy.yml                 # Lint, build, and deploy to GitHub Pages
|-- public/
|   |-- favicon.svg
|   `-- .nojekyll
|-- src/
|   |-- components/
|   |   |-- charts/                # AttendanceChart, PerformanceChart, SubjectChart, SkillsChart
|   |   |-- common/                # Button, Modal, Select, Badge, Avatar, SearchBar, ToastStack, and more
|   |   |-- dashboard/             # Overview, attendance, performance, analytics panels, settings, help
|   |   |-- layout/                # DashboardLayout, Sidebar, Header, NotificationsMenu, ProfileMenu
|   |   `-- students/              # Selector, card, table, form, details, and management views
|   |-- context/
|   |   `-- StudentContext.jsx     # Roster, selected student, and toast state
|   |-- data/
|   |   `-- students.js            # Seed dataset
|   |-- hooks/                     # useStudents, useLocalStorage, useDebounce, useModal, useClickOutside
|   |-- pages/
|   |   |-- StudentSelection.jsx   # Landing screen
|   |   `-- DashboardPage.jsx      # Section switching for the selected student
|   |-- utils/                     # calculations, helpers, constants, chartSetup
|   |-- App.jsx
|   |-- index.css
|   `-- main.jsx
|-- index.html
|-- postcss.config.js
|-- tailwind.config.js
|-- vite.config.js
|-- .oxlintrc.json
|-- package.json
|-- LICENSE                        # MIT License
`-- README.md
```

## Prerequisites

- Node.js 20 or later (the GitHub Actions workflow uses Node 20)
- npm
- An internet connection for the Google Fonts stylesheet and the student photographs

## Getting Started

Clone the repository, install dependencies, and start the development server:

```bash
git clone https://github.com/stackiid/studenthub.git
cd studenthub
npm install
npm run dev
```

Open the local URL that Vite prints, typically `http://localhost:5173`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite development server with hot reload |
| `npm run build` | Builds the production bundle to `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs oxlint |

## How the Numbers Are Calculated

Values such as GPA and attendance percentage are derived from the raw records in `src/utils/calculations.js` and are not stored separately.

| Value | Calculation |
| --- | --- |
| Course average and GPA | Credit-hour weighted average of course marks and grade points |
| Overall performance | Course average 55%, assignment average 20%, quiz average 15%, presentation average 10% |
| Attendance percentage | Present days divided by all recorded days (present, absent, late, excused) |
| Presentation score | Average of communication, technical, and presentation scores |
| Pending work | Assignments marked Pending or Late |

Grades follow a fixed scale from A+ (90 and above, 4.0 points) down to F (below 50, 0 points). A student counts as a high performer at 80% overall or higher and a low performer below 60%. Attendance is good at 80% or higher and poor below 70%. These thresholds live in `src/utils/constants.js`.

## Architecture

- **State:** `StudentContext` combines the roster (from the `useStudents` hook), the selected student, and a toast queue, and exposes them to the whole app
- **Rendering:** `App.jsx` shows `StudentSelection` until a student is selected, then `DashboardPage`. The dashboard keeps the active section in component state and swaps views with a `switch` statement, so there is no router and no per-section URL
- **Hooks:** `useLocalStorage` persists state, `useDebounce` delays search input by 200 ms, `useModal` manages dialogs, and `useClickOutside` closes dropdowns
- **Chart setup:** `chartSetup.js` registers the required Chart.js components once at startup
- **Utilities:** `helpers.js` contains search, filter, and form validation functions, and `constants.js` holds thresholds, navigation items, and the chart palette

## Data Storage

| Key | Contents |
| --- | --- |
| `studenthub:students` | The roster, including any students added, edited, or deleted |
| `studenthub:selected` | The id of the currently selected student |
| `studenthub:pref-email` | State of the email alerts switch |
| `studenthub:pref-compact` | State of the compact cards switch |

Reads are wrapped in `try/catch`, and the roster is validated before use, so corrupted or unavailable storage falls back to the seed data. The Reset demo data button removes the roster key and reloads the page.

## Design System

The theme is defined in `tailwind.config.js`.

| Group | Details |
| --- | --- |
| Colors | Custom `olive` and `sand` scales, `cream`, and `rust`, `amber`, and `clay` accents, replacing the default palette |
| Typography | `font-sans` (Plus Jakarta Sans) and `font-display` (Manrope) |
| Shape and depth | Custom radii and four shadows (`soft`, `card`, `lift`, `modal`) |
| Animation | `toast-in` and `dropdown-in` keyframes |
| Charts | A shared palette in `constants.js` taken from the same olive tokens |

## Responsive Design

| Viewport | Behavior |
| --- | --- |
| Mobile | The sidebar becomes a slide-in drawer opened from the header |
| Tablet (`md`) | The sidebar shows as a narrow icon-only rail |
| Desktop (`lg` and up) | The sidebar is shown at full width with labels |

Student cards use one to four columns depending on screen width.

## Accessibility

Implemented practices visible in the code:

- `lang="en"` on the root element
- `role="dialog"` and `aria-modal` on modals, with Escape to close and focus moved to the dialog on open
- `role="switch"` and `aria-checked` on the settings toggles
- `aria-label` on icon buttons, including an unread count on the notifications button
- `aria-current="page"` on the active sidebar item
- Visible `:focus-visible` outlines
- An initials fallback with `role="img"` when a student photo fails to load

No accessibility audit or WCAG conformance level is claimed.

## SEO

`index.html` includes a title, meta description, viewport meta tag, and an SVG favicon. It does not include Open Graph tags, a canonical URL, a sitemap, or `robots.txt`.

## Deployment

`.github/workflows/deploy.yml` builds and publishes the app to GitHub Pages on pushes to `main` that touch source, public, config, or workflow files. It installs with `npm ci`, runs `npx oxlint src`, builds, and deploys with the official Pages actions. It can also be started manually from the Actions tab.

One-time setup: in the repository, open Settings, then Pages, and set the source to GitHub Actions.

`vite.config.js` sets `base: "./"` and the favicon uses `%BASE_URL%`, so the built site loads its assets correctly from a project sub-path such as `/studenthub/`. Because the app has no router, no single-page fallback is needed.

## Performance Considerations

- All charts and views are bundled into a single JavaScript file, with no route-based code splitting
- Search inputs are debounced by 200 ms
- Student photographs load from Unsplash, so first views depend on that external host
- Derived values are recalculated from raw records, which is simple and fast at this data size

## Known Limitations

- There is no backend or authentication: selecting a student profile is not a login, and anyone with the app open can view any profile
- Data lives only in the current browser's `localStorage` and is not shared between devices
- The email alerts and compact cards switches save their state but no other part of the code reads those values, so they do not change the interface
- The Reset demo data button shows a "Changes saved." toast just before it reloads the page
- The edit form changes identity fields only; marks and attendance fields appear only when adding a student, and nested course, quiz, and assignment records cannot be edited
- A newly added student gets one generated course, quiz, assignment, and presentation based on the form's numbers, plus 60 generated attendance records
- Modals move focus to the dialog but do not trap Tab focus inside it
- There are no per-section URLs, so the browser Back button does not move between dashboard sections
- No automated tests are included

## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.

Copyright (c) 2026 UBAID AHMAD

## Acknowledgements

- Student photographs from [Unsplash](https://unsplash.com)
- Charts by [Chart.js](https://www.chartjs.org) and [react-chartjs-2](https://react-chartjs-2.js.org)
- Animation library: [GSAP](https://gsap.com)
- Icons from [Font Awesome](https://fontawesome.com)
- Typefaces from [Google Fonts](https://fonts.google.com): Plus Jakarta Sans and Manrope
