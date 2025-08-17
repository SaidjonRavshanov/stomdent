"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BarChart3 } from "lucide-react"

export function ReportsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Xisobotlar</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium text-gray-700">Xodimlar</CardTitle>
            <Users className="h-6 w-6 text-blue-600" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-3xl font-bold text-gray-800">45</div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Shifokorlar</span>
                <span className="font-medium">15</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Hamshiralar</span>
                <span className="font-medium">20</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Boshqa xodimlar</span>
                <span className="font-medium">10</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium text-gray-700">Statistika</CardTitle>
            <BarChart3 className="h-6 w-6 text-green-600" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-3xl font-bold text-gray-800">98.5%</div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Muvaffaqiyatli davolanish</span>
                <span className="font-medium text-green-600">95%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Mijozlar mamnuniyati</span>
                <span className="font-medium text-blue-600">98%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Qayta tashrif</span>
                <span className="font-medium text-purple-600">85%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
