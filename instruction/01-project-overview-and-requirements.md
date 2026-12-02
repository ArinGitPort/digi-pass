# Project Overview and Requirements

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
- Department-specific approval routing.
- React frontend.
- Ant Design as the primary UI component library.
- ASP.NET Core Web API backend in C#.
- Microsoft SQL Server database.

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
