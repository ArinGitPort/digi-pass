# Agent Workflow and Definition of Done

## 29. Agent Development Workflow

### Before Implementation

Before making changes:

1. Read AGENTS.md and relevant supporting documentation.
2. Inspect the existing repository structure.
3. Review the current implementation.
4. Identify existing reusable functionality.
5. Identify affected files and dependencies.
6. Provide a concise implementation plan.
7. Identify assumptions and unresolved requirements.
8. Determine applicable verification steps.

Do not repeatedly ask questions already answered in project documentation.

When a requirement is unclear, prefer documenting the uncertainty rather than inventing an organizational policy.

### During Implementation

- Work within the requested scope.
- Follow established architecture and coding standards.
- Reuse existing components and utilities.
- Preserve existing working functionality.
- Make focused and maintainable changes.
- Avoid rewriting unrelated files.
- Avoid installing unnecessary dependencies.
- Avoid speculative business logic.
- Avoid creating mock production functionality.
- Avoid hardcoded organizational data.
- Do not bypass authentication or authorization.
- Do not conceal errors using unsafe type assertions.
- Do not disable validation to make implementation easier.
- Do not perform destructive operations without authorization.
- Do not modify existing external systems without authorization.
- Keep relevant documentation synchronized.

If architectural changes are necessary, explain the reason and obtain approval before replacing an established architectural decision.

### After Implementation

1. Review modified files.
2. Check for unintended changes.
3. Run linting.
4. Run formatting checks.
5. Run TypeScript type checking for frontend changes and the .NET build for C# changes.
6. Run applicable automated tests.
7. Verify the production build.
8. Update relevant documentation.
9. Summarize completed changes.
10. Report assumptions, limitations, failed checks, and remaining issues.

Do not claim that a check passed if it was not executed.

If required external systems, databases, credentials, or development tools are unavailable, report the limitation accurately.

## 30. Definition of Done

A development task is complete when:

- Requested functionality is implemented.
- Established architecture is followed.
- Coding standards are satisfied.
- Appropriate validation is implemented.
- Authentication and authorization are enforced where applicable.
- Business rules are implemented correctly.
- Database integrity is maintained.
- Integration boundaries are respected.
- Loading, empty, error, and success states are handled where applicable.
- Relevant tests are implemented and passed.
- Linting passes.
- Formatting checks pass.
- Type checking passes.
- The production build succeeds.
- Relevant documentation is updated.
- No unrelated functionality is broken.
- Known limitations and unresolved requirements are documented.

A task must not be described as fully verified when required verification remains incomplete.
