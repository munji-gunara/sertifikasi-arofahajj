# 📚 Dokumentasi Lengkap Wizard Sertifikasi.Arofahajj

## 🎯 **Visi & Tujuan Wizard**

Wizard Sertifikasi.Arofahajj adalah sistem pengajuan sertifikasi online yang memudahkan pengguna untuk:
- Mengajukan berbagai jenis sertifikasi bisnis
- Melacak status pengajuan secara real-time
- Mendapatkan sertifikat digital yang terverifikasi
- Mengelola dokumen dan pembayaran terintegrasi

---

## 🔄 **Alur Wizard Lengkap (Step by Step)**

### **📋 Overview Flow**
```
User Access → Step 1 → Step 2 → Step 3 → Step 4 → Step 5 → Step 6 → Success → Email → Dashboard
```

---

## 📖 **Detail Setiap Step**

### **Step 1: Pilih Kategori**
**🎯 Tujuan:** User memilih kategori sertifikasi yang sesuai dengan kebutuhan bisnis.

**📋 Kategori Tersedia:**
1. **Religi & Ibadah** 🕌
   - PPIU (Penyelenggara Umrah)
   - PIHK (Penyelenggara Haji Khusus)
   - Bimbingan Ibadah
   - Asosiasi Haji/Umrah

2. **Pariwisata & Travel** 🌴
   - BPW (Biro Perjalanan Wisata)
   - Tour Leader & Guide
   - MICE & Event Organizer
   - Homestay & Penginapan

3. **Transportasi & Logistik** 🚛
   - Angkutan Darat
   - Angkutan Laut & Pelabuhan
   - Angkutan Udara
   - Logistik & Kurir

4. **Konstruksi & Properti** 🏗️
   - Jasa Konstruksi
   - Gedung & Properti
   - K3 Konstruksi
   - Ahli & Tukang Berlisensi

5. **Pendidikan & Pelatihan** 📚
   - LPK (Lembaga Pelatihan Kerja)
   - Kursus & Bimbel
   - Uji Kompetensi & LSP
   - Learning Management System

6. **Kesehatan & Farmasi** 🏥
   - Fasilitas Kesehatan
   - Farmasi & Alat Kesehatan
   - Tenaga Kesehatan
   - Sertifikasi Mutu & Akreditasi

**🔧 Technical Implementation:**
```typescript
// State management
const [selectedCategory, setSelectedCategory] = useState<string>('')
const [categories] = [
  { id: 'religi-ibadah', name: 'Religi & Ibadah', emoji: '🕌' },
  // ... other categories
]

// Form validation
const { control } = useForm({
  resolver: zodResolver(step1Schema),
  mode: 'onChange'
})

// Selection handler
const handleCategorySelect = (categoryId: string) => {
  setSelectedCategory(categoryId)
  setValue('category', categoryId)
  // Load subcategories for selected category
  loadSubcategories(categoryId)
}
```

---

### **Step 2: Pilih Subkategori**
**🎯 Tujuan:** User memilih subkategori spesifik dari kategori yang dipilih.

**📋 Contoh Subkategori:**
- **Religi & Ibadah:**
  - PPIU (Penyelenggara Umrah)
  - PIHK (Penyelenggara Haji Khusus)
  - Bimbingan & Pembimbing Ibadah
  - Asosiasi & Lembaga Haji/Umrah

**🔧 Technical Implementation:**
```typescript
// Dynamic subcategories based on selected category
const subcategories = {
  'religi-ibadah': [
    { id: 'ppiu', name: 'PPIU', services: 10 },
    { id: 'pihk', name: 'PIHK', services: 10 },
    // ...
  ],
  // ... other categories
}

// Multi-select handling
const handleSubcategorySelect = (subcategoryId: string) => {
  const current = watch('subcategories') || []
  const updated = current.includes(subcategoryId)
    ? current.filter(id => id !== subcategoryId)
    : [...current, subcategoryId]
  setValue('subcategories', updated)
}
```

---

### **Step 3: Pilih Layanan**
**🎯 Tujuan:** User memilih layanan sertifikasi spesifik dengan pricing dan SLA.

**📋 Contoh Layanan:**
- **Izin PPIU (Kemenag RI)** - Rp 5,000,000 - 14 hari
- **Sertifikasi Pembimbing Umrah** - Rp 2,000,000 - 7 hari
- **Izin Kantor Penjualan PPIU** - Rp 3,000,000 - 10 hari

**💰 Pricing Logic:**
```typescript
const calculateTotal = () => {
  return selectedServices.reduce((total, service) => total + service.price, 0)
}

// Service selection with price calculation
const handleServiceSelect = (serviceId: string) => {
  const service = services.find(s => s.id === serviceId)
  if (service) {
    setSelectedServices(prev => 
      prev.find(s => s.id === serviceId)
        ? prev.filter(s => s.id !== serviceId)
        : [...prev, service]
    )
  }
}
```

---

### **Step 4: Upload Dokumen**
**🎯 Tujuan:** User upload dokumen pendukung yang diperlukan.

**📋 Dokumen yang Diperlukan:**
- KTP/Paspor Direktur
- NPWP Perusahaan
- SIUP/TDP
- Akta Pendirian Perusahaan
- Dokumen Pendukung Lainnya

**🔧 File Upload Implementation:**
```typescript
const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
  const files = Array.from(event.target.files || [])
  const newFiles = files.map(file => ({
    name: file.name,
    file: file,
    type: file.type,
    size: file.size,
    uploadDate: new Date().toISOString()
  }))
  
  // Validate file size (max 10MB)
  const validFiles = newFiles.filter(file => file.size <= 10 * 1024 * 1024)
  
  setUploadedFiles(prev => [...prev, ...validFiles])
}

// File validation
const validateFile = (file: File) => {
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png']
  const maxSize = 10 * 1024 * 1024 // 10MB
  
  return allowedTypes.includes(file.type) && file.size <= maxSize
}
```

---

### **Step 5: Data Perusahaan**
**🎯 Tujuan:** User mengisi data perusahaan dan informasi kontak.

**📋 Data yang Diperlukan:**
- Nama Perusahaan *
- Nama Kontak *
- Email *
- Telepon *
- Alamat Lengkap *

**🔧 Form Validation:**
```typescript
const companySchema = z.object({
  companyName: z.string().min(1, 'Nama perusahaan wajib diisi'),
  contactPerson: z.string().min(1, 'Nama kontak wajib diisi'),
  email: z.string().email('Email tidak valid'),
  phone: z.string().min(10, 'Nomor telepon minimal 10 digit'),
  address: z.string().min(1, 'Alamat wajib diisi')
})
```

---

### **Step 6: Konfirmasi & Pembayaran**
**🎯 Tujuan:** User review pengajuan dan menyelesaikan pembayaran.

**📋 Konfirmasi Include:**
- Ringkasan pengajuan
- Total biaya
- Metode pembayaran
- Syarat dan ketentuan

**💳 Payment Methods:**
- Transfer Bank
- Virtual Account
- E-Wallet (OVO, GoPay, Dana)
- Kartu Kredit

**🔧 Payment Integration:**
```typescript
const paymentMethods = [
  { id: 'transfer', name: 'Transfer Bank', icon: Building },
  { id: 'virtual-account', name: 'Virtual Account', icon: CreditCard },
  { id: 'ewallet', name: 'E-Wallet', icon: Wallet },
  { id: 'credit-card', name: 'Kartu Kredit', icon: CreditCard }
]

const handlePayment = async (method: string, data: any) => {
  switch (method) {
    case 'transfer':
      return await processBankTransfer(data)
    case 'virtual-account':
      return await createVirtualAccount(data)
    case 'ewallet':
      return await processEwalletPayment(data)
    case 'credit-card':
      return await processCreditCardPayment(data)
  }
}
```

---

## 🚀 **Backend Integration**

### **API Endpoints**
```typescript
// POST /api/wizard/submit
export async function submitWizardApplication(data: WizardApplication) {
  // 1. Validate data
  const validatedData = wizardSchema.parse(data)
  
  // 2. Save to database
  const application = await prisma.application.create({
    data: {
      ...validatedData,
      status: 'PENDING',
      submittedAt: new Date(),
      applicationNumber: generateApplicationNumber()
    }
  })
  
  // 3. Process files
  await processUploadedFiles(validatedData.documents, application.id)
  
  // 4. Send notifications
  await sendEmailNotification(application)
  await sendSMSNotification(application)
  
  // 5. Create payment link if needed
  if (validatedData.paymentMethod !== 'free') {
    const paymentLink = await createPaymentLink(application)
    return { ...application, paymentLink }
  }
  
  return application
}

// GET /api/wizard/status/:id
export async function getApplicationStatus(id: string) {
  const application = await prisma.application.findUnique({
    where: { id },
    include: {
      documents: true,
      payments: true,
      statusHistory: {
        orderBy: { createdAt: 'desc' }
      }
    }
  })
  
  return application
}
```

### **Database Schema**
```sql
-- Applications table
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_number VARCHAR(50) UNIQUE NOT NULL,
  category_id VARCHAR(50) NOT NULL,
  subcategories TEXT[],
  services TEXT[],
  company_name VARCHAR(255) NOT NULL,
  contact_person VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  address TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'PENDING',
  total_amount DECIMAL(12,2),
  payment_method VARCHAR(50),
  submitted_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Documents table
CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID REFERENCES applications(id) ON DELETE CASCADE,
  filename VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  file_size BIGINT NOT NULL,
  file_type VARCHAR(100) NOT NULL,
  uploaded_at TIMESTAMP DEFAULT NOW()
);

-- Status History table
CREATE TABLE status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID REFERENCES applications(id) ON DELETE CASCADE,
  status VARCHAR(50) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  created_by VARCHAR(255)
);
```

---

## 📧 **File Management System**

### **Upload & Storage**
```typescript
// File upload handler
export async function uploadFile(file: File, applicationId: string) {
  // 1. Validate file
  if (!validateFile(file)) {
    throw new Error('Invalid file format or size')
  }
  
  // 2. Generate unique filename
  const timestamp = Date.now()
  const filename = `${timestamp}-${file.name}`
  const filePath = `uploads/${applicationId}/${filename}`
  
  // 3. Save to local storage
  const buffer = Buffer.from(await file.arrayBuffer())
  await fs.writeFile(filePath, buffer)
  
  // 4. Save to database
  const document = await prisma.document.create({
    data: {
      applicationId,
      filename,
      filePath,
      fileSize: file.size,
      fileType: file.type
    }
  })
  
  return document
}

// File serving
export async function serveFile(filePath: string) {
  try {
    const fileBuffer = await fs.readFile(filePath)
    const fileExtension = path.extname(filePath)
    const mimeType = getMimeType(fileExtension)
    
    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': mimeType,
        'Content-Disposition': `attachment; filename="${path.basename(filePath)}"`
      }
    })
  } catch (error) {
    return new NextResponse('File not found', { status: 404 })
  }
}
```

---

## 📧 **Notification System**

### **Email Notifications**
```typescript
// Email template
const emailTemplates = {
  application_submitted: {
    subject: 'Pengajuan Sertifikasi Diterima - #' + applicationNumber,
    template: 'application-submitted',
    variables: ['applicantName', 'applicationNumber', 'category', 'totalAmount']
  },
  payment_received: {
    subject: 'Pembayaran Diterima - #' + applicationNumber,
    template: 'payment-received',
    variables: ['applicantName', 'applicationNumber', 'amount', 'paymentMethod']
  },
  application_approved: {
    subject: 'Sertifikasi Disetujui - #' + applicationNumber,
    template: 'application-approved',
    variables: ['applicantName', 'applicationNumber', 'certificateUrl']
  }
}

// Email sender
export async function sendEmailNotification(
  template: keyof typeof emailTemplates,
  variables: Record<string, any>
) {
  const templateData = emailTemplates[template]
  
  const html = await renderEmailTemplate(templateData.template, variables)
  
  await resend.emails.send({
    from: process.env.FROM_EMAIL,
    to: variables.email,
    subject: templateData.subject.replace('#', variables.applicationNumber),
    html
  })
}
```

### **SMS Notifications**
```typescript
// SMS provider integration
export async function sendSMSNotification(phone: string, message: string) {
  // Using WhatsApp Business API
  const whatsappApi = new WhatsAppBusinessAPI()
  
  await whatsappApi.sendMessage({
    phone: `+62${phone.replace(/^0+/, '')}`,
    message,
    type: 'notification'
  })
}
```

---

## 📊 **Dashboard Integration**

### **User Dashboard**
```typescript
// Dashboard API
export async function getUserApplications(userId: string) {
  const applications = await prisma.application.findMany({
    where: { userId },
    include: {
      documents: true,
      payments: true,
      statusHistory: {
        orderBy: { createdAt: 'desc' }
      }
    },
    orderBy: { submittedAt: 'desc' }
  })
  
  return applications
}

// Status tracking
export async function trackApplicationStatus(applicationId: string) {
  const history = await prisma.statusHistory.findMany({
    where: { applicationId },
    orderBy: { createdAt: 'desc' }
  })
  
  return history
}
```

---

## 🔧 **Pengembangan Kedepan untuk Pemula**

### **1. Environment Setup**
```bash
# Install required dependencies
npm install @prisma/client
npm install nodemailer
npm install @sendgrid/mail
npm install multer
npm install uuid

# Environment variables
cp .env.example .env.local
```

### **2. Database Setup**
```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed database
npx prisma db seed
```

### **3. API Development**
```bash
# Create API routes
mkdir -p src/app/api/wizard
touch src/app/api/wizard/submit/route.ts
touch src/app/api/wizard/status/[id]/route.ts
touch src/app/api/wizard/upload/route.ts
```

### **4. File Storage Setup**
```bash
# Create uploads directory
mkdir -p uploads/documents
mkdir -p uploads/temp

# Set permissions
chmod 755 uploads
```

### **5. Email Service Setup**
```bash
# Configure email service
npm install @sendgrid/mail
```

```typescript
// lib/email.ts
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
})
```

---

## 🧪 **Testing Strategy**

### **Unit Tests**
```typescript
// __tests__/wizard.test.ts
import { render, screen, fireEvent } from '@testing-library/react'
import { WizardPage } from '@/app/wizard/page'

describe('WizardPage', () => {
  test('renders first step', () => {
    render(<WizardPage />)
    
    expect(screen.getByText('Pilih Kategori Sertifikasi')).toBeInTheDocument()
    expect(screen.getByText('Religi & Ibadah')).toBeInTheDocument()
  })
  
  test('can select category', async () => {
    render(<WizardPage />)
    
    const categoryCard = screen.getByText('Religi & Ibadah')
    fireEvent.click(categoryCard)
    
    expect(screen.getByText('Pilih Subkategori')).toBeInTheDocument()
  })
})
```

### **Integration Tests**
```typescript
// __tests__/api/wizard.test.ts
import { createMocks } from 'node-mocks-http'
import { submitWizardApplication } from '@/app/api/wizard/submit/route'

describe('/api/wizard/submit', () => {
  test('submits wizard application', async () => {
    const mockReq = createMocks({
      method: 'POST',
      url: '/api/wizard/submit',
      body: {
        category: 'religi-ibadah',
        subcategories: ['ppiu'],
        services: ['izin-ppiu'],
        companyName: 'Test Company',
        // ... other fields
      }
    })
    
    mockReq.res.json({ success: true, applicationId: '123' })
    
    const result = await submitWizardApplication(mockReq)
    
    expect(result.success).toBe(true)
    expect(result.applicationId).toBe('123')
  })
})
```

---

## 🚀 **Deployment Checklist**

### **Production Deployment**
```bash
# Build application
npm run build

# Start production server
npm start

# Set up environment variables
# Configure database connection
# Set up email service
# Configure file storage
```

### **Monitoring Setup**
```bash
# Set up logging
npm install winston

# Set up monitoring
npm install @sentry/nextjs

# Configure error tracking
# Set up performance monitoring
```

---

## 📋 **Troubleshooting Common Issues**

### **File Upload Issues**
```typescript
// Common file upload problems and solutions
const fileUploadIssues = {
  'File too large': 'Check file size limit (max 10MB)',
  'Invalid format': 'Check allowed file types',
  'Upload failed': 'Check server permissions',
  'Storage full': 'Check disk space availability'
}
```

### **Form Validation Issues**
```typescript
// Common validation errors and solutions
const validationErrors = {
  'Required field missing': 'Ensure all required fields are filled',
  'Invalid email format': 'Check email format validation',
  'Phone number invalid': 'Ensure phone number has 10+ digits',
  'Terms not accepted': 'User must accept terms and conditions'
}
```

### **Database Connection Issues**
```typescript
// Database connection troubleshooting
const dbConnectionIssues = {
  'Connection timeout': 'Check database server status',
  'Invalid credentials': 'Verify database connection string',
  'Table not found': 'Run database migrations',
  'Permission denied': 'Check database user permissions'
}
```

---

## 🎯 **Best Practices**

### **Security**
- Always validate file uploads
- Sanitize user inputs
- Use HTTPS in production
- Implement rate limiting
- Store sensitive data securely

### **Performance**
- Optimize file upload with compression
- Implement lazy loading
- Use caching for frequently accessed data
- Optimize database queries

### **User Experience**
- Provide clear error messages
- Show loading states
- Implement progress indicators
- Save form data locally
- Provide helpful tooltips

### **Accessibility**
- Use semantic HTML
- Implement ARIA labels
- Ensure keyboard navigation
- Provide screen reader support
- Use high contrast colors

---

## 🎉 **Conclusion**

Wizard Sertifikasi.Arofahajj dirancang untuk menjadi platform pengajuan sertifikasi yang paling user-friendly di Indonesia. Dengan 6 langkah yang jelas, validasi yang robust, dan integrasi yang lengkap, wizard ini akan memudahkan ribuan perusahaan untuk mendapatkan sertifikasi yang mereka butuhkan.

**🚀 Next Steps:**
1. Implement backend API
2. Set up database
3. Configure email service
4. Add real-time notifications
5. Implement admin dashboard
6. Add analytics and reporting

---

**💡 Need Help?**
- 📧 Technical Support: support@sertifikasi.arofahajj.com
- 📱 Documentation: docs.sertifikasi.arofahajj.com
- 💬 WhatsApp: +62 812-3456-7890
- 📞 Telegram: @sertifikasi_arofahajj

**🌟 Happy Coding! 🚀**