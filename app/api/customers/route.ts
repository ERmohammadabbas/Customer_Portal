import { NextResponse } from "next/server"

// Mock database - in production, connect to SQL Server
const customers: any[] = []
let nextId = 1

export async function GET() {
  try {
    return NextResponse.json(customers)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch customers" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validation
    if (!body.companyName || !body.companyEmail || !body.contact1 || !body.country) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.companyEmail)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    const newCustomer = {
      id: nextId++,
      companyName: body.companyName,
      companyEmail: body.companyEmail,
      companyAddress: body.companyAddress,
      contact1: body.contact1,
      contact2: body.contact2 || "",
      country: body.country,
    }

    customers.push(newCustomer)

    return NextResponse.json(newCustomer, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to register customer" }, { status: 500 })
  }
}
