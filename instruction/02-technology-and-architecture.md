# Technology and Architecture

## 3. Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Ant Design
- Ant Design Icons
- React Router
- TanStack Query
- Axios

### Backend

- Node.js
- Express.js
- TypeScript
- Zod
- REST API architecture

### Database

- Microsoft SQL Server
- mssql package
- Parameterized T-SQL queries
- Centralized connection pooling
- Version-controlled SQL migration scripts
- Stored procedures and views when required

### Development Tools

- Git
- npm
- ESLint
- Prettier
- EditorConfig
- Vitest
- Supertest
- Playwright

### Dependency Management

Use a supported Node.js LTS release.

Use stable and mutually compatible dependency versions.

Commit package-lock.json files to version control.

Use npm ci for reproducible dependency installation in automated environments.

Avoid unnecessary dependencies.

Do not introduce competing frontend frameworks, additional ORMs, state management libraries, or external services without a justified requirement and explicit approval.

Follow the organization's approved technologies when they differ from proposed project conventions.

## 4. System Architecture

Use a modular monolithic architecture with a separated frontend and backend.

Maintain clear boundaries between:

- Presentation layer
- Application layer
- Business logic layer
- Data access layer
- Integration layer
- Database layer

The frontend must communicate with the backend through documented API endpoints.

The frontend must never connect directly to Microsoft SQL Server or other internal application databases.

The backend must remain responsible for business rules, authentication, authorization, database access, integration, and data validation.

Avoid microservices, distributed architectures, message brokers, and other infrastructure components unless justified by actual requirements.

## 5. Project Directory Structure

Use the following proposed project structure:

```text
gate-pass-management/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── forms/
│   │   │   └── tables/
│   │   ├── constants/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── passes/
│   │   │   ├── approvals/
│   │   │   ├── visitor-passes/
│   │   │   ├── departments/
│   │   │   └── users/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── providers/
│   │   ├── routes/
│   │   ├── theme/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── tests/
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── constants/
│   │   ├── controllers/
│   │   ├── errors/
│   │   ├── integrations/
│   │   │   └── visitor-pass/
│   │   ├── middleware/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── tests/
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── database/
│   ├── migrations/
│   ├── seeds/
│   ├── stored-procedures/
│   ├── views/
│   └── README.md
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── REQUIREMENTS.md
│   ├── CODING_STANDARDS.md
│   ├── DATABASE.md
│   ├── API.md
│   ├── INTEGRATIONS.md
│   └── DEPLOYMENT.md
│
├── AGENTS.md
├── README.md
├── .editorconfig
├── .gitignore
├── .prettierrc
├── eslint.config.mjs
├── package.json
└── package-lock.json
```

This structure represents the intended architecture. Create feature-specific files and directories as they become necessary.

Do not generate unnecessary empty files, placeholder implementations, or unused abstractions solely to reproduce the directory tree.

Use npm workspaces where appropriate to manage the frontend and backend from the root repository.

## 6. Backend Architecture Standards

Follow the backend request lifecycle:

Route → Middleware → Controller → Service → Repository → Database

For external or internal system integrations:

Route → Middleware → Controller → Service → Integration Adapter → Existing System

### Routes

Routes must:

- Define API endpoints.
- Associate endpoints with controllers.
- Apply authentication middleware.
- Apply authorization middleware.
- Apply request validation middleware.

Routes must not contain business logic or SQL queries.

### Controllers

Controllers must:

- Receive validated HTTP requests.
- Extract required request information.
- Access authenticated user information.
- Invoke the appropriate service.
- Return standardized HTTP responses.

Controllers must not contain complex business logic, direct SQL queries, or integration implementation details.

### Services

Services must:

- Implement application business rules.
- Validate approval workflows.
- Enforce resource-level authorization.
- Coordinate database transactions.
- Coordinate repositories and integration adapters.
- Validate permitted status transitions.
- Handle application-level decisions.

Services must remain independent of Express request and response objects.

### Repositories

Repositories must:

- Handle database queries.
- Execute parameterized SQL statements.
- Execute approved stored procedures.
- Map database records to application objects.
- Participate in database transactions.
- Encapsulate database-specific operations.

Repositories must not contain HTTP handling or unrelated business logic.

### Middleware

Middleware must handle cross-cutting concerns, including:

- Authentication
- Authorization
- Request validation
- Request identification
- Request logging
- Rate limiting
- Security headers
- Centralized error handling

### Integration Layer

Integration adapters must:

- Handle communication with existing internal systems.
- Encapsulate external API or database access.
- Map external data into internal application models.
- Validate external responses.
- Handle integration-specific errors.
- Prevent external implementation details from spreading throughout the application.

### Validators

Validators must define and enforce schemas for:

- Request bodies
- Query parameters
- Route parameters
- Environment variables
- External system responses where applicable

### Configuration

Configuration files must centralize application settings, database connections, integration configuration, and environment-specific behavior.
