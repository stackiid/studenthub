# Student data model

[students.js](../src/data/students.js) exports `initialStudents`, the seven profiles that populate a fresh browser. Each student owns their academic records, messages and activity. The app saves the roster as a single JSON array.

## Profile fields

| Fields                                                      | Purpose                                                                                                                            |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                        | Internal string key used for selection, updates and deletion. Keep it unique and stable.                                           |
| `studentId`                                                 | Editable institute identifier shown in the UI, such as `ASIT-26-CS-014`. The form checks that it is present but allows duplicates. |
| `name`, `email`, `gender`, `image`                          | Profile details. A blank or unavailable portrait falls back to initials.                                                           |
| `institute`, `department`, `program`, `semester`, `section` | Enrollment details. Store semester as a number from 1 through 8.                                                                   |
| `enrollmentDate`, `academicStatus`                          | Enrollment date and the status badge on the academic profile.                                                                      |
| `completedCredits`, `totalCreditsRequired`                  | Recorded progress toward the degree.                                                                                               |
| `attendance`                                                | An object containing counts for `present`, `absent`, `late` and `excused` sessions.                                                |

The browser saves `id` in `studenthub:selected`. Editing `studentId` leaves this selection intact. The roster search checks the visible student ID.

## Records within a profile

Use an array for each collection, including empty collections. Each entry needs an `id` unique within its collection. Dates in the sample data use `YYYY-MM-DD`.

| Collection      | Fields in addition to `id`                                                                         | Meaning                                                                                 |
| --------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `courses`       | `name`, `code`, `instructor`, `creditHours`, `marks`, `attendance`                                 | Marks and per-course attendance are percentages.                                        |
| `quizzes`       | `title`, `course`, `score`, `maxScore`, `date`                                                     | The score is measured against the available points.                                     |
| `assignments`   | `title`, `course`, `dueDate`, `status`, `marks`, `maxMarks`, `grade`                               | Use `null` for unmarked work. Status can be `Pending`, `Late`, `Submitted` or `Graded`. |
| `presentations` | `title`, `course`, `date`, `communicationScore`, `technicalScore`, `presentationScore`, `feedback` | The three scores contribute equally to the presentation result.                         |
| `activity`      | `type`, `title`, `description`, `date`                                                             | Dated entries for the timeline.                                                         |
| `notifications` | `type`, `title`, `message`, `date`, `read`                                                         | Setting `read` to `true` removes the message from the unread count.                     |

Assessment records store the course name as text. Keep it consistent with `courses[].name` when editing the sample data. Use positive maxima for quizzes and assignments so their percentages are defined.

## Records created by the form

[useStudents.js](../src/hooks/useStudents.js) creates one three-credit course, one quiz, one graded assignment and one presentation. The course code is `GEN-101`. Unspecified assessment scores inherit the entered marks, including when the marks are zero. The presentation score fills all three criteria.

The new profile starts with zero completed credits out of 130, one activity entry and an empty notification list. Dates come from the current UTC day.

The entered attendance percentage becomes the course rate. For the profile totals, the app rounds `60 × percentage ÷ 100` to the nearest whole session. Remaining sessions count as absent. For example, entering 92% creates 55 present and 5 absent sessions. The resulting profile rate is 91.7%, while the course retains 92%.

## Loading an existing roster

The storage hook falls back to the initial value when it cannot read or parse JSON. The roster check accepts arrays whose entries have string IDs and names. An empty array passes that check. The check does not validate nested records, so provide all required collections when editing the source.

Existing saved profiles take priority over changes to `initialStudents`. Use a fresh browser profile to inspect a revised sample roster without losing local data.

[Privacy and storage keys](../PRIVACY.md) · [Architecture](ARCHITECTURE.md) · [Testing](TESTING.md)
