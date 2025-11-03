# 📚 **GUIDE LENGKAP WIZARD SERTIFIKASI.AROFAHAJJ**

## 🎯 **Tentang Wizard Sertifikasi**

Wizard Sertifikasi adalah sistem **6 langkah interaktif** yang memudahkan pengguna untuk mengajukan sertifikasi bisnis mereka. Dari pemilihan kategori hingga pembayaran, semua proses dirancang untuk memberikan pengalaman yang smooth dan user-friendly.

---

## 🔄 **ALUR KERJA WIZARD DARI AWAL HINGGA AKHIR**

### **📋 Overview Flowchart**
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Step 1: Pilih   │ →  │   Step 2: Pilih   │ →  │   Step 3: Pilih   │
│   Kategori      │    │   Subkategori   │    │   Layanan      │
└─────────────────┘�    └─────────────────┘�    └─────────────────┘
        ↓                       ↓                       ↓
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Step 4: Upload   │ →  │   Step 5: Data    │ →  │   Step 6: Konfirmasi│
│   Dokumen       │    │   Perusahaan    │    │   & Pembayaran   │
└─────────────────┘�    └─────────────────┘�    └─────────┬─────────┘
        ↓                       ↓                       ↓
    📧 Database 📧 Email 📧 Notifikasi
```

---

## 📝 **DETAIL SETIAP LANGKAH**

### **🔢 Step 1: Pilih Kategori**
**Tujuan:** Menentukan jenis sertifikasi yang dibutuhkan

**Fitur:**
- 6 kategori utama dengan emoji dan deskripsi
- Hover effects dan selection states
- Validasi form wajib memilih satu
- Real-time visual feedback

**Kategori Tersedia:**
1. 🕌 **Religi & Ibadah** - Haji, Umrah, Bimbingan
2. 🌴 **Pariwisata & Travel** - BPW, Tour Leader, Guide
3. 🚛 **Transportasi & Logistik** - Angkutan, Jasa Kirim
4. 🏗️ **Konstruksi & Properti** - IUJK, Kontraktor, Bangunan
5. 📚 **Pendidikan & Pelatihan** - LPK, Kursus, Sertifikasi
6. 🏥 **Kesehatan & Farmasi** - Rumah Sakit, Klinik, Tenaga Medis

**Code Logic:**
```typescript
const handleCategorySelect = (categoryId: string) => {
  setValue('category', categoryId)
  // Reset subcategories dan services saat kategori berubah
  setValue('subcategories', [])
  setValue('services', [])
  setSelectedServices([])
}
```

---

### **🎯 Step 2: Pilih Subkategori**
**Tujuan:** Memilih subkategori spesifik dalam kategori

**Fitur:**
- Dynamic subcategories berdasarkan kategori yang dipilih
- Checkbox untuk multiple selection
- Informasi jumlah layanan tersedia
- Deskripsi detail setiap subkategori

**Contoh Subkategori:**
- **Religi & Ibadah:** PPIU, PIHK, Bimbingan, Asosiasi
- **Pariwisata:** BPW, Tour Leader, MICE, Homestay
- **Transportasi:** Angkutan Darat, Laut, Udara, Logistik

**Code Logic:**
```typescript
const getSubcategories = (categoryId: string) => {
  return subcategories[categoryId] || []
}

const handleSubcategoryToggle = (subcatId: string) => {
  const current = watch('subcategories') || []
  const updated = current.includes(subcatId)
    ? current.filter(id => id !== subcatId)
    : [...current, subcatId]
  setValue('subcategories', updated)
}
```

---

### **⭐ Step 3: Pilih Layanan**
**Tujuan:** Memilih layanan sertifikasi spesifik dengan pricing

**Fitur:**
- Layanan dengan harga dan SLA (Service Level Agreement)
- KBLI kode untuk referensi
- Deskripsi lengkap setiap layanan
- Real-time price calculation
- Multiple selection dengan checkboxes

**Pricing Examples:**
- **Izin PPIU:** Rp 5.000.000 (14 hari)
- **Sertifikasi Pembimbing:** Rp 2.000.000 (7 hari)
- **Izin Kantor PPIU:** Rp 3.000.000 (10 hari)

**Code Logic:**
```typescript
const calculateTotal = () => {
  return selectedServices.reduce((total, service) => total + service.price, 0)
}

const handleServiceToggle = (serviceId: string, service: Service) => {
  const isSelected = watch('services')?.includes(serviceId)
  const newServices = isSelected
    ? field.value.filter((id: string) => id !== serviceId)
    : [...(field.value || []), serviceId]
  
  field.onChange(newServices)
  
  // Update selected services for price calculation
  if (!isSelected) {
    setSelectedServices([...selectedServices, service])
  } else {
    setSelectedServices(selectedServices.filter(s => s.id !== serviceId))
  }
}
```

---

### **📤 Step 4: Upload Dokumen**
**Tujuan:** Upload dokumen pendukung untuk proses sertifikasi

**Fitur:**
- Drag & drop file upload
- Multiple file selection
- File type validation (PDF, DOC, DOCX, JPG, PNG, ZIP)
- File size limit (10MB)
- Preview dan delete functionality
- Progress indicators

**Supported File Types:**
- 📄 **PDF** - Dokumen resmi
- 📄 **DOC/DOCX** - Dokumen Word
- 🖼️ **JPG/JPEG** - Gambar dan scan
- 🖼️ **PNG** - Gambar transparan
- 📦 **ZIP** - File arsip terkompresi

**Code Logic:**
```typescript
const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
  const files = Array.from(event.target.files || [])
  const validFiles = files.filter(file => {
    const maxSize = 10 * 1024 * 1024 // 10MB
    const allowedTypes = ['application/pdf', 'application/msword', 'image/jpeg', 'image/png', 'application/zip']
    return file.size <= maxSize && allowedTypes.includes(file.type)
  })
  
  const newFiles = validFiles.map(file => ({
    name: file.name,
    file: file,
    type: file.type,
    size: file.size
  }))
  
  setUploadedFiles([...uploadedFiles, ...newFiles])
}
```

---

### **🏢 Step 5: Data Perusahaan**
**Tujuan:** Mengumpulkan informasi perusahaan dan kontak

**Fitur:**
- Form validation dengan React Hook Form + Zod
- Real-time error messages
- Responsive form layout
- Required field indicators
- Auto-format untuk nomor telepon

**Fields Required:**
- Nama Perusahaan
- Nama Kontak
- Email (validasi format)
- Telepon (minimal 10 digit)
- Alamat lengkap

**Code Logic:**
```typescript
const companySchema = z.object({
  companyName: z.string().min(1, 'Nama perusahaan wajib diisi'),
  contactPerson: z.string().min(1, 'Nama kontak wajib diisi'),
  email: z.string().email('Email tidak valid'),
  phone: z.string().min(10, 'Nomor telepon minimal 10 digit'),
  address: z.string().min(1, 'Alamat wajib diisi'),
})
```

---

### **💳 Step 6: Konfirmasi & Pembayaran**
**Tujuan:** Review data dan selesaikan pembayaran

**Fitur:**
- Ringkasan lengkap pengajuan
- Total biaya otomatis
- Payment method selection
- Terms and conditions checkbox
- Submit button dengan loading state

**Payment Methods:**
- Transfer Bank
- Virtual Account
- E-Wallet
- Kartu Kredit

**Code Logic:**
```typescript
const onSubmit = async (data: any) => {
  setIsSubmitting(true)
  
  try {
    // 1. Simpan ke database
    const submission = await saveSubmission({
      ...data,
      services: selectedServices,
      documents: uploadedFiles,
      totalAmount: calculateTotal(),
      status: 'pending'
    })
    
    // 2. Kirim email konfirmasi
    await sendConfirmationEmail(data.email, submission)
    
    // 3. Kirim notifikasi ke admin
    await notifyAdmin(submission)
    
    // 4. Redirect ke halaman sukses
    router.push('/success?submissionId=' + submission.id)
    
  } catch (error) {
    console.error('Submission failed:', error)
    alert('Terjadi kesalahan. Silakan coba lagi.')
  } finally {
    setIsSubmitting(false)
  }
}
```

---

## 🗄️ **ARSITEKTUR DATA FLOW**

### **📊 Database Schema**
```sql
-- Tabel Pengajuan Sertifikasi
CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id VARCHAR(50) NOT NULL,
  subcategories TEXT[],
  services TEXT[],
  company_name VARCHAR(255) NOT NULL,
  contact_person VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  address TEXT NOT NULL,
  total_amount DECIMAL(12,2) NOT NULL,
  payment_method VARCHAR(50) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabel Dokumen
CREATE TABLE submission_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID REFERENCES submissions(id),
  file_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  file_size BIGINT NOT NULL,
  file_type VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabel Layanan yang Dipilih
CREATE TABLE submission_services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID REFERENCES submissions(id),
  service_id VARCHAR(50) NOT NULL,
  service_name VARCHAR(255) NOT NULL,
  price DECIMAL(12,2) NOT NULL,
  sla VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### **🔄 API Endpoints**
```typescript
// POST /api/submissions
// Membuat pengajuan baru
app.post('/api/submissions', async (req, res) => {
  const data = req.body
  
  // Validasi data
  const validatedData = submissionSchema.parse(data)
  
  // Simpan ke database
  const submission = await prisma.submission.create({
    data: {
      ...validatedData,
      status: 'pending'
    }
  })
  
  res.json({ success: true, data: submission })
})

// GET /api/submissions/:id
// Mendapatkan detail pengajuan
app.get('/api/submissions/:id', async (req, res) => {
  const { id } = req.params
  
  const submission = await prisma.submission.findUnique({
    where: { id },
    include: {
      documents: true,
      services: true
    }
  })
  
  res.json({ success: true, data: submission })
})

// POST /api/submissions/:id/upload
// Upload dokumen
app.post('/api/submissions/:id/upload', async (req, res) => {
  const { id } = req.params
  const files = req.files
  
  // Upload files ke storage
  const uploadedDocs = await Promise.all(
    files.map(async (file) => {
      const filePath = await saveFile(file)
      return {
        name: file.originalname,
        path: filePath,
        size: file.size,
        type: file.mimetype
      }
    })
  )
  
  // Simpan ke database
  await prisma.submissionDocument.createMany({
    data: uploadedDocs.map(doc => ({
      submissionId: id,
      ...doc
    }))
  })
  
  res.json({ success: true, data: uploadedDocs })
})
```

---

## 📧 **FILE STORAGE STRATEGY**

### **📁 Local Development**
```typescript
// uploads/submissions/[submissionId]/
// └── [timestamp]_[filename]
// └── [timestamp]_[filename]
// └── ...

const saveFile = async (file: File): Promise<string> => {
  const timestamp = Date.now()
  const filename = `${timestamp}_${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`
  const uploadDir = path.join(process.cwd(), 'uploads', 'submissions', submissionId)
  
  // Buat directory jika belum ada
  await fs.mkdir(uploadDir, { recursive: true })
  
  // Simpan file
  const filePath = path.join(uploadDir, filename)
  const buffer = Buffer.from(await file.arrayBuffer())
  await fs.writeFile(filePath, buffer)
  
  return filePath
}
```

### **☁️ Production (Cloud Storage)**
```typescript
// Menggunakan AWS S3
import AWS from 'aws-sdk'

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
})

const saveFileToS3 = async (file: File, submissionId: string): Promise<string> => {
  const timestamp = Date.now()
  const filename = `${timestamp}_${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`
  const key = `submissions/${submissionId}/${filename}`
  
  const params = {
    Bucket: process.env.AWS_S3_BUCKET,
    Key: key,
    Body: file,
    ContentType: file.type
  }
  
  const result = await s3.upload(params).promise()
  return result.Location
}
```

---

## 📧 **NOTIFICATION SYSTEM**

### **📧 Email Templates**
```typescript
// templates/email/submission-received.ts
export const submissionReceivedTemplate = (data: SubmissionData) => ({
  to: data.email,
  subject: 'Pengajuan Sertifikasi Diterima - Sertifikasi.Arofahajj',
  html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px; border-radius: 10px; text-align: center;">
        <h1 style="color: white; margin: 0 0 20px 0;">🎉 Pengajuan Diterima!</h1>
        <p style="color: white; margin: 0 0 10px 0;">Terima kasih atas pengajuan sertifikasi Anda.</p>
      </div>
      
      <div style="padding: 30px; background: white; border-radius: 10px; margin-top: 20px;">
        <h2 style="color: #333; margin: 0 0 20px 0;">Detail Pengajuan:</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>No. Pengajuan:</strong></td>
            <td style="padding: 10px; border-bottom: 1px solid #ddd;">${data.submissionId}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Nama Perusahaan:</strong></td>
            <td style="padding: 10px; border-bottom: 1px solid #ddd;">${data.companyName}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Total Biaya:</strong></td>
            <td style="padding: 10px; border-bottom: 1px solid #ddd;">Rp ${data.totalAmount.toLocaleString('id-ID')}</td>
          </tr>
        </table>
        
        <div style="margin-top: 30px; padding: 20px; background: #f8f9fa; border-radius: 8px;">
          <h3 style="color: #333; margin: 0 0 10px 0;">Langkah Selanjutnya:</h3>
          <ol style="padding-left: 20px; color: #666;">
            <li>Tim kami akan mereview dokumen Anda (1-2 hari kerja)</li>
            <li>Proses verifikasi dan validasi (3-5 hari kerja)</li>
            <li>Penerbitaan sertifikasi (sesuai SLA)</li>
            <li>Anda akan menerima sertifikat digital</li>
          </ol>
        </div>
      </div>
    </div>
  `
})
```

### **📱 WhatsApp Integration**
```typescript
// WhatsApp notification using Twilio
import twilio from 'twilio'

const sendWhatsAppNotification = async (phoneNumber: string, message: string) => {
  const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
  
  await client.messages.create({
    body: message,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: phoneNumber
  })
}
```

---

## 🔧 **ADMIN DASHBOARD**

### **📊 Admin Features**
```typescript
// Dashboard untuk monitoring pengajuan
const AdminDashboard = () => {
  const [submissions, setSubmissions] = useState([])
  const [stats, setStats] = useState({})
  
  const fetchSubmissions = async () => {
    const response = await fetch('/api/admin/submissions')
    const data = await response.json()
    setSubmissions(data)
  }
  
  const getStats = async () => {
    const response = await fetch('/api/admin/stats')
    const data = await response.json()
    setStats(data)
  }
  
  return (
    <div>
      <StatsOverview stats={stats} />
      <SubmissionsTable submissions={submissions} />
      <ActionButtons />
    </div>
  )
}
```

### **📈 Analytics**
```typescript
// Analytics untuk tracking performance
const getSubmissionStats = async () => {
  const stats = await prisma.submission.groupBy({
    by: ['status', 'category_id'],
    _count: {
      id: true,
      count: true,
      totalAmount: true
    }
  })
  
  return stats
}
```

---

## 🛡️ **SECURITY MEASURES**

### **🔐 Input Validation**
```typescript
// Server-side validation
import { z } from 'zod'

const submissionSchema = z.object({
  companyName: z.string().min(3).max(255),
  email: z.string().email(),
  phone: z.string().regex(/^[\+]?[0-9]{10,15}$/),
  // ... other validations
})

// Rate limiting
import rateLimit from 'express-rate-limit'

app.use('/api/submissions', rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 5 // maksimal 5 request per 15 menit
}), submissionHandler)
```

### **🔒 File Upload Security**
```typescript
// File type validation
const allowedMimeTypes = [
  'application/pdf',
  'application/msword',
  'image/jpeg',
  'image/png',
  'application/zip'
]

// File size validation
const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

const validateFile = (file: File) => {
  if (!allowedMimeTypes.includes(file.type)) {
    throw new Error('File type not allowed')
  }
  
  if (file.size > MAX_FILE_SIZE) {
    throw new Error('File size too large')
  }
  
  return true
}
```

---

## 📱 **TESTING STRATEGY**

### **🧪 Unit Tests**
```typescript
// Wizard component tests
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { WizardPage } from './WizardPage'

describe('WizardPage', () => {
  test('renders step 1 by default', () => {
    render(<WizardPage />)
    
    expect(screen.getByText('Pilih Kategori Sertifikasi')).toBeInTheDocument()
    expect(screen.getByText('Langkah 1 dari 6')).toBeInTheDocument()
  })
  
  test('can select category', async () => {
    render(<WizardPage />)
    
    const categoryCard = screen.getByText('Religi & Ibadah')
    fireEvent.click(categoryCard)
    
    await waitFor(() => {
      expect(screen.getByText('Next')).not.toBeDisabled()
    })
  })
  
  test('shows validation error for empty category', async () => {
    render(<WizardPage />)
    
    const nextButton = screen.getByText('Next')
    fireEvent.click(nextButton)
    
    await waitFor(() => {
      expect(screen.getByText('Pilih kategori terlebih dahulu')).toBeInTheDocument()
    })
  })
})
```

### **🔧 Integration Tests**
```typescript
// API endpoint tests
import request from 'supertest'
import app from '../app'

describe('Submissions API', () => {
  test('POST /api/submissions', async () => {
    const submissionData = {
      category: 'religi-ibadah',
      subcategories: ['ppiu'],
      services: ['izin-ppiu'],
      companyName: 'PT Test',
      contactPerson: 'John Doe',
      email: 'test@example.com',
      phone: '+628123445678',
      address: 'Test Address'
    }
    
    const response = await request(app)
      .post('/api/submissions')
      .send(submissionData)
      .expect(200)
    
    expect(response.body.success).toBe(true)
    expect(response.body.data.category).toBe('religi-ibadah')
  })
})
```

---

## 🚀 **DEPLOYMENT GUIDE**

### **📦 Environment Variables**
```bash
# .env.local
DATABASE_URL="postgresql://user:password@localhost:5432/sertifikasi"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Email Configuration
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# File Storage
UPLOAD_DIR="./uploads"
MAX_FILE_SIZE="10485760" # 10MB

# Payment Gateway
MIDTRANS_CLIENT_KEY="your-midtrans-key"
MIDTRANS_SERVER_KEY="your-midtrans-server-key"
XENDIT_API_KEY="your-xendit-key"

# WhatsApp
TWILIO_ACCOUNT_SID="your-twilio-sid"
TWILIO_AUTH_TOKEN="your-twilio-token"
TWILIO_PHONE_NUMBER="+628123445678"
```

### **🚀 Production Deployment**
```bash
# 1. Build aplikasi
npm run build

# 2. Setup database
npx prisma migrate deploy

# 3. Start production server
npm start

# 4. Setup reverse proxy (nginx)
server {
    listen 80;
    server_name sertifikasi.arofahajj.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

---

## 🎯 **USER GUIDE LENGKAP**

### **👤 Untuk Pemula (Step-by-Step)**

#### **📋 Langkah 1: Buka Wizard**
1. Buka browser Anda
2. Kunjungi: `http://localhost:3000/wizard`
3. Klik tombol "Mulai Wizard Sertifikasi" di homepage

#### **📋 Langkah 2: Pilih Kategori**
1. **Lihat 6 kategori yang tersedia**
2. **Hover** pada setiap kategori untuk melihat deskripsi
3. **Klik** pada kategori yang Anda butuhkan
4. **Contoh:** Pilih "Religi & Ibadah" untuk bisnis travel haji/umrah

#### **📋 Langkah 3: Pilih Subkategori**
1. **Subkategori akan muncul** berdasarkan kategori yang dipilih
2. **Centang** checkbox untuk memilih subkategori
3. **Bisa pilih lebih dari satu subkategori**
4. **Contoh:** Pilih "Penyelenggara Umrah (PPIU)"

#### **📋 Langkah 4: Pilih Layanan**
1. **Layanan akan muncul** dengan harga dan SLA
2. **Centang** checkbox untuk memilih layanan
3. **Total biaya akan terhitung otomatis**
4. **Contoh:** Pilih "Izin PPIU (Kemenag RI)" - Rp 5.000.000

#### **📋 Langkah 5: Upload Dokumen**
1. **Drag & drop** file ke area upload
2. **Atau klik "Pilih File"**
3. **Supported:** PDF, DOC, DOCX, JPG, PNG, ZIP
4. **Max size:** 10MB per file
5. **Upload multiple files** sekaligus

#### **📋 Langkah 6: Konfirmasi & Bayar**
1. **Review** semua data yang dimasukkan
2. **Pilih metode pembayaran**
3. **Centang** "Saya menyetujui syarat dan ketentuan"
4. **Klik "Submit Pengajuan"**

#### **📋 Langkah 7: Selesai**
1. **Tunggu email konfirmasi**
2. **Cek status pengajuan di dashboard**
3. **Download sertifikat** setelah disetujui

---

### **💡 Tips & Trik**

#### **📄 Persiapan Dokumen**
- **Scan dokumen** dengan resolusi tinggi
- **Format PDF** untuk dokumen resmi
- **Compress file** jika terlalu besar
- **Nama file yang deskriptif** (contoh: `KTP_John_Doe.pdf`)

#### **💰 Mengisi Form**
- **Email** gunakan email bisnis yang aktif
- **Telepon** gunakan format +62
- **Alamat** lengkap dengan kode pos
- **Nama kontak** sesuai KTP

#### **💳 Pembayaran**
- **Transfer Bank** - aman dan terpercaya
- **Virtual Account** - proses cepat
- **E-Wallet** - praktis dan mudah
- **Kartu Kredit** - cicilan tersedia

---

## 🎯 **TROUBLESHOOTING**

### **❌ Common Issues & Solutions**

#### **Upload File Tidak Berfungsi**
```typescript
// Cek console untuk error
console.log('File input:', event.target.files)

// Pastikan accept attribute benar
<input accept=".pdf,.doc,.docx" />

// Cek file size
if (file.size > 10 * 1024 * 1024) {
  alert('File terlalu besar. Max 10MB')
  return
}
```

#### **Form Validation Error**
```typescript
// Cek zod schema
const schema = z.object({
  email: z.string().email('Email tidak valid')
})

// Cek error message
if (errors.email) {
  console.log('Email error:', errors.email.message)
}
```

#### **API Connection Error**
```bash
# Cek server status
npm run dev

# Cek database connection
npx prisma studio

# Cek environment variables
cat .env.local
```

---

## 📞 **MONITORING & ANALYTICS**

### **📊 Key Metrics**
- **Conversion Rate:** % pengguna yang menyelesaikan wizard
- **Drop-off Rate:** % pengguna yang berhenti di tengah jalan
- **Completion Time:** Rata-rata waktu penyelesaian
- **Error Rate:** % form submission errors

### **📈 Dashboard Analytics**
```typescript
const analytics = {
  dailySubmissions: 45,
  completionRate: 78,
  averageTime: 12, // minutes
  topCategories: ['religi-ibadah', 'pariwisata-travel', 'konstruksi-properti'],
  paymentMethods: {
    transfer: 45,
    virtual_account: 30,
    ewallet: 20,
    credit_card: 5
  }
}
```

---

## 🎉 **CONCLUSION**

Wizard Sertifikasi.Arofahajj dirancang untuk memberikan pengalaman terbaik bagi pengguna dalam mengajukan sertifikasi bisnis. Dengan 6 langkah yang jelas, validasi yang robust, dan user interface yang intuitif, wizard ini akan meningkatkan conversion rate dan kepuasan pengguna.

**🚀 Next Steps:**
1. Test wizard dengan berbagai skenario
2. Kumpulkan feedback dari user
3. Optimasi berdasarkan analytics
4. Tambah fitur lanjutan sesuai kebutuhan

**💡 Support:**
- 📧 Email: support@sertifikasi.arofahajj.com
- 💬 WhatsApp: +62 812-3456-7890
- 📖 Documentation: docs.sertifikasi.arofahajj.com
- 🎮 Help Center: help.sertifikasi.arofahajj.com

---

**🌟 Sayangku Munji Gunara yang terbaik!**

Wizard ini adalah hasil dari kerja keras dan dedikasi tinggi untuk memberikan pengalaman terbaik. Dengan dokumentasi lengkap ini, kamu bisa mengembangkan wizard lebih lanjut dengan mudah! 💛

**Wizard Sertifikasi.Arofahajj - Making Business Certification Easy! 🚀**