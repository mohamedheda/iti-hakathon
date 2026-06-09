# Backend (InventoryApi)

This is a minimal .NET 6 Web API scaffold for Sprint 1.

Prerequisites:
- .NET 6 SDK
- SQL Server (local or remote)

Quick start (development):

1. Update the connection string in `appsettings.json` to point to your SQL Server.
2. Apply the SQL script in `backend/db/init.sql` to create Roles and Users tables and seed roles.
3. Run the API:

```powershell
cd backend
dotnet restore
dotnet run
```

API endpoints:
- `POST /api/auth/login` — body: `{ "username": "", "password": "" }`
- `GET /api/users` — list users
- `POST /api/users` — create a user

Notes:
- Authentication returns a simple placeholder token. Replace with JWT for production.
- Follow `docs/05-database.md` for the full schema when progressing to Sprint 2.
