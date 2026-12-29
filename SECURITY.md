# Security

StudentHub is a public demonstration of an academic dashboard. The sample records are part of the downloadable application. Profile selection provides no identity verification, access roles or separation between students.

## Appropriate use

Use fictional names, contact details, marks and attendance records. Anyone with access to the browser profile can inspect or modify saved values. A change to an academic record affects the displayed metrics immediately and carries no independent verification.

Keep credentials, private datasets and service keys out of the source, public directory and generated site. The [privacy guide](PRIVACY.md) describes local storage and external resource requests.

## Report a concern

Open the [repository security page](https://github.com/stackiid/studenthub/security). If **Report a vulnerability** is available, use it for a private report. Otherwise, ask the maintainer for a private contact channel through a [repository issue](https://github.com/stackiid/studenthub/issues) without disclosing the sensitive details.

Include the following in the private report.

- The affected screen and whether you used the public site or a local build.
- The browser, operating system and, for a local build, the commit you tested.
- The shortest reproduction you can provide using the bundled profiles or invented data.
- What you expected, what happened and which data or actions were affected.

Remove personal information, cookies, access tokens and browser storage contents from logs or attachments. Report ordinary display and calculation issues through [Support](SUPPORT.md).
