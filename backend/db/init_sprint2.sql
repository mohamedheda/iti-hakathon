-- Sprint 2 schema additions: Suppliers, Products, StockMovements, AuditLogs

CREATE TABLE Suppliers (
  Id INT IDENTITY(1,1) PRIMARY KEY,
  Name NVARCHAR(200) NOT NULL,
  ContactName NVARCHAR(200) NULL,
  Phone NVARCHAR(50) NULL,
  Email NVARCHAR(200) NULL,
  Address NVARCHAR(500) NULL,
  SupplierCode NVARCHAR(64) NULL
);

CREATE TABLE Products (
  Id INT IDENTITY(1,1) PRIMARY KEY,
  Sku NVARCHAR(64) NULL,
  Name NVARCHAR(200) NOT NULL,
  Description TEXT NULL,
  Category NVARCHAR(100) NULL,
  UnitPrice DECIMAL(18,2) NULL,
  CurrentStock INT NOT NULL DEFAULT 0,
  SupplierId INT NULL REFERENCES Suppliers(Id),
  LowStockThreshold INT NULL,
  CreatedAt DATETIME NOT NULL DEFAULT GETDATE()
);

CREATE TABLE StockMovements (
  Id INT IDENTITY(1,1) PRIMARY KEY,
  ProductId INT NOT NULL REFERENCES Products(Id),
  Quantity INT NOT NULL,
  MovementType NVARCHAR(10) NOT NULL,
  TransactionDate DATETIME NOT NULL DEFAULT GETDATE(),
  UserId INT NOT NULL REFERENCES Users(Id),
  Reference NVARCHAR(200) NULL,
  Note NVARCHAR(500) NULL
);

CREATE TABLE AuditLogs (
  Id INT IDENTITY(1,1) PRIMARY KEY,
  EntityName NVARCHAR(100) NULL,
  EntityId INT NULL,
  Action NVARCHAR(50) NOT NULL,
  PerformedBy INT NULL REFERENCES Users(Id),
  PerformedAt DATETIME NOT NULL DEFAULT GETDATE(),
  Details NVARCHAR(2000) NULL
);

-- Indexes
CREATE INDEX IX_Products_Sku ON Products(Sku);
CREATE INDEX IX_StockMovements_ProductId_TransactionDate ON StockMovements(ProductId, TransactionDate);
