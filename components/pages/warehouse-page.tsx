"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Edit, Trash2 } from "lucide-react"

const medicineData = [
  { id: 1, name: "Paracetamol", quantity: 150, price: "5,000" },
  { id: 2, name: "Ibuprofen", quantity: 80, price: "8,000" },
  { id: 3, name: "Amoxicillin", quantity: 45, price: "12,000" },
  { id: 4, name: "Aspirin", quantity: 200, price: "3,000" },
  { id: 5, name: "Ciprofloxacin", quantity: 30, price: "15,000" },
]

export function WarehousePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Ombor</h1>

      <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-gray-800">Dorilar ro'yxati</CardTitle>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Qo'shish
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Dori nomi</TableHead>
                <TableHead>Soni</TableHead>
                <TableHead>Narxi</TableHead>
                <TableHead>Amallar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {medicineData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.id}</TableCell>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        item.quantity < 50
                          ? "bg-red-100 text-red-800"
                          : item.quantity < 100
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-800"
                      }`}
                    >
                      {item.quantity} dona
                    </span>
                  </TableCell>
                  <TableCell className="font-medium">{item.price} so'm</TableCell>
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
