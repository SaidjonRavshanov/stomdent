"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Plus,
  Search,
  Edit,
  Trash2,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  User,
  Stethoscope,
  CreditCard,
  Receipt,
  Clock,
  DollarSign,
} from "lucide-react"

const registrationData = [
  {
    id: 1,
    time: "2024-01-15 09:00",
    patientId: "P001",
    patientName: "Aliyev Vali",
    phone: "+998901234567",
    staff: "Hamshira Olima",
    doctor: "Dr. Karimov",
  },
  {
    id: 2,
    time: "2024-01-15 10:30",
    patientId: "P002",
    patientName: "Nazarova Gulnora",
    phone: "+998901234568",
    staff: "Hamshira Sevara",
    doctor: "Dr. Toshev",
  },
  {
    id: 3,
    time: "2024-01-15 14:00",
    patientId: "P003",
    patientName: "Rahimov Bobur",
    phone: "+998901234569",
    staff: "Hamshira Olima",
    doctor: "Dr. Karimov",
  },
]

const teethNumbers = {
  children: Array.from({ length: 20 }, (_, i) => i + 1),
  adults: Array.from({ length: 32 }, (_, i) => i + 1),
}

const treatmentTypes = ["Tish olish", "Plomba qo'yish", "Tish tozalash", "Protez", "Implant", "Ortodontiya"]

const paymentHistory = [
  { id: 1, amount: "500000", discount: "50000", type: "Naqd", time: "2024-01-15 10:00", note: "Birinchi to'lov" },
  { id: 2, amount: "300000", discount: "0", type: "Plastik", time: "2024-01-15 11:00", note: "Qo'shimcha to'lov" },
]

export function RegistrationPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [patientInfoExpanded, setPatientInfoExpanded] = useState(true)
  const [activeTab, setActiveTab] = useState("doctors")
  const [selectedTeethType, setSelectedTeethType] = useState("adults")
  const [selectedTeeth, setSelectedTeeth] = useState<number[]>([])
  const [paymentCardView, setPaymentCardView] = useState("history")
  const [showExitConfirm, setShowExitConfirm] = useState(false)

  // Form states
  const [formData, setFormData] = useState({
    patientId: "",
    patientName: "",
    staff: "",
    branch: "",
    totalAmount: "",
    fullName: "",
    region: "",
    privilege: "",
    phone: "",
    district: "",
    gender: "",
    birthDate: "",
    address: "",
    selectedDoctor: "",
    selectedTreatments: [] as string[],
    paymentAmount: "",
    discountAmount: "",
    discountPercent: "",
    paymentType: "",
    paymentNote: "",
  })

  const toggleTooth = (toothNumber: number) => {
    setSelectedTeeth((prev) =>
      prev.includes(toothNumber) ? prev.filter((t) => t !== toothNumber) : [...prev, toothNumber],
    )
  }

  const toggleTreatment = (treatment: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedTreatments: prev.selectedTreatments.includes(treatment)
        ? prev.selectedTreatments.filter((t) => t !== treatment)
        : [...prev.selectedTreatments, treatment],
    }))
  }

  const handleCloseModal = () => {
    setShowExitConfirm(true)
  }

  const confirmExit = () => {
    setShowExitConfirm(false)
    setIsAddModalOpen(false)
    // Reset form data
    setFormData({
      patientId: "",
      patientName: "",
      staff: "",
      branch: "",
      totalAmount: "",
      fullName: "",
      region: "",
      privilege: "",
      phone: "",
      district: "",
      gender: "",
      birthDate: "",
      address: "",
      selectedDoctor: "",
      selectedTreatments: [],
      paymentAmount: "",
      discountAmount: "",
      discountPercent: "",
      paymentType: "",
      paymentNote: "",
    })
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Registratsiya</h1>

      <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800">Registratsiya boshqaruvi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-wrap gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setIsAddModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Qo'shish
            </Button>

            <div className="flex gap-2">
              <Input
                type="datetime-local"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="bg-white/50"
              />
              <Input
                type="datetime-local"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="bg-white/50"
              />
            </div>

            <Button variant="outline" className="bg-white/50">
              <RefreshCw className="h-4 w-4 mr-2" />
              Yangilash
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

      {/* Registration Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={handleCloseModal}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <DialogTitle className="text-2xl font-bold text-gray-800">Yangi registratsiya qo'shish</DialogTitle>
            <div className="flex gap-2">
              <Button className="bg-green-600 hover:bg-green-700 text-white">Saqlash</Button>
              <Button variant="outline" onClick={handleCloseModal}>
                Chiqish
              </Button>
            </div>
          </DialogHeader>

          <div className="space-y-6">
            {/* Top row */}
            <div className="grid grid-cols-5 gap-4">
              <Select
                value={formData.patientId}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, patientId: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Bemor ID" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="P001">P001</SelectItem>
                  <SelectItem value="P002">P002</SelectItem>
                  <SelectItem value="P003">P003</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={formData.patientName}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, patientName: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Bemor ism-familya" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Aliyev Vali">Aliyev Vali</SelectItem>
                  <SelectItem value="Nazarova Gulnora">Nazarova Gulnora</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={formData.staff}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, staff: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Xodim" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Hamshira Olima">Hamshira Olima</SelectItem>
                  <SelectItem value="Hamshira Sevara">Hamshira Sevara</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={formData.branch}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, branch: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Filial" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Markaziy">Markaziy filial</SelectItem>
                  <SelectItem value="Samarqand">Samarqand filiali</SelectItem>
                </SelectContent>
              </Select>

              <Input
                placeholder="Umumiy summa"
                value={formData.totalAmount}
                onChange={(e) => setFormData((prev) => ({ ...prev, totalAmount: e.target.value }))}
              />
            </div>

            {/* Patient Information Section */}
            <Card className="bg-white/30">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Bemor ma'lumotlari</CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setPatientInfoExpanded(!patientInfoExpanded)}>
                    {patientInfoExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </Button>
                </div>
              </CardHeader>
              {patientInfoExpanded && (
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <Input
                      placeholder="Bemor ism-familya"
                      value={formData.fullName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                    />
                    <Select
                      value={formData.region}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, region: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Viloyat" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Toshkent">Toshkent</SelectItem>
                        <SelectItem value="Samarqand">Samarqand</SelectItem>
                        <SelectItem value="Buxoro">Buxoro</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select
                      value={formData.privilege}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, privilege: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Imtiyoz" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="imtiyozli">Imtiyozli</SelectItem>
                        <SelectItem value="imtiyozsiz">Imtiyozsiz</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <Input
                      placeholder="Tel raqam"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    />
                    <Input
                      placeholder="Tuman"
                      value={formData.district}
                      onChange={(e) => setFormData((prev) => ({ ...prev, district: e.target.value }))}
                    />
                    <Select
                      value={formData.gender}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, gender: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Jins" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="erkak">Erkak</SelectItem>
                        <SelectItem value="ayol">Ayol</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <Input
                      type="date"
                      placeholder="Tug'ilgan sana"
                      value={formData.birthDate}
                      onChange={(e) => setFormData((prev) => ({ ...prev, birthDate: e.target.value }))}
                    />
                    <Input
                      placeholder="Uy manzil"
                      value={formData.address}
                      onChange={(e) => setFormData((prev) => ({ ...prev, address: e.target.value }))}
                    />
                    <Button className="bg-green-600 hover:bg-green-700">Saqlash</Button>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Tab Buttons */}
            <div className="flex gap-2">
              <Button
                variant={activeTab === "doctors" ? "default" : "outline"}
                onClick={() => setActiveTab("doctors")}
                className="flex items-center gap-2"
              >
                <Stethoscope className="h-4 w-4" />
                Shifokorlar
              </Button>
              <Button
                variant={activeTab === "treatments" ? "default" : "outline"}
                onClick={() => setActiveTab("treatments")}
                className="flex items-center gap-2"
              >
                <User className="h-4 w-4" />
                Muolajalar
              </Button>
              <Button
                variant={activeTab === "payment" ? "default" : "outline"}
                onClick={() => setActiveTab("payment")}
                className="flex items-center gap-2"
              >
                <CreditCard className="h-4 w-4" />
                To'lov
              </Button>
            </div>

            {/* Tab Content */}
            {activeTab === "doctors" && (
              <Card className="bg-white/30">
                <CardHeader>
                  <CardTitle>Shifokor tanlash</CardTitle>
                </CardHeader>
                <CardContent>
                  <Select
                    value={formData.selectedDoctor}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, selectedDoctor: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Shifokorni tanlang" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Dr. Karimov">Dr. Karimov</SelectItem>
                      <SelectItem value="Dr. Toshev">Dr. Toshev</SelectItem>
                      <SelectItem value="Dr. Nazarov">Dr. Nazarov</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>
            )}

            {activeTab === "treatments" && (
              <div className="grid grid-cols-2 gap-6">
                {/* Teeth Selection Card */}
                <Card className="bg-white/30">
                  <CardHeader>
                    <CardTitle>Tishlar</CardTitle>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant={selectedTeethType === "children" ? "default" : "outline"}
                        onClick={() => setSelectedTeethType("children")}
                      >
                        Bolalar
                      </Button>
                      <Button
                        size="sm"
                        variant={selectedTeethType === "adults" ? "default" : "outline"}
                        onClick={() => setSelectedTeethType("adults")}
                      >
                        Kattalar
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-8 gap-2">
                      {teethNumbers[selectedTeethType].map((toothNumber) => (
                        <Button
                          key={toothNumber}
                          size="sm"
                          variant={selectedTeeth.includes(toothNumber) ? "default" : "outline"}
                          onClick={() => toggleTooth(toothNumber)}
                          className="aspect-square"
                        >
                          {toothNumber}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Treatment Types Card */}
                <Card className="bg-white/30">
                  <CardHeader>
                    <CardTitle>Muolaja turlari</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {treatmentTypes.map((treatment) => (
                        <div key={treatment} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={treatment}
                            checked={formData.selectedTreatments.includes(treatment)}
                            onChange={() => toggleTreatment(treatment)}
                            className="rounded"
                          />
                          <label htmlFor={treatment} className="text-sm font-medium">
                            {treatment}
                          </label>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "payment" && (
              <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 space-y-4">
                  {/* Payment View Toggle */}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant={paymentCardView === "history" ? "default" : "outline"}
                      onClick={() => setPaymentCardView("history")}
                    >
                      To'lov tarixi
                    </Button>
                    <Button
                      size="sm"
                      variant={paymentCardView === "form" ? "default" : "outline"}
                      onClick={() => setPaymentCardView("form")}
                    >
                      Yangi to'lov
                    </Button>
                  </div>

                  {paymentCardView === "history" ? (
                    <Card className="bg-white/30">
                      <CardHeader>
                        <CardTitle>To'lov tarixi</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>To'langan summa</TableHead>
                              <TableHead>Skidka summa</TableHead>
                              <TableHead>To'lov turi</TableHead>
                              <TableHead>Vaqti</TableHead>
                              <TableHead>Izoh</TableHead>
                              <TableHead>Amal</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {paymentHistory.map((payment) => (
                              <TableRow key={payment.id}>
                                <TableCell>{payment.amount} so'm</TableCell>
                                <TableCell>{payment.discount} so'm</TableCell>
                                <TableCell>{payment.type}</TableCell>
                                <TableCell>{payment.time}</TableCell>
                                <TableCell>{payment.note}</TableCell>
                                <TableCell>
                                  <Button size="sm" variant="outline" className="text-red-600">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card className="bg-white/30">
                      <CardHeader>
                        <CardTitle>Yangi to'lov</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <Input
                            placeholder="To'layotgan summa"
                            value={formData.paymentAmount}
                            onChange={(e) => setFormData((prev) => ({ ...prev, paymentAmount: e.target.value }))}
                          />
                          <Input
                            placeholder="Skidka summa"
                            value={formData.discountAmount}
                            onChange={(e) => setFormData((prev) => ({ ...prev, discountAmount: e.target.value }))}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <Input
                            placeholder="Skidka foiz"
                            value={formData.discountPercent}
                            onChange={(e) => setFormData((prev) => ({ ...prev, discountPercent: e.target.value }))}
                          />
                          <Select
                            value={formData.paymentType}
                            onValueChange={(value) => setFormData((prev) => ({ ...prev, paymentType: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="To'lov turi" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="naqd">Naqd</SelectItem>
                              <SelectItem value="plastik">Plastik</SelectItem>
                              <SelectItem value="click">Click</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Textarea
                          placeholder="Izoh"
                          value={formData.paymentNote}
                          onChange={(e) => setFormData((prev) => ({ ...prev, paymentNote: e.target.value }))}
                        />
                      </CardContent>
                    </Card>
                  )}
                </div>

                {/* Side Buttons */}
                <div className="space-y-2">
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    <Receipt className="h-4 w-4 mr-2" />
                    Chek
                  </Button>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <Clock className="h-4 w-4 mr-2" />
                    Navbat
                  </Button>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    <DollarSign className="h-4 w-4 mr-2" />
                    To'lov
                  </Button>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Exit Confirmation Dialog */}
      <Dialog open={showExitConfirm} onOpenChange={setShowExitConfirm}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Chiqishni tasdiqlang</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-gray-600">Haqiqatan ham chiqmoqchimisiz? Barcha o'zgarishlar saqlanmaydi.</p>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setShowExitConfirm(false)}>
                Yo'q
              </Button>
              <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={confirmExit}>
                Ha
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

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
                <TableHead>Amallar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {registrationData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.id}</TableCell>
                  <TableCell>{item.time}</TableCell>
                  <TableCell>{item.patientId}</TableCell>
                  <TableCell>{item.patientName}</TableCell>
                  <TableCell>{item.phone}</TableCell>
                  <TableCell>{item.staff}</TableCell>
                  <TableCell>{item.doctor}</TableCell>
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
