# Privacy and local data

StudentHub uses a fictional student roster. Anyone with access to the same browser profile can open the dashboard, read its records and change them. Use sample data for demonstrations.

## What the browser saves

The app writes the following values to `localStorage` when browser storage is available.

| Key                       | Contents                                                                          |
| ------------------------- | --------------------------------------------------------------------------------- |
| `studenthub:students`     | The roster, profile edits, academic records, activity and notification read state |
| `studenthub:selected`     | The internal ID of the selected student, or `null` after logout                   |
| `studenthub:pref-email`   | The saved state of **Email notification alerts**                                  |
| `studenthub:pref-compact` | The saved state of **Compact metric cards**                                       |

Search terms, open dialogs and the current section live in memory. StudentHub has no account service, cloud backup or device synchronization. If a storage write fails, the change can remain visible until reload and then disappear.

Storage belongs to the browser profile and site origin. The deployed site and a local development server have separate stores. Pages at different paths on `https://stackiid.github.io` share an origin, so the project path does not isolate its storage.

## Network requests

GitHub Pages serves the published site. Google Fonts supplies the font stylesheet and font files. The sample portrait URLs point to Unsplash. These hosts receive standard browser requests for their resources.

StudentHub processes searches and roster edits in the browser. Its application code has no endpoint for uploading the roster or sending notification emails. Choosing a profile does not put its ID in the page URL.

## Clear saved information

- **Log out** returns to profile selection. The roster and preferences remain.
- **Settings > Reset demo data** removes the saved roster and reloads the original seven profiles. This discards local additions and edits, including notification changes. It leaves the selection and preference keys in place.
- To remove all StudentHub values, close other StudentHub tabs and delete the four keys above in the browser's local storage inspector. Reloading starts a fresh demo and can write the default values again.

Removing all site data for the host can also affect other projects on that origin. For a roster-only reset, use the in-app control.

See [Support](SUPPORT.md) for recovery steps and [Security](SECURITY.md) for reporting unintended data exposure.
