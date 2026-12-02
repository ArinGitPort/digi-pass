# Coding Standards

## 7. General Coding Standards

Enable TypeScript strict mode in the frontend and nullable reference types in the C# backend.

Follow these software development principles:

- Separation of concerns
- Single responsibility principle
- DRY: Don't Repeat Yourself
- KISS: Keep It Simple
- YAGNI: You Aren't Gonna Need It
- Composition over unnecessary inheritance
- Explicit business rules
- Predictable application behavior
- Readable and maintainable code

Apply SOLID principles where they improve maintainability without introducing unnecessary complexity.

Avoid overengineering.

Use meaningful and descriptive names for variables, functions, components, classes, and modules.

Avoid ambiguous abbreviations, magic numbers, unexplained constants, and hardcoded business data.

Prefer const over let. Do not use var.

Use strict equality operators.

Prefer async/await for asynchronous operations.

Handle asynchronous errors appropriately.

Do not silently ignore rejected promises.

Avoid explicit any types. Use properly defined interfaces, types, generics, or unknown with appropriate type narrowing.

Do not use unsafe type assertions or non-null assertions merely to suppress compiler errors.

Do not use @ts-ignore, @ts-nocheck, or ESLint suppression comments without a documented and legitimate reason.

Use named exports by default, except when framework conventions require default exports.

Keep functions and components focused on specific responsibilities.

Prefer early returns when they improve readability.

Avoid excessive nesting and unnecessarily complex conditional statements.

Extract reusable functionality when genuine duplication exists.

Do not create premature abstractions for functionality that is unlikely to be reused.

Remove unused imports, variables, dependencies, debugging statements, and commented-out code.

Comments should explain why a decision was made rather than repeat what the code already does.

Document complex business rules and important technical decisions.

Avoid unrelated modifications when implementing a specific feature or fixing a specific issue.

## 8. Naming Conventions

Use consistent naming conventions throughout the project.

### TypeScript and React

- React components: PascalCase
- React component filenames: PascalCase.tsx
- React hooks: camelCase with a use prefix
- Variables: camelCase
- Functions: camelCase
- Interfaces: PascalCase
- Type definitions: PascalCase
- Classes: PascalCase
- Global constants: UPPER_SNAKE_CASE
- Boolean variables: is, has, can, or should prefixes
- Directories: kebab-case

Examples:

```typescript
const departmentId = 1;
const isApproved = false;
const MAX_PAGE_SIZE = 100;

function approvePassRequest() {}
function usePassRequests() {}

interface PassRequest {}

type ApprovalStatus = string;
```

### C# Backend Naming

Use PascalCase for namespaces, types, methods, properties, and filenames. Use camelCase for parameters and local variables. Match each public type to its filename.

Examples:

```text
PassRequestsController.cs
PassRequestService.cs
PassRequestRepository.cs
CreatePassRequestDto.cs
ApiExceptionHandler.cs
VisitorPassClient.cs
VisitorPassMapper.cs
VisitorPassOptions.cs
```

### API Naming

Use plural kebab-case resource names.

Examples:

```text
/api/v1/pass-requests
/api/v1/departments
/api/v1/users
/api/v1/visitor-passes
```

Use camelCase for JSON request and response properties.

### Database Naming

Follow the organization's existing SQL Server naming conventions.

If no existing standard is provided, use:

- Tables: PascalCase plural nouns
- Columns: PascalCase
- Primary keys: Id
- Foreign keys: RelatedEntityId
- SQL keywords: UPPERCASE

Examples:

```text
dbo.PassRequests
dbo.Departments
dbo.Approvals
DepartmentId
CreatedAt
UpdatedAt
```

Map database records to C# models at the repository boundary. Serialize API DTOs with camelCase JSON properties.

Do not rename existing database objects simply to satisfy project naming conventions.

### Environment Variables

Use UPPER_SNAKE_CASE for frontend environment variables. For ASP.NET Core configuration, use double underscores to separate hierarchical keys in environment variable overrides.

Examples:

```text
ASPNETCORE_ENVIRONMENT
ConnectionStrings__GatePass
VisitorPass__ApiUrl
```

## 9. Formatting and Code Quality

Configure ESLint, Prettier, and EditorConfig during project initialization.

Apply the following frontend formatting conventions:

- Two-space indentation.
- Semicolons required.
- Single quotes for TypeScript strings.
- Double quotes for JSX attributes.
- 100-character preferred print width.
- ES5 trailing commas.
- LF line endings.
- UTF-8 file encoding.
- Consistent import ordering.
- Final newline at the end of files.
- No trailing whitespace.
- No unused imports.

Prettier configuration:

```json
{
  "semi": true,
  "singleQuote": true,
  "jsxSingleQuote": false,
  "tabWidth": 2,
  "useTabs": false,
  "trailingComma": "es5",
  "printWidth": 100,
  "endOfLine": "lf",
  "arrowParens": "always"
}
```

Use ESLint for code quality and Prettier for formatting.

Configure applicable lint rules for TypeScript, React, and React Hooks.

Use the repository EditorConfig and .NET analyzers for C#. Use the .NET CLI for backend builds, formatting, and tests.

Provide applicable frontend npm scripts for:

```text
dev
build
start
lint
lint:fix
format
format:check
typecheck
test
test:watch
test:integration
test:e2e
```

Do not create scripts that appear functional but do not perform their stated purpose.
