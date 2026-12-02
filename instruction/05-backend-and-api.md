# Backend and API

## 12. Backend Development Standards

Controllers must remain lightweight.

Services must handle application business rules.

Repositories must handle database access.

Integration adapters must handle communication with other systems.

Use ASP.NET Core Web API controllers with `[ApiController]`. Validate incoming data using typed request DTOs, model binding, and validation attributes or validators where needed.

Use centralized application error classes.

Use the ASP.NET Core exception handling pipeline to map exceptions to the documented API error format.

Use asynchronous I/O and propagate cancellation to database and integration calls.

Do not duplicate unnecessary try-catch blocks across controllers.

Use appropriate HTTP status codes.

Use `Program.cs` to configure dependency injection, routing, and the HTTP pipeline. Keep this composition separate from application business logic.

Bind configuration to typed options and validate required settings at startup.

Implement graceful shutdown for the HTTP server, database connections, and applicable integration resources.

Use structured logging through `ILogger<T>` for production application events.

Include request identifiers where appropriate to support troubleshooting.

Do not expose stack traces, SQL statements, credentials, or sensitive internal implementation details to clients.

Do not return raw database error objects through API responses.

## 22. API Development Standards

Use versioned REST API endpoints under:

```text
/api/v1
```

Example endpoints:

```text
GET    /api/v1/pass-requests
POST   /api/v1/pass-requests
GET    /api/v1/pass-requests/{id}
PATCH  /api/v1/pass-requests/{id}
POST   /api/v1/pass-requests/{id}/submit
POST   /api/v1/pass-requests/{id}/approve
POST   /api/v1/pass-requests/{id}/reject

GET    /api/v1/visitor-passes
GET    /api/v1/visitor-passes/{id}

GET    /api/v1/departments
GET    /api/v1/users
```

These endpoints are illustrative and must be adapted to confirmed requirements.

Use action endpoints for explicit business operations such as submitting and approving requests.

Do not allow unrestricted status changes through generic update endpoints.

### Response Format

Maintain consistent response structures.

Example successful response:

```json
{
  "success": true,
  "data": {},
  "message": "Request retrieved successfully."
}
```

Example error response:

```json
{
  "success": false,
  "error": {
    "code": "INVALID_APPROVAL_STAGE",
    "message": "The request is not available for HR approval."
  }
}
```

Example paginated response:

```json
{
  "success": true,
  "data": [],
  "meta": {
    "page": 1,
    "pageSize": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

Map ASP.NET Core model validation failures to the documented API error structure consistently.

Provide machine-readable error codes where appropriate.

Do not expose raw SQL records or external API responses containing sensitive or unnecessary information.

### HTTP Status Codes

Use appropriate HTTP status codes:

- 200: Successful retrieval or update.
- 201: Successful resource creation.
- 204: Successful operation without a response body.
- 400: Malformed request.
- 401: Unauthenticated request.
- 403: Unauthorized operation.
- 404: Resource not found.
- 409: Conflicting operation or invalid concurrent action.
- 422: Semantic validation failure.
- 429: Too many requests.
- 500: Unexpected server error.
- 502: Invalid upstream response where appropriate.
- 503: Service or required dependency unavailable.
- 504: Upstream timeout where appropriate.

Define a consistent approach to resource existence disclosure for unauthorized requests.

### Pagination and Filtering

Use server-side pagination and filtering for potentially large datasets.

Validate page numbers and page sizes.

Enforce a reasonable maximum page size.

Use allowlisted sorting fields and directions.

Use deterministic ordering.

Document supported filters.

### API Documentation

Document:

- Endpoints.
- Authentication requirements.
- Authorization requirements.
- Route parameters.
- Query parameters.
- Request bodies.
- Response structures.
- Validation requirements.
- Expected error conditions.

Maintain docs/API.md and consider OpenAPI documentation when appropriate.

## 23. Error Handling Standards

Use centralized error classes and error-handling middleware.

Distinguish between:

- Validation errors.
- Authentication errors.
- Authorization errors.
- Resource not found errors.
- Business rule violations.
- Approval conflicts.
- Database errors.
- Integration errors.
- Unexpected application errors.

Return clear and actionable error messages to users.

Do not expose confidential technical details.

Log appropriate diagnostic information on the backend.

Do not suppress errors or return false success responses.

Do not display successful approval feedback until the backend confirms that the operation has succeeded.
