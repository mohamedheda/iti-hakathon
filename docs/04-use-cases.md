# Use Cases

## Use Case Diagram Description

The use case diagram for the Inventory Management System includes three primary actors: Guest, Stock Keeper, and Admin. The system boundaries enclose inventory management functions such as authentication, product management, stock movements, supplier management, dashboard and analytics, and reporting.

- **Guest** interacts with the system through public or limited-access views, primarily to see inventory summaries and language options.
- **Stock Keeper** performs operational inventory tasks: logging in, recording stock movements, monitoring product levels, and reacting to low-stock alerts.
- **Admin** oversees system configuration, user and role management, audit and report access, and business rule settings.

Relationships in the diagram include:
- Authentication is a common use case for Stock Keeper and Admin.
- Product management and stock movement recording are core use cases for Stock Keeper.
- Supplier management, report generation, system configuration, and user management are Admin-specific use cases.
- Dashboard and low-stock alerts are shared capabilities for Stock Keepers and Admins.
- Language switching is available to all actors, including Guests.

## System Use Cases

### Use Case 1: Authenticate User
- Actor: Stock Keeper, Admin
- Description: Authenticate users and establish role-based session access.

### Use Case 2: View Public Inventory Summary
- Actor: Guest
- Description: Display a high-level inventory overview without full system login.

### Use Case 3: Switch Language
- Actor: Guest, Stock Keeper, Admin
- Description: Toggle the interface between Arabic and English.

### Use Case 4: Manage Products
- Actor: Stock Keeper, Admin
- Description: Create, read, update, and delete product records.

### Use Case 5: Record Stock Movement
- Actor: Stock Keeper
- Description: Log inbound and outbound inventory transactions and update stock quantities.

### Use Case 6: View Inventory Dashboard
- Actor: Stock Keeper, Admin
- Description: Display real-time inventory analytics, trends, and stock health indicators.

### Use Case 7: Receive Low Stock Alerts
- Actor: Stock Keeper, Admin
- Description: Notify users when product quantities fall below threshold levels.

### Use Case 8: Manage Suppliers
- Actor: Admin
- Description: Create, read, update, and delete supplier information.

### Use Case 9: Manage Users and Roles
- Actor: Admin
- Description: Create, edit, assign, and deactivate user accounts and permission roles.

### Use Case 10: Configure System Settings
- Actor: Admin
- Description: Adjust system-wide settings including business rules and alert thresholds.

### Use Case 11: Generate Reports
- Actor: Admin
- Description: Produce inventory, movement, and supplier reports for review and export.

### Use Case 12: View Audit Log
- Actor: Admin
- Description: Review audit trails for stock changes, including user, timestamp, and transaction details.

## Notes

- The diagram should place the Inventory Management System boundary around all use cases.
- Actor relationships should reflect role permissions and shared access where applicable.
- The use cases are intentionally high-level to support future expansion while aligning with the current SRS and user stories.

## Diagram File

- A draw.io version of this use case diagram is available at `docs/04-use-cases.drawio`.
