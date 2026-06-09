-- Initial schema for Roles and Users (Sprint 1)
CREATE TABLE Roles (
  Id INT IDENTITY(1,1) PRIMARY KEY,
  Name NVARCHAR(50) NOT NULL,
  Description NVARCHAR(255) NULL
);

CREATE TABLE Users (
  Id INT IDENTITY(1,1) PRIMARY KEY,
  Username NVARCHAR(100) NOT NULL UNIQUE,
  PasswordHash NVARCHAR(256) NOT NULL,
  FullName NVARCHAR(200) NULL,
  Email NVARCHAR(200) NULL,
  RoleId INT NOT NULL REFERENCES Roles(Id),
  IsActive BIT NOT NULL DEFAULT 1,
  CreatedAt DATETIME NOT NULL DEFAULT GETDATE()
);

-- Insert default roles
INSERT INTO Roles (Name, Description) VALUES ('Admin', 'Administrator role');
INSERT INTO Roles (Name, Description) VALUES ('StockKeeper', 'Operational inventory role');
INSERT INTO Roles (Name, Description) VALUES ('Guest', 'Read-only or public access');
