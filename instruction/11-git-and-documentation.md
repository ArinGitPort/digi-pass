# Git and Documentation

## 26. Git and Version Control Standards

Use Git for version control.

Follow the organization's established branching and repository policies.

If no existing strategy is provided, use the following proposed conventions:

```text
main
develop
feature/*
fix/*
refactor/*
docs/*
```

Examples:

```text
feature/pass-request-form
feature/department-approval
feature/visitor-pass-integration
fix/duplicate-approval
refactor/database-repositories
docs/update-integration-requirements
```

Use Conventional Commits.

Examples:

```text
feat: implement pass request creation
feat: add visitor pass integration adapter
fix: prevent duplicate approval actions
refactor: separate database repository logic
docs: update integration documentation
test: add approval authorization tests
chore: configure development tooling
style: standardize component formatting
```

Keep commits focused and meaningful.

Do not commit unrelated modifications together unnecessarily.

Do not commit secrets, node_modules, generated build outputs, or unnecessary temporary files.

Do not overwrite another developer's uncommitted changes.

Do not force-push, rewrite shared history, delete important branches, or push to protected branches without authorization.

Do not automatically commit or push changes unless requested or permitted by the project's established workflow.

## 27. Documentation Standards

Maintain the following documentation:

```text
README.md
AGENTS.md
docs/ARCHITECTURE.md
docs/REQUIREMENTS.md
docs/CODING_STANDARDS.md
docs/DATABASE.md
docs/API.md
docs/INTEGRATIONS.md
docs/DEPLOYMENT.md
```

### README.md

Document:

- Project overview.
- Prerequisites.
- Installation.
- Environment configuration.
- Development commands.
- Testing commands.
- Build commands.
- Relevant project documentation.

### ARCHITECTURE.md

Document:

- Application layers.
- Component responsibilities.
- Request lifecycle.
- Architectural decisions.
- Integration boundaries.
- Important technical tradeoffs.

### REQUIREMENTS.md

Document:

- Confirmed requirements.
- Proposed requirements.
- Unresolved business rules.
- User roles.
- Approval workflow.
- Integration requirements.
- Decisions requiring organizational confirmation.

### CODING_STANDARDS.md

Document detailed implementation conventions and project-specific coding examples.

### DATABASE.md

Document:

- SQL Server configuration.
- Database relationships.
- Entity-relationship diagrams.
- Migration procedures.
- Data ownership.
- Database constraints.
- Database naming conventions.

### API.md

Document application endpoints, request and response formats, permissions, and error handling.

### INTEGRATIONS.md

Document existing system integrations, approved access methods, data mappings, security requirements, testing, and limitations.

### DEPLOYMENT.md

Document approved deployment procedures, prerequisites, environment configuration, operational requirements, and recovery procedures.

Keep documentation synchronized with implementation.

Avoid duplicating entire documents unnecessarily.

AGENTS.md should remain the primary instruction file for coding agents and reference supporting documentation when additional detail is required.

Do not include confidential credentials or sensitive organizational information in repository documentation.
