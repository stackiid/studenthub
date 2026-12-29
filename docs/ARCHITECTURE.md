# Application architecture

StudentHub is a client-side React application. Vite builds one HTML entry point and its assets. React owns the current view, and the browser holds the working copy of the roster.

## Startup and navigation

[main.jsx](../src/main.jsx) mounts the app in React Strict Mode. [App.jsx](../src/App.jsx) loads the shared chart setup and wraps the application shell and toast stack in `StudentProvider`.

The provider looks up the selected internal ID in the current roster. A match opens [DashboardPage](../src/pages/DashboardPage.jsx). Otherwise, [StudentSelection](../src/pages/StudentSelection.jsx) displays the profile cards.

The dashboard owns `activeSection` and the header search text. It uses the section identifiers in [constants.js](../src/utils/constants.js) to choose a title and a panel. Switching students keeps the dashboard mounted. Logging out unmounts it, so the next selection opens **Overview**.

## Follow a roster edit

1. [StudentManagement](../src/components/students/StudentManagement.jsx) opens the form with the selected row.
2. [StudentForm](../src/components/students/StudentForm.jsx) checks the fields with `validateStudentForm` from [helpers.js](../src/utils/helpers.js). Edit mode skips the initial academic inputs.
3. [StudentContext](../src/context/StudentContext.jsx) delegates the change to [useStudents](../src/hooks/useStudents.js) and adds a toast.
4. The hook replaces the matching record by internal ID. The provider resolves the active student against the updated array.
5. React renders the revised profile. [useLocalStorage](../src/hooks/useLocalStorage.js) serializes the new roster in an effect. A toast confirms the in-memory action even if the subsequent storage write fails.

Deletion follows the same path. When the removed ID is active, the provider also clears the selection. Notification updates modify the matching message inside one student's record.

## Search and filtering

The selector and roster table wait 200 milliseconds after a query change before filtering. The header switcher searches immediately, skips the active student and shows up to five results.

All three use the same case-insensitive substring search. The table applies the academic filter and semester constraint to the search results. Semester options come from the full roster, so narrowing a search leaves the available semesters intact.

## Charts and layout

[chartSetup.js](../src/utils/chartSetup.js) registers the Chart.js elements, scales and plugins once. The components in [charts](../src/components/charts) prepare the datasets for `react-chartjs-2`.

| Component          | Data supplied to the chart                        |
| ------------------ | ------------------------------------------------- |
| `PerformanceChart` | Quiz scores and marked assignments sorted by date |
| `SubjectChart`     | Course labels and marks                           |
| `AttendanceChart`  | Session counts for each attendance status         |
| `SkillsChart`      | Attendance and the four academic averages         |

[Tailwind configuration](../tailwind.config.js) defines typography, colors and shadows. The chart palette lives in [constants.js](../src/utils/constants.js). Shared controls live in [common](../src/components/common), including the modal, confirmation dialog, custom select and avatar fallback.

## State boundaries

The roster, selected ID and settings switches can survive a reload. Open dialogs, search terms, section selection and toasts last only while their components remain mounted. Each tab reads its own initial state. There is no listener to merge concurrent roster edits from other tabs.

[Data model](DATA_MODEL.md) · [Academic metrics](ACADEMIC_METRICS.md) · [Contributing](../CONTRIBUTING.md)
