"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Send, FileText, Plus, Users } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const templates = [
  {
    id: 1,
    name: "Eslatma",
    content: "Hurmatli {name}, sizning navbatingiz ertaga soat {time}da. Klinikamizga vaqtida tashrif buyuring.",
  },
  {
    id: 2,
    name: "Tabrik",
    content: "Hurmatli {name}, tug'ilgan kuningiz bilan tabriklaymiz! Sizga sog'lik va baxt tilaymiz.",
  },
  {
    id: 3,
    name: "Natija",
    content: "Hurmatli {name}, tahlil natijalaringiz tayyor. Klinikaga tashrif buyurib olishingiz mumkin.",
  },
]

export function SmsPage() {
  const [contacts, setContacts] = useState([
    { id: 1, name: "Aliyev Vali", phone: "+998901234567", selected: false },
    { id: 2, name: "Nazarova Gulnora", phone: "+998901234568", selected: false },
    { id: 3, name: "Rahimov Bobur", phone: "+998901234569", selected: false },
    { id: 4, name: "Karimova Malika", phone: "+998901234570", selected: false },
    { id: 5, name: "Toshev Sardor", phone: "+998901234571", selected: false },
  ])
  const [selectedContacts, setSelectedContacts] = useState<number[]>([])
  const [selectedTemplate, setSelectedTemplate] = useState("")
  const [message, setMessage] = useState("")
  const [patientPhone, setPatientPhone] = useState("")

  const toggleContactSelection = (contactId: number) => {
    setSelectedContacts((prev) =>
      prev.includes(contactId) ? prev.filter((id) => id !== contactId) : [...prev, contactId],
    )
  }

  const selectAllContacts = () => {
    setSelectedContacts(contacts.map((c) => c.id))
  }

  const clearSelection = () => {
    setSelectedContacts([])
  }

  const handleTemplateSelect = (templateId: string) => {
    const template = templates.find((t) => t.id.toString() === templateId)
    if (template) {
      setMessage(template.content)
      setSelectedTemplate(templateId)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">SMS xabar</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Templates Card */}
        <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
          <CardHeader>
            <CardTitle className="text-gray-800 flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Shablonlar
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Select value={selectedTemplate} onValueChange={handleTemplateSelect}>
                <SelectTrigger className="bg-white/50 flex-1">
                  <SelectValue placeholder="Shablon tanlang" />
                </SelectTrigger>
                <SelectContent>
                  {templates.map((template) => (
                    <SelectItem key={template.id} value={template.id.toString()}>
                      {template.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button className="bg-green-600 hover:bg-green-700">
                <Plus className="h-4 w-4 mr-2" />
                Shablon qo'shish
              </Button>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium text-gray-700">Mavjud shablonlar:</h4>
              {templates.map((template) => (
                <div key={template.id} className="p-3 bg-white/30 rounded-lg">
                  <h5 className="font-medium text-sm text-gray-800">{template.name}</h5>
                  <p className="text-xs text-gray-600 mt-1">{template.content}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Message sending Card */}
        <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
          <CardHeader>
            <CardTitle className="text-gray-800 flex items-center gap-2">
              <Send className="h-5 w-5" />
              Xabar yuborish
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bemor telefon raqami</label>
              <Input
                type="tel"
                placeholder="+998901234567"
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                className="bg-white/50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Xabar matni</label>
              <Textarea
                placeholder="Xabar matnini kiriting..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                className="bg-white/50"
              />
            </div>

            <div className="flex justify-between items-center text-sm text-gray-600">
              <span>{message.length}/160 belgi</span>
              <span className="text-blue-600">1 SMS</span>
            </div>

            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              <Send className="h-4 w-4 mr-2" />
              Xabar yuborish
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Contacts Table Card */}
      <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800 flex items-center gap-2">
            <Users className="h-5 w-5" />
            Odamlar ro'yxati
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Button onClick={selectAllContacts} variant="outline" className="bg-white/50">
              Barchasini tanlash
            </Button>
            <Button onClick={clearSelection} variant="outline" className="bg-white/50">
              Tanlovni tozalash
            </Button>
            <div className="flex-1"></div>
            <span className="text-sm text-gray-600 flex items-center">{selectedContacts.length} kishi tanlangan</span>
          </div>

          <div className="border rounded-lg bg-white/30">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <input
                      type="checkbox"
                      checked={selectedContacts.length === contacts.length}
                      onChange={selectedContacts.length === contacts.length ? clearSelection : selectAllContacts}
                      className="rounded"
                    />
                  </TableHead>
                  <TableHead>Ism-familya</TableHead>
                  <TableHead>Telefon raqam</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contacts.map((contact) => (
                  <TableRow key={contact.id}>
                    <TableCell>
                      <input
                        type="checkbox"
                        checked={selectedContacts.includes(contact.id)}
                        onChange={() => toggleContactSelection(contact.id)}
                        className="rounded"
                      />
                    </TableCell>
                    <TableCell className="font-medium">{contact.name}</TableCell>
                    <TableCell>{contact.phone}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <Button className="w-full bg-blue-600 hover:bg-blue-700" disabled={selectedContacts.length === 0}>
            <Send className="h-4 w-4 mr-2" />
            Tanlangan odamlarga xabar yuborish ({selectedContacts.length})
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
