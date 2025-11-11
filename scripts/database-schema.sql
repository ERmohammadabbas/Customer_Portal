-- Create the Customers table
CREATE TABLE Customers (
    CustomerID INT PRIMARY KEY IDENTITY(1,1),
    CompanyName NVARCHAR(255) NOT NULL,
    CompanyEmail NVARCHAR(255) NOT NULL UNIQUE,
    CompanyAddress NVARCHAR(500),
    Contact1 NVARCHAR(20) NOT NULL,
    Contact2 NVARCHAR(20),
    Country NVARCHAR(100) NOT NULL,
    CreatedAt DATETIME DEFAULT GETDATE(),
    UpdatedAt DATETIME DEFAULT GETDATE()
);

-- Create index on CompanyName for faster searches
CREATE INDEX idx_company_name ON Customers(CompanyName);

-- Create index on Country for filtering
CREATE INDEX idx_country ON Customers(Country);

-- Create the SearchCustomers stored procedure
CREATE PROCEDURE SearchCustomers
    @SearchTerm NVARCHAR(255) = ''
AS
BEGIN
    IF @SearchTerm = ''
    BEGIN
        SELECT * FROM Customers ORDER BY CreatedAt DESC;
    END
    ELSE
    BEGIN
        SELECT * FROM Customers
        WHERE 
            CompanyName LIKE '%' + @SearchTerm + '%'
            OR CompanyEmail LIKE '%' + @SearchTerm + '%'
            OR Contact1 LIKE '%' + @SearchTerm + '%'
            OR Contact2 LIKE '%' + @SearchTerm + '%'
            OR Country LIKE '%' + @SearchTerm + '%'
        ORDER BY CreatedAt DESC;
    END
END;

-- Create procedure to insert a new customer
CREATE PROCEDURE InsertCustomer
    @CompanyName NVARCHAR(255),
    @CompanyEmail NVARCHAR(255),
    @CompanyAddress NVARCHAR(500),
    @Contact1 NVARCHAR(20),
    @Contact2 NVARCHAR(20),
    @Country NVARCHAR(100)
AS
BEGIN
    BEGIN TRY
        INSERT INTO Customers (CompanyName, CompanyEmail, CompanyAddress, Contact1, Contact2, Country)
        VALUES (@CompanyName, @CompanyEmail, @CompanyAddress, @Contact1, @Contact2, @Country);
        
        SELECT SCOPE_IDENTITY() AS CustomerID;
    END TRY
    BEGIN CATCH
        RAISERROR('Error inserting customer', 16, 1);
    END CATCH
END;
