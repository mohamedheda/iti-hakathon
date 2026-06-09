# Sprint Plan — Inventory Management System

Goal: Deliver a production-ready Inventory Management System in 3–4 sprints, with the frontend implemented from the provided wireframes (`docs/06-wireframe-prompt.md`).

Assumptions:
- Each sprint is 2 weeks (adjustable). 3 sprints = 6 weeks; 4 sprints = 8 weeks.
- Team has 1–2 backend developers, 1 frontend developer (Figma → implementation), and 1 QA/DevOps.
- Frontend will follow the wireframe and component library in `docs/06-wireframe-prompt.md`.

Sprint 1 — Foundation & Authentication (Priority: High)
Duration: 2 weeks
Objectives:
- Project scaffolding, CI, DB provisioning, and core auth/RBAC.
Tasks:
- Create .NET MVC project skeleton, repository structure, and CI pipeline (build + tests).
- Create SQL Server schema scripts (based on `docs/05-database.md`) and apply migrations.
- Implement `Roles` and `Users` models and repository layer.
- Implement authentication (login/logout) and role-based authorization (Guest, Stock Keeper, Admin).
- Implement basic User management APIs (create/read/update) for Admin use.
- Review wireframes and finalize API contracts with frontend developer (reference `docs/06-wireframe-prompt.md`).
Deliverables / Acceptance Criteria:
- Repo with CI pipeline and README for setup.
- DB schema deployed to dev environment; migrations runnable.
- Login page and role enforcement working (Admin/Stock Keeper cannot access unauthorized pages).
- API contract documented (Swagger/OpenAPI or similar).
Dependencies:
- Use wireframe to confirm auth UI and flows.

Sprint 2 — Core Inventory: Products, Suppliers, Stock Movements (Priority: High)
Duration: 2 weeks
Objectives:
- Implement product and supplier management plus stock movement recording and audit logging.
Tasks:
- Implement `Products` CRUD API and UI pages/components per wireframe.
- Implement `Suppliers` CRUD API and UI.
- Implement `StockMovements` recording (IN/OUT), applying transactions to `current_stock` (transactional updates) and create `AuditLogs` entries.
- Implement stock adjustment workflow (manual corrections) and validation.
- Add unit tests for key business logic (stock update, audit logging, role checks).
- Frontend integration: connect forms and tables to APIs; ensure UX aligns with wireframes.
Deliverables / Acceptance Criteria:
- Products and Suppliers CRUD fully functional in dev.
- Stock movement form records transactions and updates stock atomically.
- Audit logs record every stock change with user and timestamp.
- Frontend pages reflect live data and match wireframe structure.
Dependencies:
- DB schema from Sprint 1; wireframe components for products and movement forms.

Sprint 3 — Dashboard, Alerts, Reports, Localization (Priority: High)
Duration: 2 weeks
Objectives:
- Build dashboard analytics, low-stock alerting, reporting, and bilingual support (English + Arabic RTL).
Tasks:
- Implement Dashboard endpoints: inventory KPIs, recent movements, low-stock counts.
- Implement low-stock alert detection and UI (dashboard panel + toast/persistent alert).
- Implement report generation (Inventory Status, Movements) with export to CSV/PDF.
- Implement localization infrastructure and provide English/Arabic translations for UI strings; verify RTL layouts.
- Frontend: complete dashboard pages, low-stock panel, reports UI, and language toggle behavior as per wireframe.
- Add integration tests for critical flows (login → create movement → stock updates → alert appears).
Deliverables / Acceptance Criteria:
- Dashboard shows correct KPIs and recent activity.
- Low-stock alerts appear when thresholds are crossed and include drill-down links.
- Reports are exportable and match requested data.
- UI supports English and Arabic and mirrors wireframe layouts in both directions.
Dependencies:
- Product/stock data from Sprint 2; wireframe dashboard definitions.

Optional Sprint 4 — Admin, Harden, Test, Deploy (Priority: Medium)
Duration: 2 weeks
Objectives:
- Complete admin features, QA, performance tuning, and production deployment.
Tasks:
- Implement Admin pages: Manage Users and Roles, System Settings (low-stock thresholds), and audit log viewer.
- Implement backup and maintenance scripts for SQL Server, and DB health checks.
- Conduct security review (OWASP checklist), add input validation and role checks.
- Implement end-to-end tests and cross-browser testing; fix UI/UX issues.
- Prepare deployment scripts and documentation (staging and production), create release notes.
Deliverables / Acceptance Criteria:
- Admin interfaces complete and tested.
- E2E test suite covering major flows; documented rollback and backup procedures.
- Deployment to staging environment; deployment runbook available.

Backlog & Stretch Goals (post-MVP)
- Barcode scanning and mobile scanning workflows.
- Integration with external accounting/ERP systems.
- Purchase order workflows and supplier purchase receipts.
- Role-based dashboards and executive reports.

Risks & Mitigations
- Wireframe changes mid-sprint: mitigate by locking wireframes per sprint planning and collecting changes into next sprint.
- Data consistency on concurrent stock updates: mitigate using DB transactions and optimistic concurrency where needed.
- Localization delays: start i18n infra in Sprint 1 and iterate translations in Sprint 3.

Notes
- The frontend implementation should follow the component library and page list in `docs/06-wireframe-prompt.md`.
- Use `docs/05-database.md` as the authoritative DB schema for initial implementation; reconcile schema changes via migrations.

