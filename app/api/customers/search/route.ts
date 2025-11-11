import { NextResponse } from "next/server"

// Mock database - in production, connect to SQL Server
const customers: any[] = []

// This would be fetched from the database in production
const getAllCustomers = () => {
  return customers
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q") || ""

    if (!query) {
      return NextResponse.json(getAllCustomers())
    }

    const searchLower = query.toLowerCase()
    const results = getAllCustomers().filter(
      (customer) =>
        customer.companyName.toLowerCase().includes(searchLower) ||
        customer.companyEmail.toLowerCase().includes(searchLower) ||
        customer.contact1.toLowerCase().includes(searchLower) ||
        customer.contact2.toLowerCase().includes(searchLower) ||
        customer.country.toLowerCase().includes(searchLower),
    )

    return NextResponse.json(results)
  } catch (error) {
    return NextResponse.json({ error: "Failed to search customers" }, { status: 500 })
  }
}
