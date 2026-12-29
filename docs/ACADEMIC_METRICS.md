# Academic metrics

The dashboard calculates results from each student's courses, assessments and attendance counts. The formulas live in [calculations.js](../src/utils/calculations.js). The [grade scale and thresholds](../src/utils/constants.js) define the boundaries used below.

## Overall performance

The calculation rounds each category average to one decimal place, applies the weights and rounds the final percentage to one decimal place.

| Category      | Weight | Calculation                                                                                                                                 |
| ------------- | -----: | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Courses       |    55% | Sum each course mark multiplied by its credit hours, then divide by total credit hours.                                                     |
| Assignments   |    20% | Convert each recorded mark to a percentage of the maximum, then average the percentages. A zero counts. An unmarked assignment is excluded. |
| Quizzes       |    15% | Average the individual quiz percentages. A ten-point quiz and a twenty-point quiz have equal weight.                                        |
| Presentations |    10% | For each presentation, average Communication, Technical and Overall. Then average the presentation results.                                 |

An empty category contributes zero. Its weight stays fixed. Attendance is reported separately. **Average Marks** in Academic Performance is the course component alone.

## Grade points and GPA

Convert each course mark to a grade point using the highest minimum it meets. Multiply each grade point by its course credit hours. Divide the sum by total credit hours and round to two decimal places. Both GPA and course average return zero when total credit hours are zero.

| Minimum mark | Grade | Points |
| -----------: | :---: | -----: |
|          90% |  A+   |    4.0 |
|          85% |   A   |    3.7 |
|          80% |  A-   |    3.4 |
|          75% |  B+   |    3.1 |
|          70% |   B   |    2.8 |
|          65% |  B-   |    2.5 |
|          60% |  C+   |    2.2 |
|          55% |   C   |    1.9 |
|          50% |   D   |    1.5 |
|           0% |   F   |    0.0 |

**Completed Credits** and the credits required for the degree come directly from the profile. GPA uses only the courses listed in that profile.

## Worked example

Ayesha Rahman's five courses total 14 credit hours. The first four carry three credits each. Islamic Studies carries two.

| Result              | Arithmetic                                               | Display |
| ------------------- | -------------------------------------------------------- | ------: |
| Course average      | `(88 × 3 + 82 × 3 + 79 × 3 + 91 × 3 + 85 × 2) ÷ 14`      |     85% |
| GPA                 | `(3.7 × 3 + 3.4 × 3 + 3.1 × 3 + 4.0 × 3 + 3.7 × 2) ÷ 14` |    3.57 |
| Overall performance | `85 × 0.55 + 88.7 × 0.20 + 72.5 × 0.15 + 86.8 × 0.10`    |     84% |
| Attendance          | `59 ÷ (59 + 2 + 2 + 1) × 100`                            |   92.2% |

## Attendance and roster filters

Attendance is the percentage of sessions recorded as present. Absent, late and excused sessions count toward the total. With no recorded sessions the result is zero. The app rounds to one decimal place before applying the thresholds.

| Roster filter   | Rule                             | Matches in the sample roster |
| --------------- | -------------------------------- | ---------------------------: |
| High Performers | Overall performance at least 80% |                            4 |
| Low Performers  | Overall performance below 60%    |                            0 |
| Good Attendance | Attendance at least 80%          |                            5 |
| Poor Attendance | Attendance below 70%             |                            1 |

A performance score of exactly 60% falls in **Average Performer**. Exactly 70% attendance is **Fair**. Course attendance is stored individually, so its average can differ from the rate calculated from session counts.

## Deadlines and charts

**Overview > Pending Work** counts assignments marked `Pending` or `Late`. **Assignments > Pending** counts only `Pending`. Omar Siddiqui has one of each. His late worksheet earned 36 out of 50, so it also contributes to the assignment average.

The **Performance Trend** chart plots quiz dates and the due dates of assignments with marks. Each point represents an individual score rounded to a whole percent. **Skill Breakdown** compares attendance with the four academic category averages.

[User guide](USER_GUIDE.md) · [Test cases](TESTING.md) · [Project overview](../README.md)
