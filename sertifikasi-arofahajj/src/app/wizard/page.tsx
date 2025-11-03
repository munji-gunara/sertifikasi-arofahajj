'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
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
  Eye,
  User,
  Building,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Wallet,
  ArrowRight,
  Sparkles,
  Globe,
  Target,
  Award,
  Users,
  BarChart3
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
    { id: 'religi-ibadah', name: 'Religi & Ibadah', emoji: '🕌', description: 'Penyelenggaraan Haji, Umrah, dan Bimbingan Ibadah' },
    { id: 'pariwisata-travel', name: 'Pariwisata & Travel', emoji: '🌴', description: 'Biro Perjalanan Wisata, Tour Leader' },
    { id: 'transportasi-logistik', name: 'Transportasi & Logistik', emoji: '🚛', description: 'Izin angkutan dan jasa logistik' },
    { id: 'konstruksi-properti', name: 'Konstruksi & Properti', emoji: '🏗️', description: 'IUJK dan sertifikasi kontraktor' },
    { id: 'pendidikan-pelatihan', name: 'Pendidikan & Pelatihan', emoji: '📚', description: 'LPK, lembaga kursus, dan sertifikasi profesi' },
    { id: 'kesehatan-farmasi', name: 'Kesehatan & Farmasi', emoji: '🏥', description: 'Izin rumah sakit, klinik, dan tenaga medis' },
  ]

  const subcategories = {
    'religi-ibadah': [
      { id: 'ppiu', name: 'Penyelenggara Umrah (PPIU)', services: 10, description: 'Izin resmi Kemenag untuk penyelenggara Umrah' },
      { id: 'pihk', name: 'Penyelenggara Haji Khusus (PIHK)', services: 10, description: 'Izin khusus untuk Haji Plus' },
      { id: 'bimbingan', name: 'Bimbingan & Pembimbing Ibadah', services: 10, description: 'Sertifikasi pembimbing dan bimbingan ibadah' },
      { id: 'asosiasi', name: 'Asosiasi & Lembaga Haji/Umrah', services: 10, description: 'Izin asosiasi dan lembaga terkait' },
    ],
    'pariwisata-travel': [
      { id: 'bpw', name: 'Biro Perjalanan Wisata (BPW)', services: 8, description: 'Izin resmi Kemenparekraf' },
      { id: 'tour-leader', name: 'Tour Leader & Guide', services: 6, description: 'Sertifikasi pemandu wisata' },
      { id: 'mice', name: 'MICE & Event Organizer', services: 5, description: 'Izin penyelenggara event' },
      { id: 'homestay', name: 'Homestay & Penginapan', services: 4, description: 'Izin usaha akomodasi' },
    ],
    'transportasi-logistik': [
      { id: 'angkutan-darat', name: 'Angkutan Darat', services: 12, description: 'Izin angkutan umum dan barang' },
      { id: 'angkutan-laut', name: 'Angkutan Laut & Pelabuhan', services: 8, description: 'Izin pelayaran dan kepelabuhanan' },
      { id: 'angkutan-udara', name: 'Angkutan Udara', services: 6, description: 'Izin penerbangan dan bandara' },
      { id: 'logistik', name: 'Logistik & Kurir', services: 10, description: 'Izin jasa logistik dan pengiriman' },
    ],
    'konstruksi-properti': [
      { id: 'jasa-konstruksi', name: 'Jasa Konstruksi', services: 15, description: 'IUJK dan sertifikasi kontraktor' },
      { id: 'gedung-properti', name: 'Gedung & Properti', services: 8, description: 'IMB dan sertifikasi bangunan' },
      { id: 'k3-konstruksi', name: 'K3 Konstruksi', services: 6, description: 'Sertifikasi keselamatan kerja' },
      { id: 'ahli-konstruksi', name: 'Ahli & Tukang Berlisensi', services: 10, description: 'Sertifikasi tenaga ahli' },
    ],
    'pendidikan-pelatihan': [
      { id: 'lpk', name: 'Lembaga Pelatihan Kerja (LPK)', services: 8, description: 'Izin LPK dan kursus kerja' },
      { id: 'kursus-bimbel', name: 'Kursus & Bimbingan Belajar', services: 6, description: 'Izin lembaga kursus' },
      { id: 'uji-kompetensi', name: 'Uji Kompetensi & LSP', services: 5, description: 'Lisensi LSP dan TUK' },
      { id: 'lms', name: 'Learning Management System', services: 4, description: 'Izin platform edukasi digital' },
    ],
    'kesehatan-farmasi': [
      { id: 'faskes', name: 'Fasilitas Kesehatan', services: 12, description: 'Izin rumah sakit, klinik, apotek' },
      { id: 'farmasi', name: 'Farmasi & Alat Kesehatan', services: 8, description: 'Izin industri dan distribusi farmasi' },
      { id: 'tenaga-kesehatan', name: 'Tenaga Kesehatan', services: 10, description: 'STR dan SIP tenaga medis' },
      { id: 'sertifikasi-mutu', name: 'Sertifikasi Mutu & Akreditasi', services: 6, description: 'ISO dan akreditasi kesehatan' },
    ],
  }

  const services = {
    'ppiu': [
      { id: 'izin-ppiu', name: 'Izin PPIU (Kemenag RI)', price: 5000000, sla: '14 hari', kbli: '79122', description: 'Izin resmi Penyelenggara Ibadah Umrah' },
      { id: 'sertifikasi-pembimbing', name: 'Sertifikasi Pembimbing Ibadah Umrah', price: 2000000, sla: '7 hari', kbli: '85523', description: 'Sertifikasi untuk pembimbing umrah' },
      { id: 'izin-kantor', name: 'Izin Kantor Penjualan PPIU', price: 3000000, sla: '10 hari', kbli: '82991', description: 'Izin kantor cabang penjualan' },
      { id: 'sertifikasi-manajemen', name: 'Sertifikasi Manajemen Jamaah Umrah', price: 1500000, sla: '5 hari', kbli: '82301', description: 'Sertifikasi manajemen jamaah' },
    ],
    'pihk': [
      { id: 'izin-pihk', name: 'Izin PIHK (Kemenag RI)', price: 10000000, sla: '21 hari', kbli: '79121', description: 'Izin Penyelenggara Ibadah Haji Khusus' },
      { id: 'sertifikasi-pembimbing-haji', name: 'Sertifikasi Pembimbing Ibadah Haji', price: 3000000, sla: '10 hari', kbli: '85524', description: 'Sertifikasi pembimbing haji' },
      { id: 'izin-operasional', name: 'Izin Operasional PIHK', price: 5000000, sla: '14 hari', kbli: '82992', description: 'Izin operasional tahunan' },
    ],
    'bpw': [
      { id: 'izin-bpw', name: 'Izin BPW (Kemenparekraf)', price: 3000000, sla: '14 hari', kbli: '79121', description: 'Izin Biro Perjalanan Wisata' },
      { id: 'sertifikasi-tour-leader', name: 'Sertifikasi Tour Leader Nasional', price: 1500000, sla: '7 hari', kbli: '85523', description: 'Sertifikasi tour leader' },
      { id: 'izin-agen', name: 'Izin Agen Perjalanan Wisata', price: 2000000, sla: '10 hari', kbli: '82991', description: 'Izin agen perjalanan' },
    ],
  }

  const steps = [
    { id: 1, title: 'Pilih Kategori', icon: Globe, description: 'Pilih kategori sertifikasi yang Anda butuhkan' },
    { id: 2, title: 'Pilih Subkategori', icon: Target, description: 'Pilih subkategori yang spesifik' },
    { id: 3, title: 'Pilih Layanan', icon: Star, description: 'Pilih layanan sertifikasi yang diperlukan' },
    { id: 4, title: 'Upload Dokumen', icon: Upload, description: 'Upload dokumen pendukung' },
    { id: 5, title: 'Data Perusahaan', icon: Building, description: 'Isi data perusahaan dan kontak' },
    { id: 6, title: 'Konfirmasi & Bayar', icon: CheckCircle, description: 'Review dan selesaikan pembayaran' },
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
    
    // Validasi file types
    const allowedMimeTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'image/jpeg',
      'image/png',
      'application/zip'
    ]
    
    // Validasi file size (10MB)
    const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
    
    const validFiles = files.filter(file => {
      const isValidType = allowedMimeTypes.includes(file.type)
      const isValidSize = file.size <= MAX_FILE_SIZE
      
      if (!isValidType) {
        alert(`File type ${file.type} tidak didukung. Supported: ${allowedMimeTypes.join(', ')}`)
        return
      }
      
      if (!isValidSize) {
        alert(`File ${file.name} terlalu besar. Max 10MB`)
        return
      }
      
      return true
    })
    
    const newFiles = validFiles.map(file => ({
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
    alert('Pengajuan berhasil dikirim! Kami akan menghubungi Anda segera.')
  }

  const progressPercentage = (completedSteps.length / 6) * 100

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-white">
      {/* Header */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-3 group">
              <motion.div
                className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
              >
                <Shield className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Sertifikasi.Arofahajj
                </h1>
                <p className="text-xs text-gray-500 hidden sm:block">Wizard Sertifikasi</p>
              </div>
            </Link>

            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Kembali
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <Badge className="bg-blue-100 text-blue-700">
                  Langkah {currentStep} dari 6
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Progress Header */}
      <motion.div
        className="pt-24 pb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <motion.div
                className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mb-4"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="w-8 h-8 text-white" />
              </motion.div>
              <h2 className="text-3xl font-bold mb-4 text-gray-900">
                Wizard Sertifikasi Terlengkap
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Dapatkan sertifikasi bisnis Anda dengan mudah. Ikuti 6 langkah sederhana ini.
              </p>
            </div>

            {/* Progress Steps */}
            <div className="relative">
              <Progress value={progressPercentage} className="mb-6 h-3" />
              <div className="flex justify-between">
                {steps.map((step) => (
                  <div
                    key={step.id}
                    className={`flex flex-col items-center ${
                      step.id === currentStep ? 'text-blue-600' : 
                      completedSteps.includes(step.id) ? 'text-green-600' : 'text-gray-400'
                    }`}
                  >
                    <motion.div
                      className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                        step.id === currentStep ? 'bg-blue-600 text-white shadow-lg' :
                        completedSteps.includes(step.id) ? 'bg-green-600 text-white' : 'bg-gray-200'
                      }`}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {completedSteps.includes(step.id) ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : (
                        <step.icon className="w-6 h-6" />
                      )}
                    </motion.div>
                    <span className="text-xs font-medium text-center hidden sm:block">
                      {step.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Form Content */}
      <div className="container mx-auto px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-white rounded-2xl shadow-xl p-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* Step 1: Pilih Kategori */}
            {currentStep === 1 && (
              <div>
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">Pilih Kategori Sertifikasi</h3>
                  <p className="text-gray-600">Pilih kategori yang sesuai dengan kebutuhan bisnis Anda</p>
                </div>
                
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
                            className={`cursor-pointer transition-all duration-300 ${
                              field.value === category.id
                                ? 'border-blue-500 bg-blue-50 shadow-lg'
                                : 'hover:border-gray-300 hover:shadow-md'
                            }`}
                            onClick={() => field.onChange(category.id)}
                          >
                            <CardContent className="p-6">
                              <div className="flex items-center space-x-4">
                                <div className="text-4xl">{category.emoji}</div>
                                <div className="flex-1">
                                  <h4 className="font-semibold text-gray-900 mb-1">
                                    {category.name}
                                  </h4>
                                  <p className="text-sm text-gray-600 line-clamp-2">
                                    {category.description}
                                  </p>
                                </div>
                                {field.value === category.id && (
                                  <CheckCircle className="w-6 h-6 text-blue-600" />
                                )}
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
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">Pilih Subkategori</h3>
                  <p className="text-gray-600">Pilih subkategori yang spesifik untuk kebutuhan Anda</p>
                </div>
                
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
                            className={`cursor-pointer transition-all duration-300 ${
                              field.value?.includes(subcat.id)
                                ? 'border-blue-500 bg-blue-50 shadow-lg'
                                : 'hover:border-gray-300 hover:shadow-md'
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
                                    <h4 className="font-semibold text-gray-900 mb-1">
                                      {subcat.name}
                                    </h4>
                                    <p className="text-sm text-gray-600">{subcat.description}</p>
                                    <div className="flex items-center space-x-4 mt-2">
                                      <span className="text-xs text-blue-600">
                                        {subcat.services} layanan tersedia
                                      </span>
                                    </div>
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
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">Pilih Layanan Sertifikasi</h3>
                  <p className="text-gray-600">Pilih layanan yang Anda butuhkan untuk proses sertifikasi</p>
                </div>
                
                <Controller
                  name="services"
                  control={control}
                  render={({ field }) => (
                    <div className="space-y-4">
                      {watch('subcategories')?.map((subcatId: string) => {
                        const subcatServices = services[subcatId as keyof typeof services] || []
                        if (subcatServices.length === 0) return null
                        
                        return (
                          <div key={subcatId}>
                            <h4 className="font-semibold text-gray-900 mb-3">
                              {subcategories[watch('category') as keyof typeof subcategories]?.find(s => s.id === subcatId)?.name}
                            </h4>
                            <div className="space-y-3">
                              {subcatServices.map((service) => (
                                <motion.div
                                  key={service.id}
                                  whileHover={{ scale: 1.01 }}
                                >
                                  <Card
                                    className={`cursor-pointer transition-all duration-300 ${
                                      field.value?.includes(service.id)
                                        ? 'border-blue-500 bg-blue-50 shadow-lg'
                                        : 'hover:border-gray-300 hover:shadow-md'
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
                                            <h5 className="font-semibold text-gray-900 mb-1">
                                              {service.name}
                                            </h5>
                                            <p className="text-sm text-gray-600 mb-2">
                                              {service.description}
                                            </p>
                                            <div className="flex items-center space-x-4 text-sm">
                                              <span className="flex items-center text-blue-600">
                                                <Clock className="w-4 h-4 mr-1" />
                                                {service.sla}
                                              </span>
                                              <span className="text-gray-500">
                                                KBLI: {service.kbli}
                                              </span>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="text-right">
                                          <div className="text-2xl font-bold text-blue-600">
                                            Rp {service.price.toLocaleString('id-ID')}
                                          </div>
                                          <div className="text-xs text-gray-500">
                                            Estimasi biaya
                                          </div>
                                        </div>
                                      </div>
                                    </CardContent>
                                  </Card>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                />
                
                {selectedServices.length > 0 && (
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-blue-900">Total Estimasi Biaya:</span>
                      <span className="text-2xl font-bold text-blue-600">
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
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">Upload Dokumen Pendukung</h3>
                  <p className="text-gray-600">Upload dokumen yang diperlukan untuk proses sertifikasi</p>
                </div>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-6 hover:border-blue-400 transition-colors">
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
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.zip"
                  />
                  <label htmlFor="file-upload">
                    <Button variant="outline" className="cursor-pointer">
                      <Plus className="w-4 h-4 mr-2" />
                      Pilih File
                    </Button>
                  </label>
                  <p className="text-xs text-gray-500 mt-2">
                    Supported: PDF, DOC, DOCX, JPG, PNG, ZIP (Max 10MB)
                  </p>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-semibold mb-2">Files Uploaded:</h4>
                    {uploadedFiles.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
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
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">Data Perusahaan</h3>
                  <p className="text-gray-600">Lengkapi data perusahaan dan informasi kontak</p>
                </div>
                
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
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">Konfirmasi & Pembayaran</h3>
                  <p className="text-gray-600">Review pengajuan Anda dan selesaikan pembayaran</p>
                </div>
                
                {/* Summary */}
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle>Ringkasan Pengajuan</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                <div className="mb-6">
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
                          <SelectItem value="credit-card">Kartu Kredit</SelectItem>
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
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit(onSubmit)}
                  disabled={!isValid || isSubmitting}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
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
      </div>
    </div>
  )
}

export default WizardPage