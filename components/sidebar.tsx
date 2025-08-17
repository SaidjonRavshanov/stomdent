"use client"

import { Home, FileText, UserPlus, CreditCard, Package, Users, MessageSquare, Clock, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const menuItems = [
  { id: "home", label: "Bosh sahifa", icon: Home },
  { id: "reports", label: "Xisobotlar", icon: FileText },
  { id: "registration", label: "Registratsiya", icon: UserPlus },
  { id: "debts", label: "Qarzdorlik", icon: CreditCard },
  { id: "warehouse", label: "Ombor", icon: Package },
  { id: "patients", label: "Bemorlar", icon: Users },
  { id: "sms", label: "SMS xabar", icon: MessageSquare },
  { id: "queues", label: "Navbatlar", icon: Clock },
]

export function Sidebar({ activeTab, setActiveTab, isOpen, setIsOpen }: SidebarProps) {
  return (
    <div
      className={cn(
        "fixed left-0 top-0 h-full bg-white/20 backdrop-blur-md border-r border-white/30 shadow-xl transition-all duration-300 z-50",
        isOpen ? "w-64" : "w-16",
      )}
    >
      {/* Toggle Button */}
      <div className="flex justify-end p-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen(!isOpen)}
          className="hover:bg-white/20 text-gray-700"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Logo/Title */}
      {isOpen && (
        <div className="px-6 pb-6">
          <h1 className="text-2xl font-bold text-gray-800">Dental Klinika</h1>
          <p className="text-sm text-gray-600">Dashboard</p>
        </div>
      )}

      {/* Menu Items */}
      <nav className="px-3">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 mb-2 rounded-lg transition-all duration-200 text-left",
                activeTab === item.id
                  ? "bg-blue-500/20 text-blue-700 shadow-md"
                  : "hover:bg-white/20 text-gray-700 hover:text-gray-900",
              )}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {isOpen && <span className="font-medium">{item.label}</span>}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
