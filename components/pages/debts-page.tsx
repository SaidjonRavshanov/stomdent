"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Eye, Edit, Trash2 } from "lucide-react"

const debtData = [
  {
    id: 1,
    time: "2024-01-15 09:00",
    patientId: "P001",
    patientName: "Aliyev Vali",
    phone: "+998901234567",
    staff: "Hamshira Olima",
    doctor: "Dr. Karimov",
    amount: "500,000",
    type: "qarzdor",
  },
  {
    id: 2,
    time: "2024-01-15 10:30",
    patientId: "P002",
    patientName: "Nazarova Gulnora",
    phone: "+998901234568",
    staff: "Hamshira Sevara",
    doctor: "Dr. Toshev",
    amount: "300,000",
    type: "to'lamagan",
  },
]

export function DebtsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStaff, setSelectedStaff] = useState("")
  const [debtType, setDebtType] = useState("")

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Qarzdorlik</h1>

      <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800">Qarzdorlik boshqaruvi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-4">
            <Select value={selectedStaff} onValueChange={setSelectedStaff}>
              <SelectTrigger className="w-48 bg-white/50">
                <SelectValue placeholder="Xodim tanlash" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="olima">Hamshira Olima</SelectItem>
                <SelectItem value="sevara">Hamshira Sevara</SelectItem>
                <SelectItem value="karimov">Dr. Karimov</SelectItem>
              </SelectContent>
            </Select>

            <Select value={debtType} onValueChange={setDebtType}>
              <SelectTrigger className="w-48 bg-white/50">
                <SelectValue placeholder="Turi" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="qarzdor">Qarzdor</SelectItem>
                <SelectItem value="tolamagan">To'lamagan</SelectItem>
              </SelectContent>
            </Select>

            <Button className="bg-blue-600 hover:bg-blue-700">
              <Eye className="h-4 w-4 mr-2" />
              Ko'rish
            </Button>

            <div className="relative flex-1 min-w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Qidiruv..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white/50"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Vaqti</TableHead>
                <TableHead>Bemor ID</TableHead>
                <TableHead>Bemor ism-familya</TableHead>
                <TableHead>Tel raqam</TableHead>
                <TableHead>Xodim</TableHead>
                <TableHead>Shifokor</TableHead>
                <TableHead>Miqdor</TableHead>
                <TableHead>Turi</TableHead>
                <TableHead>Amallar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {debtData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.id}</TableCell>
                  <TableCell>{item.time}</TableCell>
                  <TableCell>{item.patientId}</TableCell>
                  <TableCell>{item.patientName}</TableCell>
                  <TableCell>{item.phone}</TableCell>
                  <TableCell>{item.staff}</TableCell>
                  <TableCell>{item.doctor}</TableCell>
                  <TableCell className="font-medium text-red-600">{item.amount} so'm</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        item.type === "qarzdor" ? "bg-red-100 text-red-800" : "bg-orange-100 text-orange-800"
                      }`}
                    >
                      {item.type}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex justify-center gap-2">
        {[1, 2, 3, 4, 5].map((page) => (
          <Button key={page} variant="outline" size="sm" className="bg-white/50">
            {page}
          </Button>
        ))}
      </div>
    </div>
  )
}
