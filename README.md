# Gate Pass Management System

Frontend workspace for the Gate Pass Management System. This phase establishes the React application shell and visual direction; it does not connect to a backend or contain live employee or pass records.

## Frontend requirements

- Node.js for Vite and frontend tooling (see `.nvmrc`)
- npm

## Start the frontend

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. Useful workspace commands:

```powershell
npm run build
npm run lint
npm run format:check
```

The frontend is in `client/`. React, TypeScript, Vite, Ant Design, React Router, TanStack Query, and a centralized Axios client are configured there. No API endpoint is configured yet. Project development guidance is indexed in [instruction/agent.md](instruction/agent.md).

The planned backend is an ASP.NET Core Web API in C# backed by Microsoft SQL Server. See the [technology and architecture guidelines](instruction/02-technology-and-architecture.md).
