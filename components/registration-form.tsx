"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

interface RegistrationFormProps {
  onSuccess: () => void
}

export default function RegistrationForm({ onSuccess }: RegistrationFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    companyName: "",
    companyEmail: "",
    companyAddress: "",
    contact1: "",
    contact2: "",
    country: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess(false)

    try {
      const response = await fetch("/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to register customer")
      }

      setSuccess(true)
      setFormData({
        companyName: "",
        companyEmail: "",
        companyAddress: "",
        contact1: "",
        contact2: "",
        country: "",
      })

      setTimeout(() => {
        onSuccess()
        setSuccess(false)
      }, 1500)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="bg-card border border-border/50 shadow-lg">
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-6 text-foreground">Register New Customer</h2>

        {success && (
          <div className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 text-green-800">
            ✓ Customer registered successfully!
          </div>
        )}

        {error && <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-800">✗ {error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Company Name</label>
              <Input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Acme Corporation"
                required
                className="bg-input border-border placeholder:text-muted-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Company Email</label>
              <Input
                type="email"
                name="companyEmail"
                value={formData.companyEmail}
                onChange={handleChange}
                placeholder="contact@acme.com"
                required
                className="bg-input border-border placeholder:text-muted-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Contact 1</label>
              <Input
                type="tel"
                name="contact1"
                value={formData.contact1}
                onChange={handleChange}
                placeholder="+1 (555) 123-4567"
                required
                className="bg-input border-border placeholder:text-muted-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Contact 2</label>
              <Input
                type="tel"
                name="contact2"
                value={formData.contact2}
                onChange={handleChange}
                placeholder="+1 (555) 987-6543"
                className="bg-input border-border placeholder:text-muted-foreground"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-foreground mb-2">Company Address</label>
              <Input
                type="text"
                name="companyAddress"
                value={formData.companyAddress}
                onChange={handleChange}
                placeholder="123 Business Street, City, State"
                required
                className="bg-input border-border placeholder:text-muted-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Country</label>
              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-md bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Select Country</option>
                <option value="United States">United States</option>
                <option value="Canada">Canada</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Australia">Australia</option>
                <option value="Germany">Germany</option>
                <option value="France">France</option>
                <option value="Japan">Japan</option>
                <option value="India">India</option>
                <option value="Brazil">Brazil</option>
                <option value="Mexico">Mexico</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 px-4 rounded-lg transition-all duration-200"
            >
              {loading ? "Registering..." : "Register Customer"}
            </Button>
            <Button
              type="button"
              onClick={() =>
                setFormData({
                  companyName: "",
                  companyEmail: "",
                  companyAddress: "",
                  contact1: "",
                  contact2: "",
                  country: "",
                })
              }
              className="flex-1 bg-secondary hover:bg-secondary/80 text-secondary-foreground font-medium py-2 px-4 rounded-lg transition-all duration-200"
            >
              Clear
            </Button>
          </div>
        </form>
      </div>
    </Card>
  )
}
