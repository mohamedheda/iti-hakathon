# Database Design and draw.io (PlantUML) Prompt

This document contains a ready-to-paste PlantUML prompt you can insert into draw.io (diagrams.net) to render an ERD for the Inventory Management System, followed by the recommended database table structure.

---

## How to import into draw.io
1. Open draw.io (https://app.diagrams.net/).
2. Choose **Arrange → Insert → Advanced → PlantUML...** (or **Insert → Advanced → PlantUML** depending on menu).
3. Paste the PlantUML block below and click **Insert**.

---

## PlantUML ERD Prompt (paste into draw.io)

@startuml
' Inventory Management System ERD
hide circle
skinparam linetype ortho

entity "Users" as Users {
  * id : INT <<PK>>
  --
  username : NVARCHAR(100)
  password_hash : NVARCHAR(256)
  full_name : NVARCHAR(200)
  email : NVARCHAR(200)
  role_id : INT <<FK>>
  is_active : BIT
  created_at : DATETIME
}

entity "Roles" as Roles {
  * id : INT <<PK>>
  --
  name : NVARCHAR(50)
  description : NVARCHAR(255)
}

entity "Suppliers" as Suppliers {
  * id : INT <<PK>>
  --
  name : NVARCHAR(200)
  contact_name : NVARCHAR(200)
  phone : NVARCHAR(50)
  email : NVARCHAR(200)
  address : NVARCHAR(500)
  supplier_code : NVARCHAR(64)
}

entity "Products" as Products {
  * id : INT <<PK>>
  --
  sku : NVARCHAR(64)
  name : NVARCHAR(200)
  description : TEXT
  category : NVARCHAR(100)
  unit_price : DECIMAL(18,2)
  current_stock : INT
  supplier_id : INT <<FK>>
  low_stock_threshold : INT
  created_at : DATETIME
}

entity "StockMovements" as StockMovements {
  * id : INT <<PK>>
  --
  product_id : INT <<FK>>
  quantity : INT
  movement_type : NVARCHAR(10)  'IN or OUT'
  transaction_date : DATETIME
  user_id : INT <<FK>>
  reference : NVARCHAR(200)
  note : NVARCHAR(500)
}

entity "AuditLogs" as AuditLogs {
  * id : INT <<PK>>
  --
  entity_name : NVARCHAR(100)
  entity_id : INT
  action : NVARCHAR(50)
  performed_by : INT <<FK>>
  performed_at : DATETIME
  details : NVARCHAR(2000)
}

entity "Settings" as Settings {
  * id : INT <<PK>>
  --
  key_name : NVARCHAR(100)
  value : NVARCHAR(1000)
  description : NVARCHAR(1000)
}

' Relationships
Users }o--|| Roles : role_id
Products }o--|| Suppliers : supplier_id
StockMovements }o--|| Products : product_id
StockMovements }o--|| Users : user_id
AuditLogs }o--|| Users : performed_by

@enduml

---

## Recommended Database Schema (tables, columns, keys)

Below is a concise schema you can implement in SQL Server. Types use SQL Server conventions.

- Table: `Roles`
  - `id` INT PRIMARY KEY IDENTITY
  - `name` NVARCHAR(50) NOT NULL
  - `description` NVARCHAR(255) NULL

- Table: `Users`
  - `id` INT PRIMARY KEY IDENTITY
  - `username` NVARCHAR(100) NOT NULL UNIQUE
  - `password_hash` NVARCHAR(256) NOT NULL
  - `full_name` NVARCHAR(200) NULL
  - `email` NVARCHAR(200) NULL
  - `role_id` INT NOT NULL FOREIGN KEY REFERENCES `Roles`(`id`)
  - `is_active` BIT NOT NULL DEFAULT 1
  - `created_at` DATETIME NOT NULL DEFAULT GETDATE()

- Table: `Suppliers`
  - `id` INT PRIMARY KEY IDENTITY
  - `name` NVARCHAR(200) NOT NULL
  - `contact_name` NVARCHAR(200) NULL
  - `phone` NVARCHAR(50) NULL
  - `email` NVARCHAR(200) NULL
  - `address` NVARCHAR(500) NULL
  - `supplier_code` NVARCHAR(64) NULL

- Table: `Products`
  - `id` INT PRIMARY KEY IDENTITY
  - `sku` NVARCHAR(64) NULL
  - `name` NVARCHAR(200) NOT NULL
  - `description` TEXT NULL
  - `category` NVARCHAR(100) NULL
  - `unit_price` DECIMAL(18,2) NULL
  - `current_stock` INT NOT NULL DEFAULT 0
  - `supplier_id` INT NULL FOREIGN KEY REFERENCES `Suppliers`(`id`)
  - `low_stock_threshold` INT NULL
  - `created_at` DATETIME NOT NULL DEFAULT GETDATE()

- Table: `StockMovements`
  - `id` INT PRIMARY KEY IDENTITY
  - `product_id` INT NOT NULL FOREIGN KEY REFERENCES `Products`(`id`)
  - `quantity` INT NOT NULL
  - `movement_type` NVARCHAR(10) NOT NULL CHECK (movement_type IN ('IN','OUT'))
  - `transaction_date` DATETIME NOT NULL DEFAULT GETDATE()
  - `user_id` INT NOT NULL FOREIGN KEY REFERENCES `Users`(`id`)
  - `reference` NVARCHAR(200) NULL
  - `note` NVARCHAR(500) NULL

- Table: `AuditLogs`
  - `id` INT PRIMARY KEY IDENTITY
  - `entity_name` NVARCHAR(100) NOT NULL
  - `entity_id` INT NULL
  - `action` NVARCHAR(50) NOT NULL
  - `performed_by` INT NULL FOREIGN KEY REFERENCES `Users`(`id`)
  - `performed_at` DATETIME NOT NULL DEFAULT GETDATE()
  - `details` NVARCHAR(2000) NULL

- Table: `Settings`
  - `id` INT PRIMARY KEY IDENTITY
  - `key_name` NVARCHAR(100) NOT NULL UNIQUE
  - `value` NVARCHAR(1000) NULL
  - `description` NVARCHAR(1000) NULL

---

## Notes and recommendations
- Keep `current_stock` updated as a derived value calculated from `StockMovements` (optionally maintained for performance but validated by periodic reconciliation).
- Use transactions around stock updates and audit/write operations to ensure consistency.
- Add indexes on `Products(sku)`, `Products(name)`, `StockMovements(product_id, transaction_date)`, and `AuditLogs(performed_by, performed_at)` for query performance.
- Localize text fields or add translation tables if per-field Arabic/English translations are required.

