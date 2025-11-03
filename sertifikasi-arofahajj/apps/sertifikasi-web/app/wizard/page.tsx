'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Breadcrumb from '@/components/layout/Breadcrumb'
import { 
  ChevronRight,
  ChevronLeft,
  Upload,
  FileText,
  CheckCircle,
  AlertCircle,
  Clock,
  Shield,
  Star,
  Zap,
  Search,
  Plus,
  X,
  Download,
  Eye
} from 'lucide-react'

// Form validation schemas
const step1Schema = z.object({
  category: z.string().min(1, 'Pilih kategori terlebih dahulu'),
})

const step2Schema = z.object({
  subcategories: z.array(z.string()).min(1, 'Pilih minimal satu subkategori'),
})

const step3Schema = z.object({
  services: z.array(z.string()).min(1, 'Pilih minimal satu layanan'),
})

const step4Schema = z.object({
  documents: z.array(z.object({
    name: z.string(),
    file: z.any(),
    type: z.string()
  })).min(1, 'Upload minimal satu dokumen')
})

const step5Schema = z.object({
  companyName: z.string().min(1, 'Nama perusahaan wajib diisi'),
  contactPerson: z.string().min(1, 'Nama kontak wajib diisi'),
  email: z.string().email('Email tidak valid'),
  phone: z.string().min(10, 'Nomor telepon minimal 10 digit'),
  address: z.string().min(1, 'Alamat wajib diisi'),
})

const step6Schema = z.object({
  paymentMethod: z.string().min(1, 'Pilih metode pembayaran'),
  agreeTerms: z.boolean().refine(val => val === true, 'Anda harus menyetujui syarat dan ketentuan')
})

type WizardFormData = z.infer<typeof step1Schema> & 
  z.infer<typeof step2Schema> & 
  z.infer<typeof step3Schema> & 
  z.infer<typeof step4Schema> & 
  z.infer<typeof step5Schema> & 
  z.infer<typeof step6Schema>

const WizardPage = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([])
  const [selectedServices, setSelectedServices] = useState<any[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid }
  } = useForm<WizardFormData>({
    resolver: zodResolver(
      currentStep === 1 ? step1Schema :
      currentStep === 2 ? step2Schema :
      currentStep === 3 ? step3Schema :
      currentStep === 4 ? step4Schema :
      currentStep === 5 ? step5Schema :
      step6Schema
    ),
    mode: 'onChange'
  })

  // Mock data
  const categories = [
    { id: 'religi-ibadah', name: 'Religi & Ibadah', emoji: '🕌' },
    { id: 'pariwisata-travel', name: 'Pariwisata & Travel', emoji: '🌴' },
    { id: 'transportasi-logistik', name: 'Transportasi & Logistik', emoji: '🚛' },
    { id: 'konstruksi-properti', name: 'Konstruksi & Properti', emoji: '🏗️' },
  ]

  const subcategories = {
    'religi-ibadah': [
      { id: 'ppiu', name: 'Penyelenggara Umrah (PPIU)', services: 10 },
      { id: 'pihk', name: 'Penyelenggara Haji Khusus (PIHK)', services: 10 },
      { id: 'bimbingan', name: 'Bimbingan & Pembimbing Ibadah', services: 10 },
      { id: 'asosiasi', name: 'Asosiasi & Lembaga Haji/Umrah', services: 10 },
    ]
  }

  const services = {
    'ppiu': [
      { id: 'izin-ppiu', name: 'Izin PPIU (Kemenag RI)', price: 5000000, sla: '14 hari' },
      { id: 'sertifikasi-pembimbing', name: 'Sertifikasi Pembimbing Ibadah Umrah', price: 2000000, sla: '7 hari' },
      { id: 'izin-kantor', name: 'Izin Kantor Penjualan PPIU', price: 3000000, sla: '10 hari' },
    ]
  }

  const steps = [
    { id: 1, title: 'Pilih Kategori', icon: Shield },
    { id: 2, title: 'Pilih Subkategori', icon: ChevronRight },
    { id: 3, title: 'Pilih Layanan', icon: Star },
    { id: 4, title: 'Upload Dokumen', icon: Upload },
    { id: 5, title: 'Data Perusahaan', icon: FileText },
    { id: 6, title: 'Konfirmasi & Bayar', icon: CheckCircle },
  ]

  const breadcrumbItems = [
    { label: 'Wizard Sertifikasi' }
  ]

  const nextStep = () => {
    if (currentStep < 6) {
      setCompletedSteps([...completedSteps, currentStep])
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    const newFiles = files.map(file => ({
      name: file.name,
      file: file,
      type: file.type,
      size: file.size
    }))
    setUploadedFiles([...uploadedFiles, ...newFiles])
  }

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index))
  }

  const calculateTotal = () => {
    return selectedServices.reduce((total, service) => total + service.price, 0)
  }

  const onSubmit = async (data: any) => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    alert('Pengajuan berhasil dikirim!')
  }

  const progressPercentage = (completedSteps.length / 6) * 100

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb items={breadcrumbItems} />
        
        {/* Progress Header */}
        <motion.div
          className="bg-white rounded-xl shadow-md p-6 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">Wizard Sertifikasi</h1>
            <Badge className="bg-blue-100 text-blue-700">
              Langkah {currentStep} dari 6
            </Badge>
          </div>
          
          <Progress value={progressPercentage} className="mb-6" />
          
          <div className="flex justify-between">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`flex flex-col items-center ${
                  step.id === currentStep ? 'text-blue-600' : 
                  completedSteps.includes(step.id) ? 'text-green-600' : 'text-gray-400'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                  step.id === currentStep ? 'bg-blue-600 text-white' :
                  completedSteps.includes(step.id) ? 'bg-green-600 text-white' : 'bg-gray-200'
                }`}>
                  {completedSteps.includes(step.id) ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                <span className="text-xs text-center">{step.title}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Form Content */}
        <motion.div
          className="bg-white rounded-xl shadow-md p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Step 1: Pilih Kategori */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-xl font-bold mb-6">Pilih Kategori Sertifikasi</h2>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {categories.map((category) => (
                      <motion.div
                        key={category.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Card
                          className={`cursor-pointer transition-all ${
                            field.value === category.id
                              ? 'border-blue-500 bg-blue-50'
                              : 'hover:border-gray-300'
                          }`}
                          onClick={() => field.onChange(category.id)}
                        >
                          <CardContent className="p-6">
                            <div className="flex items-center space-x-4">
                              <div className="text-3xl">{category.emoji}</div>
                              <div>
                                <h3 className="font-semibold">{category.name}</h3>
                                <p className="text-sm text-gray-600">
                                  {subcategories[category.id as keyof typeof subcategories]?.length || 0} subkategori
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                )}
              />
              {errors.category && (
                <p className="text-red-500 text-sm mt-2">{errors.category.message}</p>
              )}
            </div>
          )}

          {/* Step 2: Pilih Subkategori */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-xl font-bold mb-6">Pilih Subkategori</h2>
              <Controller
                name="subcategories"
                control={control}
                render={({ field }) => (
                  <div className="space-y-4">
                    {subcategories[watch('category') as keyof typeof subcategories]?.map((subcat) => (
                      <motion.div
                        key={subcat.id}
                        whileHover={{ scale: 1.01 }}
                      >
                        <Card
                          className={`cursor-pointer transition-all ${
                            field.value?.includes(subcat.id)
                              ? 'border-blue-500 bg-blue-50'
                              : 'hover:border-gray-300'
                          }`}
                          onClick={() => {
                            const newValue = field.value?.includes(subcat.id)
                              ? field.value.filter((id: string) => id !== subcat.id)
                              : [...(field.value || []), subcat.id]
                            field.onChange(newValue)
                          }}
                        >
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <Checkbox
                                  checked={field.value?.includes(subcat.id)}
                                  onChange={() => {}}
                                />
                                <div>
                                  <h3 className="font-semibold">{subcat.name}</h3>
                                  <p className="text-sm text-gray-600">{subcat.services} layanan tersedia</p>
                                </div>
                              </div>
                              <ChevronRight className="w-5 h-5 text-gray-400" />
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                )}
              />
              {errors.subcategories && (
                <p className="text-red-500 text-sm mt-2">{errors.subcategories.message}</p>
              )}
            </div>
          )}

          {/* Step 3: Pilih Layanan */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-xl font-bold mb-6">Pilih Layanan Sertifikasi</h2>
              <Controller
                name="services"
                control={control}
                render={({ field }) => (
                  <div className="space-y-4">
                    {services[watch('subcategories')?.[0] as keyof typeof services]?.map((service) => (
                      <motion.div
                        key={service.id}
                        whileHover={{ scale: 1.01 }}
                      >
                        <Card
                          className={`cursor-pointer transition-all ${
                            field.value?.includes(service.id)
                              ? 'border-blue-500 bg-blue-50'
                              : 'hover:border-gray-300'
                          }`}
                          onClick={() => {
                            const isSelected = field.value?.includes(service.id)
                            const newServices = isSelected
                              ? field.value.filter((id: string) => id !== service.id)
                              : [...(field.value || []), service.id]
                            field.onChange(newServices)
                            
                            // Update selected services for price calculation
                            if (!isSelected) {
                              setSelectedServices([...selectedServices, service])
                            } else {
                              setSelectedServices(selectedServices.filter(s => s.id !== service.id))
                            }
                          }}
                        >
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <Checkbox
                                  checked={field.value?.includes(service.id)}
                                  onChange={() => {}}
                                />
                                <div>
                                  <h3 className="font-semibold">{service.name}</h3>
                                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                                    <span className="flex items-center">
                                      <Clock className="w-4 h-4 mr-1" />
                                      {service.sla}
                                    </span>
                                    <span className="font-semibold text-blue-600">
                                      Rp {service.price.toLocaleString('id-ID')}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <Star className="w-5 h-5 text-yellow-500" />
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                )}
              />
              {selectedServices.length > 0 && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total Estimasi Biaya:</span>
                    <span className="text-xl font-bold text-blue-600">
                      Rp {calculateTotal().toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              )}
              {errors.services && (
                <p className="text-red-500 text-sm mt-2">{errors.services.message}</p>
              )}
            </div>
          )}

          {/* Step 4: Upload Dokumen */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-xl font-bold mb-6">Upload Dokumen Pendukung</h2>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-6">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">
                  Drag & drop files here, or click to select files
                </p>
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload">
                  <Button variant="outline" className="cursor-pointer">
                    <Plus className="w-4 h-4 mr-2" />
                    Pilih File
                  </Button>
                </label>
              </div>

              {uploadedFiles.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-semibold mb-2">Files Uploaded:</h3>
                  {uploadedFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <FileText className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="font-medium">{file.name}</p>
                          <p className="text-sm text-gray-500">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {errors.documents && (
                <p className="text-red-500 text-sm mt-2">{errors.documents.message}</p>
              )}
            </div>
          )}

          {/* Step 5: Data Perusahaan */}
          {currentStep === 5 && (
            <div>
              <h2 className="text-xl font-bold mb-6">Data Perusahaan</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Nama Perusahaan *</label>
                  <Controller
                    name="companyName"
                    control={control}
                    render={({ field }) => (
                      <Input {...field} placeholder="PT. Contoh Perusahaan" />
                    )}
                  />
                  {errors.companyName && (
                    <p className="text-red-500 text-sm mt-1">{errors.companyName.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Nama Kontak *</label>
                  <Controller
                    name="contactPerson"
                    control={control}
                    render={({ field }) => (
                      <Input {...field} placeholder="John Doe" />
                    )}
                  />
                  {errors.contactPerson && (
                    <p className="text-red-500 text-sm mt-1">{errors.contactPerson.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <Input {...field} type="email" placeholder="email@company.com" />
                    )}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Telepon *</label>
                  <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                      <Input {...field} placeholder="+62 812-3456-7890" />
                    )}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Alamat *</label>
                  <Controller
                    name="address"
                    control={control}
                    render={({ field }) => (
                      <Textarea {...field} placeholder="Jl. Contoh No. 123, Jakarta" rows={3} />
                    )}
                  />
                  {errors.address && (
                    <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Konfirmasi & Pembayaran */}
          {currentStep === 6 && (
            <div>
              <h2 className="text-xl font-bold mb-6">Konfirmasi & Pembayaran</h2>
              
              <div className="space-y-6">
                {/* Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle>Ringkasan Pengajuan</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Kategori</p>
                        <p className="font-semibold">
                          {categories.find(c => c.id === watch('category'))?.name}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Layanan</p>
                        <p className="font-semibold">{selectedServices.length} layanan</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Perusahaan</p>
                        <p className="font-semibold">{watch('companyName')}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p className="font-semibold">{watch('email')}</p>
                      </div>
                    </div>
                    
                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold">Total Biaya:</span>
                        <span className="text-2xl font-bold text-blue-600">
                          Rp {calculateTotal().toLocaleString('id-ID')}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Method */}
                <div>
                  <label className="block text-sm font-medium mb-2">Metode Pembayaran *</label>
                  <Controller
                    name="paymentMethod"
                    control={control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih metode pembayaran" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="transfer">Transfer Bank</SelectItem>
                          <SelectItem value="virtual-account">Virtual Account</SelectItem>
                          <SelectItem value="ewallet">E-Wallet</SelectItem>
                          <SelectItem="credit-card">Kartu Kredit</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.paymentMethod && (
                    <p className="text-red-500 text-sm mt-1">{errors.paymentMethod.message}</p>
                  )}
                </div>

                {/* Terms */}
                <Controller
                  name="agreeTerms"
                  control={control}
                  render={({ field }) => (
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="terms"
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                      <label htmlFor="terms" className="text-sm text-gray-600">
                        Saya menyetujui{' '}
                        <a href="#" className="text-blue-600 hover:underline">
                          syarat dan ketentuan
                        </a>{' '}
                        yang berlaku
                      </label>
                    </div>
                  )}
                />
                {errors.agreeTerms && (
                  <p className="text-red-500 text-sm">{errors.agreeTerms.message}</p>
                )}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            
            {currentStep < 6 ? (
              <Button
                onClick={handleSubmit(nextStep)}
                disabled={!isValid}
              >
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit(onSubmit)}
                disabled={!isValid || isSubmitting}
                className="bg-gradient-to-r from-blue-600 to-purple-600"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Submit Pengajuan
                  </>
                )}
              </Button>
            )}
          </div>
        </motion.div>
      </div>
      
      <Footer />
    </div>
  )
}

export default WizardPage