# Software Requirements Specification (SRS)

## 1. Introduction

### 1.1 Purpose
This Software Requirements Specification (SRS) defines the functional and non-functional requirements for the Inventory Management System intended for small and mid-sized businesses. It describes the system capabilities, users, business rules, constraints, and acceptance criteria.

### 1.2 Scope
The system provides a web-based inventory management platform for managing products, stock movements, suppliers, users, dashboards, and reports. The solution is built using .NET MVC with SQL Server and supports responsive web access plus Arabic and English language modes.

### 1.3 Definitions, Acronyms, and Abbreviations
- **Inventory Management System**: Application to control stock levels, product information, and supplier data.
- **RBAC**: Role-Based Access Control.
- **Stock Keeper**: User role responsible for day-to-day inventory operations.
- **Admin**: User role responsible for system configuration, user management, and reporting.
- **Guest**: Non-authenticated or limited-access user who can view high-level information.
- **Low Stock Alert**: Notification generated when inventory falls below a defined threshold.

## 2. Overall Description

### 2.1 Product Perspective
The Inventory Management System is a standalone web application. It integrates UI, authentication, database persistence, audit logging, and reporting modules. It is expected to operate within a corporate environment where users access the system from modern web browsers.

### 2.2 Product Functions
- User authentication and RBAC management
- Product catalog management
- Stock movement recording and auditing
- Supplier record management
- Dashboard with analytics and low-stock visibility
- Exportable reporting capabilities

### 2.3 User Classes and Characteristics
- **Guest**: Can view high-level inventory summaries and product/service information if public access is allowed.
- **Stock Keeper**: Performs inventory operations, records incoming and outgoing stock, and monitors stock levels.
- **Admin**: Configures system settings, manages user roles, reviews logs, and generates reports.

### 2.4 Operating Environment
- Web browsers on desktop and mobile devices
- .NET MVC application server
- Microsoft SQL Server database

### 2.5 Design and Implementation Constraints
- Web-only delivery; no native mobile or desktop app required
- Responsive UI mandatory for different screen sizes
- Bilingual support for Arabic and English
- Backend technology constrained to .NET MVC and SQL Server

### 2.6 Assumptions and Dependencies
- Users have browser access and network connectivity
- SQL Server is available and configured for data persistence
- User authentication is managed internally through the platform
- Localization for Arabic/English is supported by UI framework

## 3. Functional Requirements

### 3.1 Authentication and RBAC
- FR-1: The system shall allow users to log in with a username and password.
- FR-2: The system shall enforce role-based access control for Guests, Stock Keepers, and Admins.
- FR-3: The system shall restrict Admin-only features to Admin users.
- FR-4: The system shall allow Admin users to manage user accounts and assign roles.

### 3.2 Products
- FR-5: The system shall allow users with appropriate permissions to create, read, update, and delete products.
- FR-6: The system shall store product details such as name, description, category, SKU, unit price, and current stock.
- FR-7: The system shall display real-time stock quantity for each product.

### 3.3 Stock Movements
- FR-8: The system shall record each stock movement as an inbound or outbound transaction.
- FR-9: The system shall capture transaction details including product, quantity, date/time, type, and responsible user.
- FR-10: The system shall maintain an audit log for every stock change.
- FR-11: The system shall support stock adjustment operations for inventory corrections.

### 3.4 Suppliers
- FR-12: The system shall allow users with appropriate permissions to create, read, update, and delete supplier records.
- FR-13: The system shall store supplier details such as name, contact information, and supplier code.

### 3.5 Dashboard and Analytics
- FR-14: The system shall display a dashboard summarizing inventory levels, recent movements, and stock health.
- FR-15: The system shall show low-stock alerts when stock levels drop below configured thresholds.
- FR-16: The system shall provide visual charts or summaries for movement trends and inventory status.

### 3.6 Reports
- FR-17: The system shall generate reports for inventory status, stock movements, and supplier-related transactions.
- FR-18: The system shall allow reports to be viewed in the UI and exported in common formats.

## 4. Non-Functional Requirements

### 4.1 Performance
- NFR-1: The system shall respond to user actions within 2 seconds for standard queries on normal load.

### 4.2 Reliability
- NFR-2: The system shall preserve data integrity for all inventory and audit transactions.
- NFR-3: The system shall log every stock change to support traceability and audits.

### 4.3 Usability
- NFR-4: The user interface shall be responsive and usable on desktop and mobile screen sizes.
- NFR-5: The system shall support both Arabic and English languages.

### 4.4 Security
- NFR-6: The system shall require authenticated access for non-Guest functionality.
- NFR-7: The system shall protect sensitive data and restrict access based on roles.

### 4.5 Maintainability
- NFR-8: The system shall be implemented using .NET MVC with a SQL Server database to align with the chosen technology stack.

## 5. Business Rules
- BR-1: Every stock change must be logged with a complete audit trail.
- BR-2: Low stock triggers an alert.
- BR-3: Admin users manage system configuration, business rules, and user roles.
- BR-4: Stock Keepers manage inventory operations and stock movement records.

## 6. System Features

### 6.1 Feature: Secure Access
- Description: Provides user login, session management, and RBAC enforcement.
- Priority: High
- Stimulus/Response: User submits credentials → system validates → user is routed to allowed modules.

### 6.2 Feature: Product Management
- Description: Manage product catalog and stock details.
- Priority: High
- Stimulus/Response: User requests product update → system saves changes and updates stock display.

### 6.3 Feature: Inventory Transactions
- Description: Record stock movements and maintain audit history.
- Priority: High
- Stimulus/Response: User records an inventory movement → system saves transaction and updates stock.

### 6.4 Feature: Supplier Records
- Description: Manage supplier information supporting procurement and inventory inputs.
- Priority: Medium
- Stimulus/Response: User adds supplier → system stores supplier details.

### 6.5 Feature: Dashboard and Alerts
- Description: Present real-time inventory insights and low-stock warnings.
- Priority: High
- Stimulus/Response: System checks stock thresholds → low stock triggers visible alert.

### 6.6 Feature: Reporting
- Description: Generate audit, inventory, and movement reports.
- Priority: Medium
- Stimulus/Response: User requests report generation → system produces report view or export.

## 7. External Interface Requirements

### 7.1 User Interfaces
- Web UI should support modern browsers and adapt to desktop and mobile screens.
- Language toggle should allow switching between Arabic and English.

### 7.2 Hardware Interfaces
- No special hardware interfaces are required beyond standard web client devices.

### 7.3 Software Interfaces
- The system shall connect to SQL Server for data storage.
- The system may use standard .NET libraries for authentication, localization, and reporting.

## 8. Acceptance Criteria
- AC-1: Users can log in and access only role-permitted features.
- AC-2: Inventory movements are recorded with audit details.
- AC-3: Low stock conditions generate alerts.
- AC-4: Admin can manage users, set thresholds, and configure system parameters.
- AC-5: Dashboards display inventory status and activity summaries.
- AC-6: The application runs on web browsers and is responsive on desktop and mobile.
- AC-7: The interface supports both Arabic and English languages.

## 9. Future Enhancements
- Support advanced supplier purchase order workflows.
- Add barcode scanning and mobile scanning support.
- Integrate with external accounting or ERP systems.
- Provide role-specific dashboards for Guests and executives.

## 10. Revision History
- 2026-06-09: Initial SRS created from project brief and vision document.
