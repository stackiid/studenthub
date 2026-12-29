# Contributing to StudentHub

## Prepare a change

Follow the [local setup](README.md#run-locally). Use a separate browser profile when testing destructive actions. A saved roster takes precedence over changes to [the sample records](src/data/students.js).

Give each pull request one purpose. Include a short reproduction for a bug or describe the task a new feature helps someone complete. Keep examples fictional, including names, email addresses and IDs.

## Find the right place to work

| Change                | Start here                                              | Check alongside it                                                                            |
| --------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Academic calculations | [Calculation functions](src/utils/calculations.js)      | [Grade scale](src/utils/constants.js), overview cards, charts and student filters             |
| Form fields           | [Student form](src/components/students/StudentForm.jsx) | [Validation](src/utils/helpers.js), [record creation](src/hooks/useStudents.js) and edit mode |
| Profile selection     | [Student context](src/context/StudentContext.jsx)       | Header search, logout, reload and deletion of the active profile                              |
| Dashboard section     | [Dashboard page](src/pages/DashboardPage.jsx)           | Navigation labels, the mobile menu and the selected profile                                   |
| Public page details   | [HTML entry point](index.html)                          | [Sitemap](public/sitemap.xml) and [sharing checks](docs/DEPLOYMENT.md#check-link-previews)    |

Use the shared calculation functions when displaying a metric in another view. If a record changes shape, account for data that people already have in browser storage. The [data model](docs/DATA_MODEL.md) describes what the app reads.

## Check the result

```bash
npm run lint
npm run build
npm run preview
```

Follow the relevant [manual checks](docs/TESTING.md) against the preview server. For a numerical change, include the inputs and expected result. For an interface change, check both a narrow screen and a desktop layout.

## Submit a pull request

Target `main`. Describe the user-visible change, the checks you ran and any effect on saved profiles. Update the relevant guide if a label, calculation or workflow changes. Keep generated builds, installed dependencies and personal records out of commits.

Send sensitive reports through the [security reporting process](SECURITY.md).
