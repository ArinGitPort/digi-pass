# System Integrations

## 14. Existing System Integration

The Gate Pass Management System is expected to integrate with existing internal applications, particularly the existing Visitor Pass System.

Integration requirements must be treated as part of the system architecture rather than implemented as isolated or temporary functionality.

### Integration Objectives

The application should be architecturally capable of:

- Retrieving authorized visitor pass records.
- Displaying relevant visitor information.
- Referencing existing visitor pass identifiers.
- Supporting authorized cross-system record lookup.
- Supporting future integration with additional internal systems.
- Reusing existing employee or department information when applicable.
- Reducing unnecessary duplication of organizational data.

The exact integration functionality must be confirmed with the MIS department.

### Integration Architecture

Maintain a dedicated integration layer under:

```text
server/src/integrations/
```

The proposed Visitor Pass System integration structure is:

```text
integrations/
└── visitor-pass/
    ├── visitor-pass.client.ts
    ├── visitor-pass.mapper.ts
    ├── visitor-pass.types.ts
    └── visitor-pass.config.ts
```

Create additional integration-specific files only when required.

The integration adapter must isolate the application from implementation details of the existing system.

Controllers and frontend components must not directly access existing internal system databases.

The application must communicate with existing systems through backend services and integration adapters.

Do not tightly couple application business logic to an external database schema or API response format.

### Integration Methods

Prefer the following integration methods in order, subject to organizational standards:

1. Approved internal REST API.
2. Approved SQL Server views.
3. Approved stored procedures.
4. Restricted direct database access.
5. Approved data synchronization mechanisms.

Do not assume that the Visitor Pass System exposes a REST API.

Do not assume that both systems use the same SQL Server instance or database.

Do not assume the existing system uses the same authentication mechanism or data model.

The final integration method must be confirmed before implementing production connectivity.

### Data Ownership

Treat each application as the authoritative source for the records it owns unless the organization specifies otherwise.

The Gate Pass Management System must own its pass requests and approval history.

The existing Visitor Pass System should remain the authoritative source for its visitor records unless an alternative ownership arrangement is approved.

Avoid duplicating existing records without a legitimate requirement.

When external records must be referenced, retain their stable external identifiers and source information.

Clearly distinguish locally managed records from externally retrieved records.

Do not automatically overwrite existing system records with locally managed data.

### Read and Write Permissions

External system integrations must initially be read-only unless write operations are explicitly required and authorized.

Do not insert, update, or delete records in the existing Visitor Pass System without organizational approval.

Use read-only database accounts where appropriate.

Retrieve only the data required by the approved integration.

Do not expose unrestricted external database records through application API endpoints.

### Integration Configuration

Maintain integration settings through centralized configuration and environment variables.

Potential configuration variables include:

```text
VISITOR_PASS_INTEGRATION_ENABLED
VISITOR_PASS_API_URL
VISITOR_PASS_API_TIMEOUT_MS
VISITOR_PASS_DB_SERVER
VISITOR_PASS_DB_DATABASE
```

These variables are illustrative and must be adapted to the approved integration method.

Do not introduce unused configuration variables unnecessarily.

Store integration credentials securely.

Do not hardcode internal IP addresses, API credentials, database credentials, or access tokens.

Allow the integration to be disabled when it has not been configured or authorized.

### Integration Reliability

Implement appropriate:

- Connection timeouts
- Request timeouts
- Response validation
- Error handling
- Integration availability checks
- Structured logging
- Limited retries for safe operations when appropriate

Do not retry non-idempotent operations automatically unless an approved idempotency mechanism exists.

Prevent an unavailable Visitor Pass System from causing unrelated Gate Pass Management System functionality to fail.

If the Visitor Pass System becomes unavailable, display an appropriate integration availability message instead of presenting misleading empty results.

Distinguish between:

- No matching records.
- Integration not configured.
- Integration disabled.
- Integration unavailable.
- Unauthorized integration request.
- Invalid external response.

Do not fabricate external records when the integration is unavailable.

If approved functionality depends on external data, prevent that functionality from proceeding when required verification cannot be completed.

### External Data Mapping

Validate external responses and database results before consuming them.

Map external fields to internal application types.

Do not expose raw external response structures directly to frontend components.

Avoid assuming external field names, types, identifiers, or statuses match local application conventions.

When mapping statuses, document the relationship between external and internal status values.

### Integration Security

Use approved internal network connections.

Apply least-privilege access.

Use encrypted communication where required.

Restrict access to integration endpoints according to authorized roles.

Validate authorization before retrieving external records.

Do not use the integration as a proxy for unrestricted access to other systems.

Do not log sensitive visitor information unnecessarily.

Do not expose integration credentials to the frontend.

Do not send internal system data to unauthorized external services.

### Synchronization and Caching

Prefer retrieving data from the authoritative system when appropriate.

Do not introduce permanent local copies, scheduled synchronization, or caching without a demonstrated requirement.

If synchronization is required, document:

- Source of truth.
- Synchronization direction.
- Synchronization frequency.
- Record identifiers.
- Conflict resolution rules.
- Duplicate handling.
- Data retention.
- Failure recovery.
- Data freshness expectations.

If cached or synchronized information is displayed, clearly communicate when it was last updated where relevant.

### Integration Documentation

Maintain docs/INTEGRATIONS.md.

Document each integration's:

- Purpose
- Source system
- System owner
- Integration method
- Data ownership
- Required fields
- Authentication mechanism
- Authorization requirements
- Data mapping
- Connection configuration
- Error handling
- Data retention requirements
- Testing procedures
- Known limitations
- Pending requirements

Do not document real credentials or confidential connection secrets.

### Initial Integration Scope

During the project foundation phase:

- Document the anticipated Visitor Pass System integration.
- Establish the intended integration directory and architectural boundaries.
- Document unresolved integration requirements.
- Ensure the architecture can accommodate additional integrations.

Do not invent external API endpoints, database schemas, visitor records, or integration credentials.

Do not implement production integration functionality until the existing system's technical requirements and access permissions have been confirmed.

Use clearly labeled test doubles only when necessary for isolated development and testing.
