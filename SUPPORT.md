# StudentHub support

## Profile and roster issues

| Symptom                                             | What to check                                                                                                                               |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| The site opens straight to a dashboard              | The browser remembers the last selected profile. Choose **Settings > Log out** to return to the selector.                                   |
| A student is missing from the table                 | Clear the roster search, choose **All Students** and set **All Semesters**. A profile must match all active conditions.                     |
| A student is missing from the header search         | The switcher excludes the active profile and lists up to five other matches. Search by student ID to narrow the list.                       |
| The action buttons are missing on a phone           | Scroll horizontally inside the students table to reach **Actions**.                                                                         |
| Changes disappear on another device or after reload | Check the browser profile, site address and local storage permissions. The app keeps a separate roster for each browser profile and origin. |
| Reset opens the same student again                  | Reset restores the sample roster. A saved ID that still exists opens its dashboard again.                                                   |
| A portrait shows initials                           | The profile has no image, or the browser could not load its remote image. The academic records remain available.                            |

## Understanding unexpected results

**Overall Performance** includes quizzes, assignments and presentations as well as course marks. **Average Marks** in Academic Performance uses only credit-weighted courses. See the [worked example](docs/ACADEMIC_METRICS.md#worked-example).

**Pending Work** counts both late and pending assignments. The **Pending** figure in Assignments counts only the pending ones. A late assignment can already have a mark.

The two preference switches save their positions. Email delivery and changes to card spacing are unavailable.

## Restore a missing roster

If you can reach the dashboard, use **Settings > Reset demo data** to discard local changes and recover the sample roster.

If the selector stays empty after clearing the search, the last profile may have been deleted. Close other StudentHub tabs. In the browser's developer tools, open **Application** or **Storage**, select the site's local storage, remove only `studenthub:students` and reload. This also discards any locally added profiles. There is no individual undo or remote backup.

## Report a problem

Check the [existing issues](https://github.com/stackiid/studenthub/issues) before filing a report. Include the page or section, steps to reproduce, expected result, observed result, browser and screen size. For a build problem, include the command and the first relevant error.

Use sample profiles in examples. Follow [Security](SECURITY.md) for reports involving unintended access to data.

[User guide](docs/USER_GUIDE.md) · [Local setup](README.md#run-locally) · [Deployment help](docs/DEPLOYMENT.md)
