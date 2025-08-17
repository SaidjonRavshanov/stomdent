"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { HomePage } from "@/components/pages/home-page"
import { ReportsPage } from "@/components/pages/reports-page"
import { RegistrationPage } from "@/components/pages/registration-page"
import { DebtsPage } from "@/components/pages/debts-page"
import { WarehousePage } from "@/components/pages/warehouse-page"
import { PatientsPage } from "@/components/pages/patients-page"
import { SmsPage } from "@/components/pages/sms-page"
import { QueuesPage } from "@/components/pages/queues-page"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("home")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <HomePage />
      case "reports":
        return <ReportsPage />
      case "registration":
        return <RegistrationPage />
      case "debts":
        return <DebtsPage />
      case "warehouse":
        return <WarehousePage />
      case "patients":
        return <PatientsPage />
      case "sms":
        return <SmsPage />
      case "queues":
        return <QueuesPage />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <main className={`transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-16"} p-6`}>{renderContent()}</main>
    </div>
  )
}
