# StudentHub

StudentHub is an academic dashboard for reviewing grades, attendance and outstanding coursework. Start with a roster of seven fictional computer science students, open a profile and follow each summary figure back to the records behind it.

[Open StudentHub](https://stackiid.github.io/studenthub/) · [Run locally](#run-locally) · [User guide](docs/USER_GUIDE.md) · [Report a problem](SUPPORT.md)

## Explore the dashboard

Search for **Omar Siddiqui**. His profile shows **87.2% overall performance** and **65.6% attendance**. Open **Students** and try **High Performers**, then **Poor Attendance**. Omar appears in both lists because attendance has its own threshold and carries no weight in the academic score.

| Question                           | Where to look                                                                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Which subjects need attention?     | **Academic Performance** compares course marks, plots graded work over time and highlights the strongest and weakest subjects. |
| How often did the student attend?  | **Attendance** separates present, absent, late and excused sessions and lists rates by course.                                 |
| What is still due?                 | **Assignments** shows deadlines, marks and submission status. **Overview** counts pending and late work together.              |
| How did the student earn that GPA? | **Courses** lists the marks and credit hours used in the calculation.                                                          |
| What changed recently?             | **Activity** lists recorded events. The notification bell opens messages for the selected student.                             |

The demo stores changes in the current browser. Anyone who can open it can select and edit profiles. Use fictional records only. See [Privacy](PRIVACY.md) for storage and reset details.

## Run locally

Use Node.js 20.19 or later in the 20.x line, or 22.12 or later, with npm. If you already have the source archive, extract it and start with `npm ci` in the directory containing `package.json`.

```bash
git clone https://github.com/stackiid/studenthub.git
cd studenthub
npm ci
npm run dev
```

Open the local address printed by Vite. The sample roster ships with the app. Setup requires no database, account or environment file.

| Command           | Purpose                                    |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Start the development server.              |
| `npm run lint`    | Check the project with Oxlint.             |
| `npm run build`   | Generate the static site in `dist/`.       |
| `npm run preview` | Serve the latest production build locally. |

## How StudentHub works

### Opening a profile

StudentHub saves the selected profile's internal ID. A reload opens **Overview** when that ID still belongs to a student. **Log out** clears the selection and keeps the roster.

```mermaid
flowchart TD
    A["Load roster"] --> C{"ID found?"}
    B["Read saved ID"] --> C
    C -->|Yes| D["Open Overview"]
    C -->|No| E["Show the profile selector"]
    E --> F["Save selection"]
    F --> D
    D -->|Log out| E
```

### Finding students

The search box inside **Students** works together with a performance or attendance filter and the semester selector. The search box in the dashboard header switches profiles.

```mermaid
flowchart TD
    A["Search text"] --> D["Filter roster"]
    B["Performance or attendance"] --> D
    C["Semester"] --> D
    D --> E{"Any matches?"}
    E -->|Yes| F["Show matching rows"]
    E -->|No| G["Clear or adjust filters"]
    G --> D
```

### Reading academic results

GPA uses the grade point for each course. Overall performance draws on four percentage averages. A change in quiz scores can move overall performance while GPA stays the same.

```mermaid
flowchart TD
    A["Course marks and credits"] --> B["Grade points"]
    B --> C["Credit-weighted GPA"]
    A --> D["Course average"]
    D -->|55%| E["Overall performance"]
    F["Assignments"] -->|20%| E
    G["Quizzes"] -->|15%| E
    H["Presentations"] -->|10%| E
```

The [academic metrics reference](docs/ACADEMIC_METRICS.md) includes the grade scale, rounding rules and a worked example.

### Updating the roster

**Add Student** creates an initial academic record. **Edit student** changes profile and enrollment details. The app keeps the existing course and assessment history when you edit a profile.

```mermaid
flowchart TD
    B["Add or edit"] --> C{"Valid fields?"}
    C -->|No| B
    C -->|Yes| D["Update the roster"]
    A["Delete"] --> E{"Confirmed?"}
    E -->|Delete| D
    E -->|Cancel| G["Keep profile"]
    D --> F["Save if storage is available"]
```

## Development and publishing

React Context holds the roster and active profile. JavaScript functions calculate the dashboard values, and Chart.js renders the charts through `react-chartjs-2`. Tailwind CSS defines the layout and color palette. GSAP animates profile cards, dialogs and section changes.

The [Pages workflow](.github/workflows/deploy.yml) installs dependencies, lints the source and publishes the Vite build. Dashboard sections share [one public URL](https://stackiid.github.io/studenthub/). A link to the site carries no profile ID or search query.

## Documentation

| Guide                                        | Use it to                                                       |
| -------------------------------------------- | --------------------------------------------------------------- |
| [User guide](docs/USER_GUIDE.md)             | Switch profiles, filter the roster and manage sample students.  |
| [Academic metrics](docs/ACADEMIC_METRICS.md) | Reproduce the scores, attendance rates and filter thresholds.   |
| [Architecture](docs/ARCHITECTURE.md)         | Trace state changes from a component to browser storage.        |
| [Data model](docs/DATA_MODEL.md)             | Understand the student record and add consistent sample data.   |
| [Testing](docs/TESTING.md)                   | Check calculations, profile changes and mobile navigation.      |
| [Deployment](docs/DEPLOYMENT.md)             | Publish to GitHub Pages and verify search and sharing metadata. |

For project maintenance, see [Contributing](CONTRIBUTING.md), [Support](SUPPORT.md), [Security](SECURITY.md) and [Privacy](PRIVACY.md).

## License and credits

StudentHub is distributed under the [MIT License](LICENSE). Copyright 2026 Ubaid Ahmad.

Sample portraits come from [Unsplash](https://unsplash.com). [Google Fonts](https://fonts.google.com) serves Manrope and Plus Jakarta Sans. [Font Awesome](https://fontawesome.com) supplies the interface icons.
