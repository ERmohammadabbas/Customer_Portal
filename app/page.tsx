"use client"

import { useState } from "react"
import RegistrationForm from "@/components/registration-form"
import CustomerList from "@/components/customer-list"

type Tab = "register" | "view"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("register")
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleRegistrationSuccess = () => {
    setRefreshTrigger((prev) => prev + 1)
    setActiveTab("view")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Customer Portal
              </h1>
              <p className="text-muted-foreground text-sm mt-1">Manage your customer database efficiently</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("register")}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              activeTab === "register"
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                : "bg-card text-foreground border border-border hover:border-primary/50"
            }`}
          >
            Register Customer
          </button>
          <button
            onClick={() => setActiveTab("view")}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              activeTab === "view"
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                : "bg-card text-foreground border border-border hover:border-primary/50"
            }`}
          >
            View Customers
          </button>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === "register" && (
            <div className="animate-in fade-in duration-300">
              <RegistrationForm onSuccess={handleRegistrationSuccess} />
            </div>
          )}
          {activeTab === "view" && (
            <div className="animate-in fade-in duration-300">
              <CustomerList key={refreshTrigger} />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
