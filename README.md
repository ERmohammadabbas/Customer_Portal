# Customer Registration Portal

A stylish and dynamic customer registration portal built with Next.js, featuring a modern UI for managing customer registrations and searching through your customer database.

## Features

- **Customer Registration**: Register new customers with company details
- **Customer Management**: View all registered customers in a dynamic table
- **Advanced Search**: Search customers by company name, email, contact, or country
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Gradient backgrounds, smooth transitions, and professional styling

## Project Structure

\`\`\`
├── app/
│   ├── page.tsx              # Main dashboard
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── api/
│       └── customers/
│           ├── route.ts      # GET/POST endpoints
│           └── search/
│               └── route.ts  # Search endpoint
├── components/
│   ├── registration-form.tsx # Registration form component
│   └── customer-list.tsx     # Customer list component
└── scripts/
    └── database-schema.sql   # SQL Server database setup
\`\`\`

## Setup Instructions

### Prerequisites

- Node.js 16+
- SQL Server (for production)
- npm or yarn

### Installation

1. Clone the repository and navigate to the project directory
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Set up the database (SQL Server):
   - Open SQL Server Management Studio
   - Run the script from `scripts/database-schema.sql`

4. Configure environment variables (for SQL Server connection):
   \`\`\`
   DATABASE_URL=your_connection_string_here
   \`\`\`

### Running the Application

Development mode:
\`\`\`bash
npm run dev
\`\`\`

The application will be available at `http://localhost:3000`

### Usage

1. **Register a Customer**:
   - Click on "Register Customer" tab
   - Fill in the customer details
   - Click "Register Customer"

2. **View Customers**:
   - Click on "View Customers" tab
   - All registered customers will be displayed in a table

3. **Search for a Customer**:
   - Use the search box in the "View Customers" tab
   - Search works with partial matches for:
     - Company name
     - Email address
     - Contact numbers
     - Country

## Database Schema

### Customers Table

| Column | Type | Description |
|--------|------|-------------|
| CustomerID | INT (PK) | Unique identifier |
| CompanyName | NVARCHAR(255) | Company name (required) |
| CompanyEmail | NVARCHAR(255) | Company email (required, unique) |
| CompanyAddress | NVARCHAR(500) | Company address |
| Contact1 | NVARCHAR(20) | Primary contact number (required) |
| Contact2 | NVARCHAR(20) | Secondary contact number |
| Country | NVARCHAR(100) | Company country (required) |
| CreatedAt | DATETIME | Record creation timestamp |
| UpdatedAt | DATETIME | Record update timestamp |

## API Endpoints

### Get All Customers
\`\`\`
GET /api/customers
\`\`\`

### Register a Customer
\`\`\`
POST /api/customers
Content-Type: application/json

{
  "companyName": "Acme Corp",
  "companyEmail": "contact@acme.com",
  "companyAddress": "123 Business St",
  "contact1": "+1-555-123-4567",
  "contact2": "+1-555-987-6543",
  "country": "United States"
}
\`\`\`

### Search Customers
\`\`\`
GET /api/customers/search?q=search_term
\`\`\`

## Styling

The portal uses Tailwind CSS with custom design tokens:
- **Primary Color**: Deep Purple (#6D41E8)
- **Accent Color**: Warm Orange (#E8704D)
- **Responsive Grid**: Mobile-first design

## Performance

- Indexed database columns for faster queries
- Optimized search with partial matching
- Client-side caching and state management

## Next Steps

To connect to a real SQL Server database:

1. Install a database driver:
   \`\`\`bash
   npm install mssql
   \`\`\`

2. Update the API routes to use actual database queries instead of mock data

3. Implement connection pooling for better performance

## License

MIT
