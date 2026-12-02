# Functional Modules and Workflows

## 15. Functional Modules

The proposed application modules include:

### Authentication

- User authentication.
- Session management.
- Authorization.
- Account information.

### Dashboard

- Relevant request statistics.
- Pending approvals.
- Recent activity.
- Role-specific information.

### Pass Request Management

- Pass request creation.
- Draft management, if required.
- Request submission.
- Request history.
- Request details.
- Request status tracking.

The request form offers Gate Pass (Returnable), Gate Pass (Non-returnable), and Vehicle Pass. A returnable gate pass requires an expected return date and time after the planned exit. A non-returnable gate pass has no expected return field.

### Approval Management

- Department-level approval.
- HR approval.
- Request rejection.
- Approval history.
- Approval remarks.
- Authorized approval queues.

### Visitor Pass Integration

- Authorized visitor record retrieval.
- Visitor pass lookup.
- Visitor record details.
- Integration availability handling.

### Administration

- User management.
- Department management.
- Role and permission management.
- Pass type management.
- Application configuration where appropriate.

### Verification

After Department Head and HR approval, the Pass verification preview shows the original item list and quantities. Guards can mark each item as found or not found. Show a red Not found badge next to a missing item and require a verification remark before saving. Keep the item name and quantity fully readable. Item checks are separate from the pass approval decision and do not change the submitted list.

- Approved pass lookup.
- Pass validity verification.
- Authorized access to approval information.

### Audit and Reporting

- Approval history.
- Relevant application audit events.
- Searchable records.
- Approved reporting functionality.

These modules represent a proposed system scope.

Do not implement unconfirmed modules or organizational policies without appropriate approval.

## 16. Approval Workflow

The confirmed primary workflow is:

Employee → Department Head → Human Resources → Approved Pass

When an employee submits a pass request, the system must determine the employee's department from an authoritative and trusted data source.

The request must be routed to an authorized department approver.

For example, an Engineering employee's request must receive Engineering Department Head approval before being forwarded to HR.

### Approval Rules

The following proposed authorization and integrity rules must be enforced:

- Department approvers may only approve requests assigned to departments they are authorized to manage.
- HR cannot approve requests before department approval has been completed.
- Approval actions must be performed by authenticated and authorized users.
- Approval records must identify the actual authenticated approver.
- Each approval action must record the approval stage, decision, timestamp, and applicable remarks.
- For non-repudiation, derive the approver identity from the authenticated server session and record the approver's stable ID, display name, department, stage, decision, and server-generated timestamp in the protected audit record. The preview uses fictional identities and in-memory decision history.
- Rejected requests must not continue to the next approval stage.
- Rejection reasons must be recorded.
- Submitted or approved requests must not be silently modified.
- Duplicate approval actions must be prevented.
- Invalid status transitions must be rejected.
- Concurrent approval attempts must be handled safely.
- Administrators must not automatically receive approval authority.
- Self-approval must be prohibited unless explicitly permitted by confirmed organizational policy.

Enforce all approval rules on the backend.

Do not rely on frontend button visibility or disabled controls as security mechanisms.

### Approval Transactions

An approval operation must maintain consistency between:

- Current request status.
- Approval decision.
- Approval history.
- Approver identity.
- Required audit records.

Use a database transaction for related changes.

If a required operation fails, roll back the transaction.

Use concurrency-safe mechanisms to prevent duplicate or conflicting approval actions.

### Approval History

Maintain a chronological history of approval decisions.

Approval history must not be editable through ordinary application functionality.

Store sufficient information to preserve accountability when employee names, department assignments, or approver assignments change.

Do not allow subsequent user profile changes to silently alter the historical meaning of approval records.

### Unconfirmed Policies

Confirm the following before implementation:

- Department head's own pass requests.
- Requests from HR personnel.
- Multiple authorized department approvers.
- Approver absence.
- Temporary delegation.
- Department transfers.
- Requests involving multiple departments.
- Request modifications after submission.
- Request cancellation.
- Rejected request resubmission.
- Pass expiration.
- Emergency approvals.
- Approval revocation.

## 17. Request Status Management

Use centralized constants or type-safe enumerations for request statuses.

The proposed statuses are:

```text
DRAFT
PENDING_DEPARTMENT_APPROVAL
PENDING_HR_APPROVAL
APPROVED
REJECTED
CANCELLED
EXPIRED
```

Define permitted status transitions explicitly.

Example primary transitions:

```text
DRAFT
  → PENDING_DEPARTMENT_APPROVAL

PENDING_DEPARTMENT_APPROVAL
  → PENDING_HR_APPROVAL
  → REJECTED

PENDING_HR_APPROVAL
  → APPROVED
  → REJECTED
```

Cancellation, expiration, revocation, and resubmission transitions must follow confirmed organizational policies.

Do not duplicate status strings throughout the codebase.

Use centralized mappings for status labels and UI colors.

Distinguish approval status from pass validity, expiration, and utilization when required.

A pass may remain historically approved while no longer being valid for use.
