# User Stories

## Guest

### User Story 1: View Inventory Overview
- As a Guest, I want to view a high-level inventory overview so that I can understand stock status without logging in.
- Acceptance Criteria:
  - Guest can access a public landing page or dashboard summary.
  - The overview shows key inventory indicators such as total products and low-stock items.
  - The page clearly indicates that full access requires login.

### User Story 2: Switch Language
- As a Guest, I want to switch between Arabic and English so that I can read the system information in my preferred language.
- Acceptance Criteria:
  - A language toggle is available on the public interface.
  - The page text switches correctly between Arabic and English.
  - Language selection persists during the current session.

## Stock Keeper

### User Story 3: Log In and Access Inventory Operations
- As a Stock Keeper, I want to log in and access inventory operation tools so that I can manage stock levels.
- Acceptance Criteria:
  - Stock Keeper can authenticate using valid credentials.
  - The system displays stock management options after login.
  - Unauthorized users cannot access stock keeper pages.

### User Story 4: Record Stock Inbound and Outbound Movements
- As a Stock Keeper, I want to record inbound and outbound stock movements so that inventory quantities remain accurate.
- Acceptance Criteria:
  - The system provides forms for inbound and outbound transactions.
  - Each transaction records product, quantity, date/time, movement type, and user.
  - Stock levels update immediately after transaction completion.

### User Story 5: Receive Low Stock Alerts
- As a Stock Keeper, I want to receive low stock alerts so that I can reorder products before they run out.
- Acceptance Criteria:
  - The dashboard highlights products below the low-stock threshold.
  - Alerts show relevant product details and current quantity.
  - Alerts are visible immediately after stock changes.

## Admin

### User Story 6: Manage Users and Roles
- As an Admin, I want to manage users and assign roles so that I can control system access.
- Acceptance Criteria:
  - Admin can create, edit, and deactivate user accounts.
  - Admin can assign Guest, Stock Keeper, or Admin roles.
  - Role changes take effect immediately and update access permissions.

### User Story 7: Configure System Settings
- As an Admin, I want to configure system settings so that the inventory rules match business needs.
- Acceptance Criteria:
  - Admin can set low-stock thresholds and business rules.
  - Admin can configure supported languages and UI preferences.
  - Settings persist and apply across user sessions.

### User Story 8: View Reports and Audit Logs
- As an Admin, I want to view reports and audit logs so that I can monitor inventory activity and compliance.
- Acceptance Criteria:
  - The system provides reports for inventory status, stock movements, and suppliers.
  - Audit logs show every stock change with user, timestamp, and details.
  - Admin can filter and export reports as needed.
