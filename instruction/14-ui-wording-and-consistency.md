# UI Wording and Consistency

## Write for the person doing the work

- Use familiar action labels such as **Check items**, **Record returns**, **View details**, and **Mark as complete**.
- Use the same wording on cards, tables, filters, confirmation dialogs, and request details. Name the next step or the person responsible when it helps users act.
- In a completion confirmation, identify the pass and the Security staff member. Show who completed it and when in the pass details.
- Label inputs and icon-only actions for screen readers. Keep focus visible, allow keyboard use, and make validation messages specific. Keep labels readable and controls usable on small screens.

## Status badges

Use shared Ant Design Tags and Badge ribbons with text and consistent colors. A status has the same meaning wherever it appears.

| Color   | Meaning                                               | Examples                                              |
| ------- | ----------------------------------------------------- | ----------------------------------------------------- |
| Gold    | Waiting for a step                                    | Waiting for HR, Waiting for return, Ready to complete |
| Blue    | Work in progress                                      | Checking items, Return in progress, Trip in progress  |
| Green   | Final state or recorded result                        | Approved, Completed, Returned                         |
| Red     | Rejection or exception                                | Rejected, Not taken out, Returned late                |
| Neutral | Decision or context shown alongside the current stage | Approved for exit                                     |

Use **Approved** as the final status for non-returnable gate passes. Use **Completed** when Security finishes a returnable gate pass or vehicle routing slip. Keep the original item list and approval history visible.

## Dates and times

- Display a calendar date as **2 Dec 2026** and a timestamp as **2 Dec 2026, 2:05 PM SGT**. Use this format for submissions, approvals, trips, returns, completion, and visitor records.
- Use 12-hour AM/PM time in inputs. Identify Singapore time at the point of entry and interpret the entered time in that timezone.
- Store calendar dates as ISO dates and timestamps as ISO values with an offset or UTC. Preserve date-only precision. Display actual dates only once recorded and keep planned dates, actual event dates, and recording timestamps distinct.
- Use the same display format for date searches. The [Security, Privacy, and Audit guidelines](09-security-and-audit.md) describe the organization’s ALCOA+ record requirements.
