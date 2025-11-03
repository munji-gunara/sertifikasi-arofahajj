# 📚 Tutorial Lengkap Pengembangan & Editing Sertifikasi.Arofahajj

## 🎯 Panduan Pengembangan

### **📋 Table of Contents**
1. [Struktur Project](#struktur-project)
2. [Environment Setup](#environment-setup)
3. [Development Workflow](#development-workflow)
4. [Editing Halaman](#editing-halaman)
5. [Menambah Fitur Baru](#menambah-fitur-baru)
6. [Database Management](#database-management)
7. [Styling & Animasi](#styling--animasi)
8. [API Development](#api-development)
9. [Testing](#testing)
10. [Deployment](#deployment)

---

## 🏗️ Struktur Project

### **📁 Overview Struktur Folder**
```
arofahajj-super-app/
├── apps/                          # Aplikasi frontend
│   ├── web/                       # Website utama (arofahajj.com)
│   ├── sertifikasi-web/           # Portal sertifikasi (focus kita)
│   ├── muhdin-web/               # SSO & membership
│   ├── marketplace-web/          # Marketplace
│   └── admin/                    # Admin dashboard
├── services/                     # Backend services
│   ├── api/                      # Main API service
│   ├── auth/                     # Authentication service
│   └── notification/             # Notification service
├── packages/                     # Shared packages
│   ├── ui/                       # UI components
│   ├── types/                    # TypeScript types
│   ├── utils/                    # Utility functions
│   └── config/                   # Shared config
├── data/                         # Data & fixtures
│   └── fixtures/                 # Mock data
├── docs/                         # Documentation
└── scripts/                      # Build & deployment scripts
```

### **🎯 Focus Area: Sertifikasi Web**
```
apps/sertifikasi-web/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Route groups
│   ├── (dashboard)/              # Dashboard routes
│   ├── kategori/                 # Category pages
│   ├── wizard/                   # Wizard flow
│   ├── api/                      # API routes
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Homepage
├── components/                   # React components
│   ├── ui/                       # Base UI components
│   ├── forms/                    # Form components
│   ├── layout/                   # Layout components
│   └── common/                   # Common components
├── lib/                          # Library files
│   ├── validations/              # Zod schemas
│   ├── api/                      # API calls
│   └── utils/                    # Utility functions
└── public/                       # Static assets
```

---

## 🛠️ Environment Setup

### **1. Prerequisites**
```bash
# Required software versions
Node.js >= 18.0.0
npm >= 9.0.0
pnpm >= 8.0.0
Git >= 2.40.0
```

### **2. Clone & Install**
```bash
# Clone repository
git clone https://github.com/username/arofahajj-super-app.git
cd arofahajj-super-app

# Install dependencies
pnpm install

# Install app-specific dependencies
cd apps/sertifikasi-web
pnpm install
```

### **3. Environment Variables**
```bash
# Copy environment template
cp .env.example .env.local

# Edit environment variables
nano .env.local
```

**Essential Variables:**
```env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/arofahajj"

# Authentication
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# External APIs
MIDTRANS_CLIENT_KEY="your-midtrans-key"
XENDIT_API_KEY="your-xendit-key"

# Development
NODE_ENV="development"
```

---

## 🔄 Development Workflow

### **1. Start Development Server**
```bash
# Start all apps
pnpm dev

# Start specific app
cd apps/sertifikasi-web
pnpm dev
```

### **2. Git Workflow**
```bash
# Create feature branch
git checkout -b feature/nama-feature

# Stage changes
git add .

# Commit with conventional commits
git commit -m "feat: tambah halaman kategori baru"

# Push to remote
git push origin feature/nama-feature

# Create Pull Request
# Review & merge
```

### **3. Conventional Commits**
```bash
# Features
git commit -m "feat: add wizard step validation"

# Bug fixes
git commit -m "fix: resolve navigation issue on mobile"

# Documentation
git commit -m "docs: update API documentation"

# Styles
git commit -m "style: improve button hover animations"

# Refactoring
git commit -m "refactor: optimize database queries"

# Performance
git commit -m "perf: improve page load speed"
```

---

## 📝 Editing Halaman

### **1. Struktur Dasar Halaman**
```typescript
// apps/sertifikasi-web/app/nama-halaman/page.tsx
'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Breadcrumb from '@/components/layout/Breadcrumb'

const NamaHalaman = () => {
  // State management
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  // Effects
  useEffect(() => {
    // Fetch data
    fetchData()
  }, [])

  // Functions
  const fetchData = async () => {
    try {
      // API call
      setLoading(false)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: 'Nama Halaman' }]} />
        
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Content */}
        </motion.section>
      </div>
      
      <Footer />
    </div>
  )
}

export default NamaHalaman
```

### **2. Menambah Halaman Baru**
```bash
# 1. Buat folder baru
mkdir apps/sertifikasi-web/app/nama-halaman

# 2. Buat page.tsx
touch apps/sertifikasi-web/app/nama-halaman/page.tsx

# 3. Buat komponen terkait
mkdir apps/sertifikasi-web/components/nama-halaman
touch apps/sertifikasi-web/components/nama-halaman/NamaCard.tsx
```

### **3. Dynamic Routes**
```typescript
// apps/sertifikasi-web/app/kategori/[slug]/page.tsx
import { useParams } from 'next/navigation'

const KategoriDetail = () => {
  const params = useParams()
  const slug = params.slug as string

  return (
    <div>
      <h1>Detail Kategori: {slug}</h1>
    </div>
  )
}
```

### **4. Nested Routes**
```typescript
// apps/sertifikasi-web/app/kategori/[slug]/subkategori/[subslug]/page.tsx
const SubkategoriDetail = () => {
  const params = useParams()
  const { slug, subslug } = params

  return (
    <div>
      <h1>Subkategori: {subslug}</h1>
      <p>Parent: {slug}</p>
    </div>
  )
}
```

---

## 🎨 Styling & Animasi

### **1. Tailwind CSS Classes**
```typescript
// Animasi dasar
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>

// Hover effects
<div className="group">
  <div className="transform transition-transform duration-300 group-hover:scale-105">
    
  </div>
</div>

// Gradient backgrounds
<div className="bg-gradient-to-r from-blue-600 to-purple-600">

// Responsive design
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

### **2. Framer Motion Animations**
```typescript
// Staggered animations
{items.map((item, index) => (
  <motion.div
    key={item.id}
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
  >
    {item.content}
  </motion.div>
))}

// Scroll animations
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>

// Interactive animations
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  transition={{ duration: 0.2 }}
>
  Click me
</motion.button>
```

### **3. Custom Animations**
```typescript
// Complex animation sequences
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1
  }
}

<motion.div
  variants={containerVariants}
  initial="hidden"
  animate="visible"
>
  {items.map((item) => (
    <motion.div key={item.id} variants={itemVariants}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

---

## 📝 Forms & Validation

### **1. React Hook Form Setup**
```typescript
// apps/sertifikasi-web/lib/validations/schema.ts
import { z } from 'zod'

export const contactFormSchema = z.object({
  name: z.string().min(1, 'Nama wajib diisi'),
  email: z.string().email('Email tidak valid'),
  phone: z.string().min(10, 'Nomor telepon minimal 10 digit'),
  message: z.string().min(10, 'Pesan minimal 10 karakter')
})

// Component usage
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    mode: 'onChange'
  })

  const onSubmit = async (data) => {
    try {
      // Submit logic
    } catch (error) {
      console.error('Error:', error)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name')} />
      {errors.name && <p>{errors.name.message}</p>}
      
      <button type="submit" disabled={!isValid}>
        Submit
      </button>
    </form>
  )
}
```

### **2. Multi-step Forms**
```typescript
// Wizard component
const Wizard = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({})

  const nextStep = () => {
    // Validate current step
    // Save data
    setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    setCurrentStep(currentStep - 1)
  }

  return (
    <div>
      {/* Progress indicator */}
      <div className="flex justify-between mb-8">
        {[1, 2, 3, 4].map((step) => (
          <div
            key={step}
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              step === currentStep ? 'bg-blue-600 text-white' :
              step < currentStep ? 'bg-green-600 text-white' :
              'bg-gray-200 text-gray-600'
            }`}
          >
            {step}
          </div>
        ))}
      </div>

      {/* Step content */}
      {currentStep === 1 && <Step1 />}
      {currentStep === 2 && <Step2 />}
      {currentStep === 3 && <Step3 />}
      {currentStep === 4 && <Step4 />}

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button onClick={prevStep} disabled={currentStep === 1}>
          Previous
        </button>
        <button onClick={nextStep} disabled={currentStep === 4}>
          Next
        </button>
      </div>
    </div>
  )
}
```

---

## 🗄️ Database Management

### **1. Prisma Setup**
```typescript
// prisma/schema.prisma
model Category {
  id          String   @id @default(cuid())
  slug        String   @unique
  name        String
  emoji       String
  description String
  servicesCount Int    @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  subcategories Subcategory[]
}

model Subcategory {
  id          String   @id @default(cuid())
  slug        String
  name        String
  description String
  categoryId  String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  category    Category @relation(fields: [categoryId], references: [id])
  services    Service[]
}

model Service {
  id          String   @id @default(cuid())
  slug        String
  name        String
  description String
  price       Int
  sla         String
  legalBasis  String
  kbli        String
  subcategoryId String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  subcategory Subcategory @relation(fields: [subcategoryId], references: [id])
}
```

### **2. Database Operations**
```bash
# Generate Prisma Client
npx prisma generate

# Create migration
npx prisma migrate dev --name add_services_table

# Push schema to database
npx prisma db push

# Seed database
npx prisma db seed

# View database
npx prisma studio
```

### **3. Database Queries**
```typescript
// apps/sertifikasi-web/lib/api/categories.ts
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const getCategories = async () => {
  return await prisma.category.findMany({
    include: {
      subcategories: {
        include: {
          services: true
        }
      }
    }
  })
}

export const getCategoryBySlug = async (slug: string) => {
  return await prisma.category.findUnique({
    where: { slug },
    include: {
      subcategories: {
        include: {
          services: true
        }
      }
    }
  })
}

export const createService = async (data: any) => {
  return await prisma.service.create({
    data
  })
}
```

---

## 🔌 API Development

### **1. API Routes Structure**
```typescript
// apps/sertifikasi-web/app/api/categories/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getCategories } from '@/lib/api/categories'

export async function GET(request: NextRequest) {
  try {
    const categories = await getCategories()
    
    return NextResponse.json({
      success: true,
      data: categories
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validation
    // Create category
    
    return NextResponse.json({
      success: true,
      data: newCategory
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}
```

### **2. Dynamic API Routes**
```typescript
// apps/sertifikasi-web/app/api/categories/[slug]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getCategoryBySlug } from '@/lib/api/categories'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const category = await getCategoryBySlug(params.slug)
    
    if (!category) {
      return NextResponse.json(
        { success: false, error: 'Category not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({
      success: true,
      data: category
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}
```

### **3. API Client**
```typescript
// apps/sertifikasi-web/lib/api/client.ts
class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string = '/api') {
    this.baseUrl = baseUrl
  }

  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    return response.json()
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    return response.json()
  }
}

export const apiClient = new ApiClient()
```

---

## 🧪 Testing

### **1. Unit Testing**
```typescript
// apps/sertifikasi-web/__tests__/components/CategoryCard.test.tsx
import { render, screen } from '@testing-library/react'
import CategoryCard from '@/components/ui/CategoryCard'

describe('CategoryCard', () => {
  const mockCategory = {
    id: 1,
    slug: 'religi-ibadah',
    name: 'Religi & Ibadah',
    emoji: '🕌',
    description: 'Test description',
    servicesCount: 40,
    color: 'from-green-400 to-blue-600'
  }

  it('renders category information correctly', () => {
    render(<CategoryCard category={mockCategory} index={0} />)
    
    expect(screen.getByText('Religi & Ibadah')).toBeInTheDocument()
    expect(screen.getByText('Test description')).toBeInTheDocument()
    expect(screen.getByText('40 Layanan')).toBeInTheDocument()
  })

  it('has correct link href', () => {
    render(<CategoryCard category={mockCategory} index={0} />)
    
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/kategori/religi-ibadah')
  })
})
```

### **2. Integration Testing**
```typescript
// apps/sertifikasi-web/__tests__/pages/kategori.test.tsx
import { render, screen, waitFor } from '@testing-library/react'
import KategoriPage from '@/app/kategori/page'

// Mock API
jest.mock('@/lib/api/categories', () => ({
  getCategories: jest.fn(() => Promise.resolve([
    {
      id: 1,
      slug: 'religi-ibadah',
      name: 'Religi & Ibadah',
      emoji: '🕌',
      description: 'Test description',
      servicesCount: 40
    }
  ]))
}))

describe('KategoriPage', () => {
  it('renders categories correctly', async () => {
    render(<KategoriPage />)
    
    await waitFor(() => {
      expect(screen.getByText('Religi & Ibadah')).toBeInTheDocument()
    })
  })
})
```

### **3. E2E Testing**
```typescript
// apps/sertifikasi-web/e2e/wizard.spec.ts
import { test, expect } from '@playwright/test'

test('wizard flow', async ({ page }) => {
  await page.goto('/wizard')
  
  // Step 1: Select category
  await page.click('[data-testid="category-religi-ibadah"]')
  await page.click('[data-testid="next-button"]')
  
  // Step 2: Select subcategory
  await page.click('[data-testid="subcategory-ppiu"]')
  await page.click('[data-testid="next-button"]')
  
  // Step 3: Select service
  await page.click('[data-testid="service-izin-ppiu"]')
  await page.click('[data-testid="next-button"]')
  
  // Verify completion
  await expect(page.locator('[data-testid="success-message"]')).toBeVisible()
})
```

---

## 🚀 Deployment

### **1. Build Process**
```bash
# Build for production
pnpm build

# Build specific app
cd apps/sertifikasi-web
pnpm build

# Build all apps
pnpm build:all
```

### **2. Environment Configuration**
```bash
# Production environment
NODE_ENV=production
NEXTAUTH_URL=https://yourdomain.com
DATABASE_URL=postgresql://user:pass@host:5432/db
```

### **3. Docker Deployment**
```bash
# Build Docker image
docker build -t sertifikasi-web:latest .

# Run container
docker run -d \
  --name sertifikasi-web \
  -p 3000:3000 \
  -e NODE_ENV=production \
  -e DATABASE_URL=... \
  sertifikasi-web:latest
```

---

## 🎯 Best Practices

### **1. Code Organization**
```typescript
// ✅ Good: Group related functionality
// apps/sertifikasi-web/components/forms/WizardForm.tsx
// apps/sertifikasi-web/lib/validations/wizardSchema.ts
// apps/sertifikasi-web/app/wizard/page.tsx

// ❌ Bad: Mixed responsibilities
// apps/sertifikasi-web/components/WizardAndValidationAndAPI.tsx
```

### **2. Performance Optimization**
```typescript
// ✅ Good: Use dynamic imports
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <div>Loading...</div>
})

// ✅ Good: Memoize expensive computations
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data)
}, [data])

// ✅ Good: Use React.memo for components
const CategoryCard = React.memo(({ category, index }) => {
  // Component logic
})
```

### **3. Error Handling**
```typescript
// ✅ Good: Proper error boundaries
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>
    }

    return this.props.children
  }
}
```

### **4. Security**
```typescript
// ✅ Good: Validate input
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
})

// ✅ Good: Sanitize output
const sanitizedHtml = DOMPurify.sanitize(userInput)

// ✅ Good: Use HTTPS cookies
res.cookie('token', token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict'
})
```

---

## 🔧 Troubleshooting

### **Common Issues & Solutions**

#### **1. Build Errors**
```bash
# Clear cache
rm -rf .next
pnpm install
pnpm build
```

#### **2. Database Connection Issues**
```bash
# Check database status
docker-compose ps postgres

# Check logs
docker-compose logs postgres

# Reset database
npx prisma migrate reset
```

#### **3. Import/Export Issues**
```bash
# Check imports
pnpm lint

# Fix imports
pnpm lint:fix
```

#### **4. Performance Issues**
```bash
# Analyze bundle
pnpm analyze

# Check memory usage
node --inspect app.js
```

---

## 📚 Resources

### **Documentation**
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Prisma](https://www.prisma.io/docs)
- [React Hook Form](https://react-hook-form.com/)

### **Tools**
- [VS Code](https://code.visualstudio.com/)
- [Postman](https://www.postman.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/)

### **Learning Resources**
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [JavaScript MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## 🎉 Conclusion

Dengan mengikuti tutorial ini, Anda sekarang memiliki pemahaman lengkap tentang:
- ✅ Struktur project yang baik
- ✅ Workflow pengembangan yang efisien
- ✅ Best practices untuk coding
- ✅ Testing dan deployment
- ✅ Troubleshooting masalah umum

**Happy Coding! 🚀**

---

**Need Help?**
- 📧 Email: dev@sertifikasi.arofahajj.com
- 💬 Discord: [Join Community](https://discord.gg/arofahajj)
- 📱 WhatsApp: +62 812-3456-7890
- 📖 Documentation: [docs.sertifikasi.arofahajj.com](https://docs.sertifikasi.arofahajj.com)