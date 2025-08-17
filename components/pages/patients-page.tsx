"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Eye, Edit, Trash2 } from "lucide-react"

const patientsData = [
  {
    id: 1,
    time: "2024-01-15 09:00",
    patientName: "Aliyev Vali Akramovich",
    phone: "+998901234567",
    region: "Toshkent",
    branch: "Markaziy filial",
  },
  {
    id: 2,
    time: "2024-01-15 10:30",
    patientName: "Nazarova Gulnora Karimovna",
    phone: "+998901234568",
    region: "Samarqand",
    branch: "Samarqand filiali",
  },
  {
    id: 3,
    time: "2024-01-15 14:00",
    patientName: "Rahimov Bobur Shavkatovich",
    phone: "+998901234569",
    region: "Buxoro",
    branch: "Buxoro filiali",
  },
]

export function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Bemorlar</h1>

      <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800">Bemorlar ro'yxati</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex gap-2">
              <Input
                type="datetime-local"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="bg-white/50"
                placeholder="Boshlanish vaqti"
              />
              <Input
                type="datetime-local"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="bg-white/50"
                placeholder="Tugash vaqti"
              />
            </div>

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
                <TableHead>Bemor ism-familya</TableHead>
                <TableHead>Tel raqam</TableHead>
                <TableHead>Viloyat</TableHead>
                <TableHead>Filial</TableHead>
                <TableHead>Amallar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {patientsData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.id}</TableCell>
                  <TableCell>{item.time}</TableCell>
                  <TableCell className="font-medium">{item.patientName}</TableCell>
                  <TableCell>{item.phone}</TableCell>
                  <TableCell>{item.region}</TableCell>
                  <TableCell>{item.branch}</TableCell>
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
