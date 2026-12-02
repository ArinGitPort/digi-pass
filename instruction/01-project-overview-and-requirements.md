# Project Overview and Requirements

See the [December 2, 2026 interview notes](#appendix-december-2-2026-interview-notes) for the preliminary requirements for adding Gate Pass and Vehicle Routing Slip modules to the existing Visitor Pass System. The interview calls for MIS confirmation of the existing ASP.NET version, frontend technologies, and integration approach before implementation.

## 1. Project Overview

### Project Name

Gate Pass Management System (GPMS)

### Organization

Lloyd Laboratories, Inc.

### Project Description

Develop a professional internal Gate Pass Management System intended to streamline and digitize existing paper-based pass requests, including gate passes, vehicle passes, and other pass types that may be introduced in the future.

The application will replace physical signature-based approval processes with authenticated digital approvals, allowing employees to submit requests electronically and authorized personnel to review, approve, or reject requests.

The primary approval workflow is:

Employee → Department Head → Human Resources → Approved Pass

The system is also expected to support integration with existing internal applications, particularly the organization's existing Visitor Pass System.

The application must prioritize:

- Maintainability
- Security
- Reliability
- Scalability
- Usability
- Accountability
- Interoperability
- Data integrity
- Compatibility with existing organizational infrastructure

Treat this application as a professional internal enterprise system intended for long-term organizational use, rather than a temporary academic project or demonstration.

## 2. Requirements and Assumptions

### Confirmed Requirements

- Digitization of paper-based pass requests.
- Support for returnable gate passes, non-returnable gate passes, and vehicle passes.
- Replacement of physical approval signatures with authenticated digital approvals.
- Department Head approval before HR approval.
- Non-returnable gate passes finish at HR approval. Security review applies to returnable gate passes and vehicle routing slips.
- Department-specific approval routing.
- React frontend.
- Ant Design as the primary UI component library.
- ASP.NET Core Web API backend in C#.
- Microsoft SQL Server database.
- The organization follows ALCOA+ data integrity principles. See [Security, Privacy, and Audit](09-security-and-audit.md).

### Anticipated Requirements

- Integration with the existing Visitor Pass System.
- Retrieval and presentation of authorized visitor pass records.
- Centralized request and approval history.
- Employee and department management.
- Role-based access control.
- Pass verification.
- Audit logging.
- Reports and records management.
- Compatibility with existing internal authentication services.

### Requirements Pending Confirmation

- Organization-approved .NET SDK and deployment runtime version.

- Existing pass forms and required fields.
- Visitor Pass System integration method.
- Existing system API availability.
- Existing database schemas and naming conventions.
- Employee information source.
- Department hierarchy and approver assignments.
- Authentication mechanism.
- SQL Server authentication method.
- Pass validity and expiration policies.
- Cancellation and resubmission policies.
- Approver delegation policies.
- Security personnel responsibilities.
- Notification requirements.
- Data retention policies.
- Production deployment environment.

Do not treat anticipated requirements or assumptions as confirmed organizational policies.

Document unresolved requirements before implementing functionality that depends on them.

## Appendix: December 2, 2026 interview notes

### Gate Pass and Vehicle Routing Slip
#### Interview and Requirements Documentation

- **Organization:** Lloyd Laboratories, Inc.
- **Interview Date:** December 2, 2026
- **Document Status:** Preliminary Requirements – Subject to Further Clarification

#### 1. Project Overview

The project aims to digitize the existing Gate Pass and Vehicle Routing Slip processes of Lloyd Laboratories, Inc. by replacing paper-based requests and physical signatures with an electronic request, approval, and monitoring process.

The Gate Pass and Vehicle Routing Slip functionalities will be added as modules to the existing Visitor Pass System rather than developed as an entirely separate application.

##### 1.1 Technical Requirements

- The system will use ASP.NET.
- The user interface must follow the existing design and layout of the Visitor Pass System.
- The additional modules must maintain consistency with the existing application's components, navigation, forms, tables, and modal windows.
- The implementation must consider the existing system architecture and database structure.

The specific ASP.NET framework version, frontend technologies, database access methods, and integration requirements must be confirmed with the MIS Department.

#### 2. Pass Request — Figure 1

The Pass Request module will allow authorized employees to create and submit requests based on the type of pass they require.

##### 2.1 Pass Types

The Pass Type dropdown must provide the following options:

- Gate Pass — Non-Returnable Items
- Gate Pass — Returnable Items
- Vehicle Routing Slip

The required input fields must change according to the selected pass type.

##### 2.2 Pass Reference Number

Each pass must have a unique reference number or identification number.

The numbering convention, format, and generation process must be confirmed with HR before implementation.

##### 2.3 General Approval Process

All pass requests must undergo sequential approval.

The initial approval must come from the Department Head or an employee authorized to approve requests within the corresponding department. Once departmental approval has been completed, the request will proceed to Human Resources for approval.

The general approval process is:

**Employee Submission → Department Approval → HR Approval**

HR must not be able to approve a request before departmental approval has been completed. Departmental and HR approvals must not occur simultaneously.

The possibility of implementing multiple approval levels within a department was discussed. However, the exact approval hierarchy and authorized personnel must be confirmed through further interviews.

#### 3. Gate Pass — Non-Returnable Items

##### 3.1 Purpose

The Non-Returnable Items Gate Pass is intended for items that will be taken outside the company premises and are not expected to be returned.

##### 3.2 Required Information

| Field | Description |
|---|---|
| Pass Reference Number | Unique identification number assigned to the request. |
| Name | Name of the person responsible for taking the items outside the company premises. |
| Department | Department associated with the request. |
| Date | Date associated with the gate pass request. |
| Item/Description | Name or description of each item being taken outside the premises. |
| Quantity | Number of units for each listed item. |
| Department Approval | Approval from the Department Head or authorized departmental approver. |
| HR Approval | Final approval from authorized HR personnel. |

The request must support multiple items within a single gate pass.

##### 3.3 Confirmed Workflow

The interview left the gate verification step open. The workflow below reflects the later decision.

1. The employee creates a Non-Returnable Items Gate Pass request.
2. The employee provides the required information and lists the items to be taken outside the premises.
3. The employee submits the request for departmental approval.
4. The Department Head or authorized departmental approver reviews and approves the request.
5. The request becomes available for HR approval.
6. Authorized HR personnel review and approve the request, completing the workflow.

#### 4. Gate Pass — Returnable Items

##### 4.1 Purpose

The Returnable Items Gate Pass is intended for items temporarily taken outside the company premises and expected to be returned.

The person identified in the request will be responsible for taking the items outside the premises and returning them to the company.

##### 4.2 Required Information

| Field | Description |
|---|---|
| Pass Reference Number | Unique identification number assigned to the request. |
| Name | Name of the person responsible for taking out and returning the items. |
| Department | Department associated with the request. |
| Date | Date associated with the gate pass request. |
| Item/Description | Name or description of each item. |
| Quantity | Number of units for each listed item. |
| Serial Number | Serial number or identifying information of the item, where applicable. |
| Department Approval | Approval from the Department Head or authorized departmental approver. |
| HR Approval | Final approval from authorized HR personnel. |

The request must support multiple items within a single gate pass.

##### 4.3 Approval Workflow

1. The employee creates a Returnable Items Gate Pass request.
2. The employee provides the required information and lists the items to be taken outside the premises.
3. The employee submits the request for departmental approval.
4. The Department Head or authorized departmental approver reviews and approves the request.
5. The request becomes available for HR approval.
6. Authorized HR personnel review and approve the request.
7. The approved pass becomes available for security verification.

##### 4.4 Outgoing Item Verification

Security personnel must be able to verify the individual items listed in an approved Returnable Items Gate Pass before they are taken outside the company premises.

The system must provide a checklist or equivalent item-level verification functionality.

Security personnel must be able to identify which items are physically being taken outside the premises and which items are not included in the actual departure.

For example, an approved gate pass may contain the following items:

| Item | Quantity | Outgoing Verification |
|---|---:|---|
| Laptop | 1 | Confirmed |
| Mouse | 1 | Confirmed |
| Mobile Phone | 1 | Not taken out |

If the mobile phone was left at the MIS Department and will no longer be taken outside the premises, the security personnel must be able to leave the item unchecked or mark it as not taken out.

The system must retain the original approved item list while distinguishing it from the actual items taken outside the premises.

A remarks field may also be required to document discrepancies between the approved item list and the actual outgoing items.

The exact remarks requirements and authorization rules must be confirmed.

##### 4.5 Returning Item Verification

When the items are returned to the company, security personnel must be able to verify each item individually.

The returning checklist should account for the items that were actually taken outside the premises.

For example:

| Item | Outgoing Status | Returning Status |
|---|---|---|
| Laptop | Taken out | Returned |
| Mouse | Taken out | Not yet returned |
| Mobile Phone | Not taken out | Not applicable |

If the laptop has been returned but the mouse has not, the gate pass must remain pending for return completion.

The gate pass must not be considered fully completed until all items that were actually taken outside the premises have been returned.

Items that were not taken outside the premises should not be counted as outstanding returnable items.

Security personnel may also need to provide remarks explaining incomplete returns, missing items, or other discrepancies.

##### 4.6 Item Monitoring Requirements

The system must be capable of monitoring the outgoing and returning status of individual items.

The following item statuses are proposed:

- Pending outgoing verification
- Taken out
- Not taken out
- Pending return
- Returned

The final item statuses and rules must be confirmed with the concerned departments and security personnel.

Approval status and item return completion status should be tracked separately. A gate pass may already be approved by HR but remain incomplete because some items have not yet been returned.

##### 4.7 Requirements for Further Clarification

- Whether an expected return date is required.
- Whether serial numbers are mandatory for all applicable items.
- Whether multiple units of the same item require individual serial numbers.
- Whether security personnel must verify quantities for outgoing and returning items.
- Whether partial returns can occur on multiple dates.
- Whether remarks are mandatory for discrepancies.
- Whether missing or damaged items require additional approval or incident documentation.
- Whether items not taken out require a separate confirmation action.
- Whether overdue returnable items require notifications or escalation.
- Whether security personnel must formally approve the gate pass before departure.

#### 5. Vehicle Routing Slip

##### 5.1 Purpose

The Vehicle Routing Slip is intended to document and monitor company vehicle trips, including departmental approval, HR approval, departure, arrival, and vehicle odometer readings.

##### 5.2 Required Information

| Field | Description |
|---|---|
| Pass Reference Number | Unique identification number assigned to the vehicle routing slip. |
| Driver's Name | Name of the assigned vehicle driver. |
| Department | Department associated with the vehicle request. |
| Name | Name of the associated employee or requester. The exact purpose of this field must be confirmed. |
| Vehicle | Identification or description of the vehicle being used. |
| Plate Number | Vehicle registration plate number, subject to confirmation. |
| Department Approval | Approval from the Department Head or authorized departmental approver. |
| HR Approval | Final administrative approval from authorized HR personnel. |
| Departure Time | Actual time the vehicle leaves the company premises. |
| Arrival Time | Actual time the vehicle returns to the company premises. |
| Departure Odometer Reading | Vehicle odometer reading before departure. |
| Arrival Odometer Reading | Vehicle odometer reading upon return. |
| Security Approval | Verification and approval from authorized security personnel before departure. |

##### 5.3 Approval Workflow

1. The employee creates a Vehicle Routing Slip request.
2. The employee provides the required driver, department, and vehicle information.
3. The employee submits the request for departmental approval.
4. The Department Head or authorized departmental approver reviews and approves the request.
5. The request becomes available for HR approval.
6. Authorized HR personnel review and approve the request.
7. The approved routing slip becomes available to security personnel.
8. Security personnel verify the vehicle and record the required departure information.
9. Security personnel approve the vehicle for departure.
10. Upon return, security personnel record the required arrival information.

The possibility of multiple departmental approval levels must be confirmed.

##### 5.4 Departure Verification

Before the vehicle leaves the company premises, security personnel must verify the approved Vehicle Routing Slip.

The following information must be recorded:

- Departure time or Time Out.
- Odometer reading before departure.
- Security approval.

The vehicle must receive security approval before departure.

The exact process for recording departure time, odometer readings, and security approval must be confirmed.

##### 5.5 Arrival Verification

When the vehicle returns to the company premises, security personnel must record the following information:

- Arrival time or Time In.
- Odometer reading upon arrival.

The departure and arrival records must remain associated with the same Vehicle Routing Slip.

The Time Out and Time In fields may require manual input by security personnel instead of automatically recording the current system time. This must be confirmed before implementation.

##### 5.6 Requirements for Further Clarification

- Whether the vehicle plate number is mandatory.
- Whether vehicles are selected from an existing vehicle database.
- Whether drivers are selected from an existing employee database.
- Whether destination, trip purpose, passengers, or expected return information must be included.
- Whether Time Out and Time In are entered manually or automatically generated.
- Whether odometer readings require validation.
- Whether the total distance traveled should be calculated automatically.
- Whether security personnel must perform an additional approval upon vehicle return.
- Whether remarks are required during departure and arrival.
- Whether a Vehicle Routing Slip can support multiple departures and arrivals.
- Whether multiple employees or passengers can be associated with a single request.
- Whether the routing slip should automatically be marked as completed after arrival verification.

#### 6. Request Details and Status — Figure 2

##### 6.1 Request Information

The Request Details or Status interface must allow users to view the information associated with their submitted requests.

The interface should display the relevant information based on the selected pass type.

For Gate Pass requests, the interface must include the list of requested items to support monitoring and verification.

For Vehicle Routing Slips, the interface should include the relevant driver, vehicle, approval, departure, and arrival information.

##### 6.2 Approval Information

The request details should identify the personnel who approved the request at each approval stage.

The following information is proposed:

- Department approver's name.
- Department approval status.
- Department approval date and time.
- HR approver's name.
- HR approval status.
- HR approval date and time.
- Security personnel's name, where applicable.
- Security verification details, where applicable.
- Approval or verification remarks, where applicable.

The final information visible to each user role must be confirmed.

##### 6.3 Item Monitoring

For Returnable Items Gate Passes, the Request Details interface must allow authorized users to monitor the status of individual items.

The interface should distinguish between:

- Items originally included in the request.
- Items actually taken outside the premises.
- Items that have been returned.
- Items that remain outstanding.
- Items that were not taken outside the premises.

This functionality will allow employees and authorized personnel to determine whether a returnable gate pass has been fully completed.

##### 6.4 Modal and Form Design

The existing Visitor Pass System and other Lloyd Laboratories applications must serve as the primary design reference for modal windows and input forms.

It was observed that the organization's existing applications, such as Lloyd Box, use relatively large modal windows that may occupy most of the available screen.

The proposed request forms and request details modals should be reviewed to determine whether their dimensions, field arrangements, and interactions are consistent with the existing system.

Particular attention should be given to:

- Modal width and height.
- Input field dimensions.
- Form field arrangement.
- Multiple-item entry.
- Table readability.
- Approval controls.
- Action button placement.
- Scrolling behavior.
- Consistency with the existing user interface.

The final modal designs must be reviewed before implementation.

#### 7. Approvals — Figure 3

##### 7.1 Approval Interface

The Approvals module will allow authorized personnel to review and process pass requests assigned to them.

The interface should follow the existing Visitor Pass System's design conventions.

The final layout and additional interface functionality must be reviewed based on the interview discussion and existing system.

##### 7.2 Department Approval

Department Heads or other authorized departmental employees must be able to review requests associated with their corresponding department.

The exact approval permissions and possible approval levels must be confirmed.

Employees must not be granted approval privileges solely because they belong to the department.

##### 7.3 HR Approval

HR approval must only become available after the required departmental approval has been completed.

The system must prevent HR from approving requests that are still awaiting departmental approval.

If multiple departmental approval levels are required, all mandatory departmental approvals must be completed before the request proceeds to HR.

These restrictions must be enforced by the backend and must not depend solely on the availability or visibility of approval buttons in the user interface.

##### 7.4 Security Verification

Security personnel must have access to the applicable verification functionality based on the approved pass type.

For Returnable Items Gate Passes, security personnel must be able to verify outgoing and returning items.

For Vehicle Routing Slips, security personnel must be able to verify departure and arrival information, including odometer readings.

The exact interface, access permissions, remarks requirements, and approval responsibilities must be confirmed.

#### 8. Proposed Status Management

Based on the interview, the system should distinguish administrative approval from operational verification and completion.

The following status values are from the interview. Use the [UI Wording and Consistency guide](14-ui-wording-and-consistency.md) for the current preview labels.

##### 8.1 Administrative Approval Status

- Pending Department Approval
- Pending HR Approval
- Approved
- Rejected

##### 8.2 Returnable Items Gate Pass Status

- Pending Outgoing Verification
- Pending Return
- Partially Returned
- Completed

##### 8.3 Vehicle Routing Slip Status

- Pending Security Verification
- Cleared for Departure
- Departed
- Returned
- Completed

The final status names, permitted transitions, and completion conditions must be confirmed with the concerned personnel.

#### 9. Integration with the Existing Visitor Pass System

The Gate Pass and Vehicle Routing Slip functionalities are intended to be added as modules to the existing Visitor Pass System.

The implementation must consider the existing application's:

- ASP.NET framework and version.
- Project and solution structure.
- User interface components.
- Authentication mechanism.
- Employee accounts.
- Department information.
- Roles and permissions.
- Database structure.
- Navigation system.
- Existing approval functionality, if applicable.
- Coding standards.
- Deployment environment.

Existing functionality should be reused where appropriate rather than unnecessarily creating duplicate implementations.

The new modules must not negatively affect the existing Visitor Pass functionality.

The exact integration approach must be established after reviewing the existing source code, database structure, and MIS development standards.

#### 10. Consolidated Requirements for Further Interviews

##### 10.1 Human Resources

- Pass reference number format and numbering process.
- Departmental approval hierarchy.
- Multiple approval levels.
- Authorized departmental approvers.
- Authorized HR approvers.
- Approval delegation during employee absence.
- Approval requirements for each pass type.
- Rejection, cancellation, and resubmission procedures.
- Required fields for existing pass forms.
- Expected return dates for returnable items.
- Required approval records and remarks.

##### 10.2 Security Personnel

- Outgoing item verification procedure.
- Returning item verification procedure.
- Handling of partially returned items.
- Handling of items not taken outside the premises.
- Handling of missing or damaged items.
- Required remarks for discrepancies.
- Vehicle departure approval procedure.
- Vehicle arrival verification procedure.
- Manual or automatic Time In and Time Out recording.
- Odometer recording and validation.
- Conditions for marking a pass as completed.

##### 10.3 Management Information Systems Department

- Existing ASP.NET framework and version.
- Existing frontend and UI technologies.
- Existing application architecture.
- SQL Server database structure.
- Database naming and development conventions.
- Existing authentication and authorization implementation.
- Employee and department data sources.
- Integration requirements.
- Existing application components that can be reused.
- Development and testing environments.
- Source code management procedures.
- Deployment procedures.

#### 11. Documentation Status

This document contains the preliminary requirements obtained from the interview conducted on December 2, 2026.

The documented requirements will serve as a reference for subsequent interviews, system analysis, user interface design, database design, and development.

Requirements identified as proposed, pending confirmation, or requiring further clarification must not be treated as finalized organizational policies until confirmed by the appropriate personnel.

Future changes to the requirements must be documented to maintain consistency throughout the development process.
