# Security, Privacy, and Audit

## 19. Authentication and Authorization

Implement authentication using an approach approved by the organization's MIS department.

Evaluate compatibility with existing authentication systems, including:

- Active Directory
- Existing internal authentication APIs
- Centralized employee accounts
- Approved single sign-on mechanisms
- Secure local authentication, if required

Do not implement multiple authentication mechanisms unnecessarily.

### Authorization

Use role-based access control combined with resource-level authorization.

Proposed roles include:

- Employee
- Department Approver
- HR Approver
- Security Personnel
- System Administrator

Users may have multiple authorized roles.

Do not assume that system administrators have approval authority.

Validate authentication and permissions on every protected backend endpoint.

Validate access to individual records rather than relying solely on role membership.

Do not trust user IDs, department IDs, or roles supplied by the frontend as proof of authorization.

Prevent unauthorized access through direct API requests or modified identifiers.

Apply equivalent authorization requirements to externally retrieved visitor records.

### Session Security

Use secure session handling appropriate to the approved authentication mechanism.

Use secure, HttpOnly cookies where applicable.

Apply appropriate SameSite settings.

Implement CSRF protection when using cookie-based authentication.

Do not create production authentication bypasses.

Do not create hardcoded administrative accounts or passwords.

If authentication has not yet been implemented, clearly distinguish demonstration interfaces from authenticated production functionality.

## 20. Security and Data Privacy

Follow secure software development practices.

### Application Security

- Validate untrusted input.
- Parameterize SQL queries.
- Configure appropriate CORS policies.
- Apply secure HTTP headers.
- Apply appropriate request body limits.
- Apply rate limiting where necessary.
- Use HTTPS in production.
- Protect authentication sessions and credentials.
- Prevent unauthorized resource access.
- Prevent mass assignment of protected fields.
- Prevent unsafe file access.
- Handle errors without exposing sensitive information.

Do not treat an internal network as inherently secure.

### Secret Management

Store secrets in environment variables or approved secret-management systems.

Never commit:

- Real .env files.
- Database passwords.
- API keys.
- Access tokens.
- Private certificates.
- Internal authentication credentials.

Provide safe .env.example templates containing configuration names and non-sensitive placeholder values.

### Data Privacy

Minimize the collection, processing, and exposure of employee and visitor information.

Follow applicable organizational data protection policies and Philippine data privacy requirements.

Use fictional records for development, testing, and demonstrations.

Do not send confidential company data, employee information, visitor information, production logs, internal database credentials, or internal source code to unauthorized external services.

Use agentic coding tools only in accordance with organizational approval and data handling policies.

### File Attachments

If attachment functionality is approved:

- Restrict supported file types.
- Validate file size.
- Validate actual file content where appropriate.
- Use safe storage locations.
- Prevent unauthorized file retrieval.
- Prevent execution of uploaded files.
- Follow organizational scanning and retention requirements.

Do not introduce attachment functionality unless required.

## 21. Audit Logging and Observability

Maintain a clear distinction between application logs and business audit records.

### Application Logs

Application logs should support troubleshooting and operational monitoring.

Record appropriate information, including:

- Request identifiers.
- Application errors.
- Database connectivity issues.
- Integration failures.
- Authentication failures.
- Application startup and shutdown events.

Use consistent structured logging.

Do not log sensitive information unnecessarily.

### Audit Records

Audit records should support accountability and traceability.

Relevant audit events may include:

- Pass request creation.
- Request submission.
- Department approval.
- HR approval.
- Security clearance, return recording, and pass completion where applicable.
- Request rejection.
- Authorized cancellation.
- Permission changes.
- Administrative changes.
- Sensitive integration access when required.

Audit records should capture:

- Event identifier.
- Actor identifier.
- Action.
- Target resource.
- Relevant event details.
- Server-generated timestamp.
- Request or correlation identifier where applicable.

Protect audit records against unauthorized modification and deletion.

Do not expose unrestricted audit log access.

Confirm retention requirements with the organization.

### ALCOA+ data integrity

The organization follows ALCOA+. Records must be attributable, legible, contemporaneous, original, accurate, complete, consistent, enduring, and available. Use the organization’s approved quality procedures for production record handling. [MHRA GxP data integrity guidance](https://www.gov.uk/government/publications/guidance-on-gxp-data-integrity)

- Attribute each production approval, return entry, and Security completion to its authenticated actor. Keep the actual event time distinct from the server-generated recording time, including when events are entered later.
- Preserve the original record and its history. Record authorized corrections with the actor, timestamp, reason, and previous and corrected values.
- Keep records readable and available to authorized users throughout the approved retention period. Follow the [UI Wording and Consistency guide](14-ui-wording-and-consistency.md) for consistent display.
- The frontend preview illustrates these workflows with sample records and demo identities. Authenticated attribution and durable audit records belong to the production system.
