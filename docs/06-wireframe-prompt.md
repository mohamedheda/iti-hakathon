# Figma Wireframe Prompt — Inventory Management System

Objective:
Design a responsive web application wireframe for an Inventory Management System used by Guest, Stock Keeper, and Admin users. The UI must support Arabic and English (RTL/LTR), be responsive for desktop and mobile, and follow common UX patterns for inventory operations.

Deliverables:
- High-fidelity wireframes for key screens (desktop and mobile variants).
- A component library including header, navigation (sidebar + top), tables, forms, modals, alerts, language toggle, and dashboard widgets.
- Basic interaction flows (login, record stock movement, low-stock alert, create product, view reports).

Global UI Guidelines:
- Layout: Left-aligned LTR by default; provide RTL variants for Arabic.
- Color palette: Neutral professional colors (blues/greys), with accent for alerts (orange/red) and success (green).
- Typography: Readable sans-serif; ensure Arabic font support (Noto Kufi Arabic or similar).
- Accessibility: Contrast and keyboard navigation; labels for screen readers.

Pages to wireframe (desktop + mobile):
1. Public Landing / Guest Overview
   - Header with language toggle and login button
   - Summary cards: Total products, Low-stock items, Recent movements
   - Footer with basic info

2. Login Page
   - Username and password fields
   - Language selector
   - Forgotten password link

3. Dashboard (Stock Keeper / Admin)
   - Top nav: App title, language toggle, user menu
   - Left sidebar (collapsible): Dashboard, Products, Stock Movements, Suppliers, Reports, Settings
   - Main area: Dashboard widgets
     - Inventory summary cards (Total SKUs, Total Stock Value, Low stock count)
     - Recent stock movements table
     - Low stock alerts panel with quick actions (Create PO, View Product)

4. Products List & Product Detail
   - Search and filters (category, supplier, low-stock)
   - Table with columns: SKU, Name, Category, Supplier, Unit Price, Current Stock, Actions (Edit, Adjust)
   - Product detail modal/page with Edit and Adjust stock actions

5. Record Stock Movement Form (Modal)
   - Fields: Product (search), Movement Type (IN/OUT), Quantity, Reference, Note, Supplier (optional)
   - Submit updates stock and shows confirmation

6. Suppliers Management
   - List of suppliers and Add/Edit supplier modal

7. Reports Page
   - Select report type (Inventory Status, Movements, Supplier Transactions)
   - Date range, export button (PDF/CSV)

8. Users & Settings (Admin)
   - User management table with role assignment
   - Settings page for low-stock thresholds, system preferences

Components to include in library:
- Header (with language toggle + user menu)
- Sidebar navigation (collapsible)
- Cards for KPIs
- Table component with pagination, sorting, filtering
- Modal component for forms
- Form controls (inputs, selects, date pickers)
- Notification/Alerts (inline and toast)

Flows and Interactions (important):
- Switching language toggles UI direction and labels immediately.
- Recording a stock movement updates the stock count and app shows a success toast.
- When a product falls below its low-stock threshold, it appears in the Low Stock panel and triggers a persistent alert on dashboard.
- Admin role can access Users and Settings; changes take effect immediately.

Assets and Handoff Notes:
- Provide component naming conventions and tokens (colors, spacings, font sizes).
- Export icons as SVG and provide PNG previews for main screens.
- Provide a simple style guide page inside Figma with tokens and component examples.

Constraints & Priorities:
- Priority: Dashboard, Products list, Stock movement form, and Alerts.
- Bilingual support and responsive behavior are required for MVP.

Notes for the designer:
- Use the provided database schema (`docs/05-database.md`) to inform field availability on forms.
- Keep UI minimal and focused — prioritize quick data entry for Stock Keepers.

