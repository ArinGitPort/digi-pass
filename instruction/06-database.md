# Database Standards and Design

## 13. Microsoft SQL Server Standards

Use Microsoft SQL Server as the application's relational database.

Use `Microsoft.Data.SqlClient` for application connectivity unless the organization specifies another approved approach.

### Database Connections

Centralize connection string configuration and use SqlClient's built-in connection pooling. Open connections as needed and dispose them promptly to return them to the pool. Keep the same connection and transaction for related operations that must commit together.

Configure appropriate connection and request timeouts.

Handle database connection failures gracefully.

Use separate connection strings when approved integrations require access to separate databases.

Do not reuse privileged database credentials for unrelated systems.

### Query Standards

Use parameterized SQL queries for all untrusted values.

Never concatenate user-supplied values directly into SQL statements.

Use allowlisted identifiers for dynamic sorting, filtering identifiers, or other operations that cannot be directly parameterized.

Explicitly define SQL parameter data types and lengths where appropriate.

Avoid SELECT * in application queries.

Retrieve only required columns.

Use schema-qualified database object names.

Format SQL queries consistently.

Example:

```csharp
await using var connection = new SqlConnection(connectionString);
await connection.OpenAsync(cancellationToken);
await using var command = connection.CreateCommand();
command.CommandText = """
    SELECT
      Id,
      RequestNumber,
      Status,
      CreatedAt
    FROM dbo.PassRequests
    WHERE DepartmentId = @DepartmentId;
    """;
command.Parameters.Add("@DepartmentId", SqlDbType.Int).Value = departmentId;
await using var reader = await command.ExecuteReaderAsync(cancellationToken);
```

### Data Types

Use appropriate SQL Server data types, including:

- INT or BIGINT for numeric identifiers.
- NVARCHAR for Unicode text.
- BIT for Boolean values.
- DATETIME2 for timestamps.
- DECIMAL for exact numeric values.
- DATE for date-only values.
- ROWVERSION when appropriate for concurrency control.

Select appropriate field lengths based on actual requirements.

Do not use NVARCHAR(MAX) indiscriminately.

### Database Integrity

Use appropriate:

- Primary keys
- Foreign keys
- Unique constraints
- Check constraints
- Default constraints
- Indexes
- Transactions

Enforce important data integrity requirements at the database level where appropriate.

Avoid unnecessary indexes and duplicated data.

Use database transactions when an operation modifies multiple related records.

Approval operations must update the request status, insert approval history, and record required audit events within a consistent transaction.

Prevent concurrent and duplicate approval actions through appropriate conditional updates, database constraints, locking, or concurrency control.

Verify affected row counts when performing conditional updates.

Use explicit ordering for paginated queries.

### Database Migrations

Maintain version-controlled SQL migration scripts.

Use a consistent migration naming convention.

Example:

```text
0001_create_departments.sql
0002_create_users.sql
0003_create_pass_requests.sql
0004_create_approvals.sql
```

Document the migration execution process.

Maintain migration history to prevent accidental repeated execution.

Do not manually modify production database schemas without organizational authorization.

Do not automatically execute destructive migrations when starting the application.

Do not execute destructive SQL commands against company databases without explicit authorization.

### Database Security

Use separate development, testing, and production environments.

Use least-privilege database accounts.

Application database accounts must not have unnecessary administrative privileges.

Use encrypted SQL Server connections with appropriate certificate validation in production.

Confirm whether SQL authentication, Windows authentication, or another approved authentication mechanism is required.

Do not assume that SQL authentication is permitted.

Follow organizational policies regarding stored procedures, views, schemas, database access, and SQL Server security configuration.

### Date and Time

Store audit and event timestamps in UTC using appropriate SQL Server data types.

Use server-generated timestamps for approval actions.

Convert timestamps to the appropriate organizational timezone when displaying them.

Use Asia/Manila for local display unless another requirement is specified.

Distinguish date-only business fields from timestamps.

## 18. Database Design Requirements

The proposed database entities include:

- Users
- Roles
- UserRoles
- Departments
- DepartmentApprovers
- PassTypes
- PassRequests
- PassDetails
- Approvals
- AuditLogs
- ExternalRecordReferences, if required

The final database schema must be designed using confirmed organizational requirements and existing system architecture.

Different pass types should share a centralized request and approval structure where appropriate.

Avoid creating duplicate approval systems for every individual pass type.

Use appropriate type-specific tables or structured data models based on confirmed pass form requirements.

Preserve data integrity through relational constraints.

Avoid unrestricted dynamic form schemas or generic entity-attribute-value structures unless justified by actual requirements.

Do not duplicate centralized employee, department, or visitor records without confirming data ownership and integration requirements.

Document an entity-relationship diagram before finalizing the production database schema.
