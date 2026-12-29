# Testing StudentHub

The repository provides lint and build commands. The checks below are manual. Use a fresh browser profile so saved changes do not affect the expected results or put an existing roster at risk.

## Prepare the build

From the directory containing [package.json](../package.json), run the following commands.

```bash
npm ci
npm run lint
npm run build
npm run preview
```

Open the address printed by Vite. Confirm that the profile selector displays seven cards. Check the browser console for application errors. If remote portraits are unavailable, the cards should still show initials and remain selectable.

## Verify the sample data

Search for `ASIT-26-CS-014` and open Ayesha Rahman. Compare the eight overview values with the first row below. On a desktop, use the header search to switch to Omar Siddiqui and check the second row.

| Student       | Overall | Attendance |  Quiz | Assignment | Presentation |  GPA |   Credits | Pending work |
| ------------- | ------: | ---------: | ----: | ---------: | -----------: | ---: | --------: | -----------: |
| Ayesha Rahman |     84% |      92.2% | 72.5% |      88.7% |        86.8% | 3.57 |  0 of 130 |            1 |
| Omar Siddiqui |   87.2% |      65.6% |   95% |        81% |        81.3% | 3.76 | 15 of 130 |            2 |

In Omar's **Assignments**, confirm that one item is late and another is pending. Use [the sample data](../src/data/students.js) to investigate unexpected values.

Open **Academic Performance**. Check that the trend, subject marks and skill breakdown update when you switch students. Select **Attendance** and compare the chart totals with the session counts.

## Check the roster

1. Open **Students** and choose **High Performers**. Four rows should remain.
2. Choose **Semester 4**. Bilal Ahmad should be the only match.
3. Select **All Semesters**, then **Poor Attendance**. Expect only Omar Siddiqui.
4. Choose **Low Performers**. Expect **No students found**.
5. Restore **All Students**. Search by a partial name, then clear the field. Confirm that all seven rows return.

## Exercise profile changes

Use a new fictional record. Try saving with missing required fields first, then enter a valid name, email, student ID and program. Enter 80 for marks and 75 for attendance, leaving the optional scores blank.

| Action                                     | Expected result                                                       |
| ------------------------------------------ | --------------------------------------------------------------------- |
| Save the new profile                       | An eighth row appears. The active student remains selected.           |
| Open the new student's dashboard           | Overall performance is 80%, attendance is 75%, and GPA is 3.40.       |
| Edit the name and reload                   | The changed name remains on Overview. Academic results stay the same. |
| Choose **Delete student**, then **Cancel** | The row and dashboard remain available.                               |
| Confirm deletion of the active profile     | The selector returns with the seven original profiles.                |

## Check persistence and small screens

- On Ayesha's profile, mark an unread notification as read and reload. Confirm the unread count stays lower.
- Choose **Settings > Log out**. The selector should open with the roster intact.
- At a phone width, open the navigation menu, select **Students** and scroll the table horizontally to reach **Actions**.
- Use the keyboard to open a profile, navigate to **Students** and open a dialog. Press Escape to close it. Dialog focus can move outside the panel when tabbing.
- In a disposable browser profile only, confirm **Reset demo data**. The sample records and original notifications should return after reload.

For changes to the HTML head or public assets, run the [deployment checks](DEPLOYMENT.md#check-link-previews). Include the section, test inputs and observed values in any [issue report](../SUPPORT.md).
