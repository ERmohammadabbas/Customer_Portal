"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

interface Customer {
  id: number
  companyName: string
  companyEmail: string
  companyAddress: string
  contact1: string
  contact2: string
  country: string
}

export default function CustomerList() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchCustomers()
  }, [])

  const fetchCustomers = async (search = "") => {
    setLoading(true)
    setError("")
    try {
      const url = search ? `/api/customers/search?q=${encodeURIComponent(search)}` : "/api/customers"
      const response = await fetch(url)
      if (!response.ok) throw new Error("Failed to fetch customers")
      const data = await response.json()
      setCustomers(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    if (value.length > 0) {
      fetchCustomers(value)
    } else {
      fetchCustomers()
    }
  }

  return (
    <Card className="bg-card border border-border/50 shadow-lg overflow-hidden">
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-6 text-foreground">Registered Customers</h2>

        <div className="mb-6">
          <Input
            type="text"
            placeholder="Search by company name, email, contact, or country..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="bg-input border-border placeholder:text-muted-foreground w-full"
          />
        </div>

        {error && <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-800 mb-4">✗ {error}</div>}

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
            </div>
            <p className="text-muted-foreground mt-2">Loading customers...</p>
          </div>
        ) : customers.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No customers found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50 bg-secondary/30">
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Company Name</th>
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Email</th>
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Contact 1</th>
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Contact 2</th>
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Country</th>
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Address</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer, index) => (
                  <tr
                    key={customer.id}
                    className={`border-b border-border/30 hover:bg-secondary/20 transition-colors ${
                      index % 2 === 0 ? "bg-background/30" : ""
                    }`}
                  >
                    <td className="px-6 py-4 font-medium text-foreground">{customer.companyName}</td>
                    <td className="px-6 py-4 text-muted-foreground">{customer.companyEmail}</td>
                    <td className="px-6 py-4 text-muted-foreground">{customer.contact1}</td>
                    <td className="px-6 py-4 text-muted-foreground">{customer.contact2 || "-"}</td>
                    <td className="px-6 py-4 text-muted-foreground">{customer.country}</td>
                    <td className="px-6 py-4 text-muted-foreground text-xs">{customer.companyAddress}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-border/50">
          <p className="text-sm text-muted-foreground">
            Total: <span className="font-semibold text-foreground">{customers.length}</span> customer
            {customers.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>
    </Card>
  )
}
