"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Eye, Trash2, Clock, User } from "lucide-react"

const queueData = [
  {
    id: 1,
    patientName: "Aliyev Vali Akramovich",
    phone: "+998901234567",
    time: "09:00",
    status: "kutmoqda",
    priority: "oddiy",
  },
  {
    id: 2,
    patientName: "Nazarova Gulnora Karimovna",
    phone: "+998901234568",
    time: "09:30",
    status: "jarayonda",
    priority: "shoshilinch",
  },
  {
    id: 3,
    patientName: "Rahimov Bobur Shavkatovich",
    phone: "+998901234569",
    time: "10:00",
    status: "kutmoqda",
    priority: "oddiy",
  },
  {
    id: 4,
    patientName: "Karimova Malika Azizovna",
    phone: "+998901234570",
    time: "10:30",
    status: "kutmoqda",
    priority: "muhim",
  },
  {
    id: 5,
    patientName: "Toshev Sardor Uktamovich",
    phone: "+998901234571",
    time: "11:00",
    status: "kutmoqda",
    priority: "oddiy",
  },
]

export function QueuesPage() {
  const [queue, setQueue] = useState(queueData)

  const clearQueue = () => {
    setQueue([])
  }

  const removeFromQueue = (id: number) => {
    setQueue(queue.filter((item) => item.id !== id))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "kutmoqda":
        return "bg-yellow-100 text-yellow-800"
      case "jarayonda":
        return "bg-blue-100 text-blue-800"
      case "tugallangan":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "shoshilinch":
        return "bg-red-100 text-red-800"
      case "muhim":
        return "bg-orange-100 text-orange-800"
      case "oddiy":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Navbatlar</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-white/50">
            <Eye className="h-4 w-4 mr-2" />
            Ko'rish
          </Button>
          <Button variant="outline" className="bg-red-50 text-red-600 hover:bg-red-100" onClick={clearQueue}>
            <Trash2 className="h-4 w-4 mr-2" />
            Tozalash
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-gray-800 flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />
              Jami navbat
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-800">{queue.length}</div>
            <p className="text-sm text-gray-600">kishi navbatda</p>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-gray-800 flex items-center gap-2">
              <User className="h-5 w-5 text-green-600" />
              Jarayonda
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-800">
              {queue.filter((item) => item.status === "jarayonda").length}
            </div>
            <p className="text-sm text-gray-600">bemor ko'rilmoqda</p>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-gray-800 flex items-center gap-2">
              <Clock className="h-5 w-5 text-orange-600" />
              Kutayotgan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-800">
              {queue.filter((item) => item.status === "kutmoqda").length}
            </div>
            <p className="text-sm text-gray-600">bemor kutmoqda</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800">Navbat ro'yxati</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {queue.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Navbat bo'sh</p>
            </div>
          ) : (
            queue.map((item, index) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-white/30 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-800 rounded-full font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">{item.patientName}</h4>
                    <p className="text-sm text-gray-600">{item.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge className={getPriorityColor(item.priority)}>{item.priority}</Badge>
                  <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                  <span className="text-sm font-medium text-gray-700">{item.time}</span>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-red-600 hover:text-red-700"
                    onClick={() => removeFromQueue(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}
