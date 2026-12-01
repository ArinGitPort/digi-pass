# Testing, Reliability, and Operations

## 24. Testing Standards

Use appropriate automated testing at different application layers.

### Unit Testing

Test:

- Business rules.
- Status transitions.
- Authorization decisions.
- Validation schemas.
- Data mapping.
- Utility functions.

### Integration Testing

Test:

- API endpoints.
- Authentication middleware.
- Authorization middleware.
- Database operations.
- Transaction behavior.
- Integration adapters.
- Error handling.

### End-to-End Testing

Test critical user workflows, including:

- Authentication.
- Pass request creation.
- Request submission.
- Department approval.
- HR approval.
- Request rejection.
- Request status tracking.
- Authorized visitor pass retrieval when integration is implemented.

### Approval Workflow Tests

Include:

- Valid department approval.
- Valid HR approval.
- Unauthorized department approval.
- HR approval before department approval.
- Self-approval restrictions.
- Duplicate approval attempts.
- Concurrent approval attempts.
- Rejected request progression.
- Invalid status transitions.
- Unauthorized record access.
- Transaction rollback when a required operation fails.

### Integration Tests

Include applicable scenarios:

- Successful external data retrieval.
- Empty external results.
- Invalid external responses.
- Integration unavailable.
- Request timeout.
- Unauthorized external record access.
- Integration disabled.
- Incorrect external identifiers.
- External records mapped correctly.
- Local functionality remains available when an unrelated integration fails.

Use mocks or test doubles for isolated integration tests when appropriate.

Use approved development or testing systems for actual integration verification.

Do not run automated tests against production company databases.

Do not modify real employee or visitor records during testing.

Do not claim a feature has been verified unless the relevant checks have actually been executed.

## 25. Performance and Reliability

Prioritize practical performance improvements based on actual requirements.

Use:

- Database connection pooling.
- Appropriate indexes.
- Server-side pagination.
- Efficient SQL queries.
- Selective column retrieval.
- Appropriate caching.
- Controlled request sizes.
- Reasonable request timeouts.

Avoid:

- Unnecessary database queries.
- N+1 query patterns.
- Fetching entire database tables.
- Excessive frontend rerendering.
- Repeated requests for unchanged data.
- Unnecessary polling.
- Unbounded retries.
- Unnecessary external dependencies.

Do not introduce complex caching infrastructure or background processing systems without a demonstrated requirement.

Critical approval operations must preserve correctness even when multiple authorized users interact with the same request concurrently.

## 28. Deployment and Operational Standards

The system is intended to support an internal organizational deployment environment.

The final deployment architecture must be confirmed with the MIS department.

Support appropriate separation between:

- Development
- Testing
- Production

Use environment-specific configuration.

Provide reproducible build and installation procedures.

Configure production error handling and logging.

Support appropriate health-check endpoints.

Example:

```text
GET /api/v1/health
```

A basic health endpoint must not disclose sensitive infrastructure information.

Distinguish application liveness from database or integration readiness when necessary.

Provide graceful shutdown.

Document the approved application startup and restart procedures.

Confirm whether the application will be deployed through IIS, a reverse proxy, a Windows service, a Linux server, containers, or another approved environment.

Do not assume Docker, Kubernetes, cloud hosting, or any specific deployment technology is required.

Document database backup, restoration, migration, and rollback procedures in coordination with authorized personnel.

Do not deploy to production or modify company infrastructure without authorization.
