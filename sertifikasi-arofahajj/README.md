# 🚀 Sertifikasi.Arofahajj - Portal Sertifikasi Terlengkap di Indonesia

<div align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5-blue" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind-4-38B2AC" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer-Motion-black" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Shadcn-UI-6366F1" alt="Shadcn UI" />
</div>

## 📋 Deskripsi

Sertifikasi.Arofahajj adalah platform sertifikasi terlengkap di Indonesia dengan coverage **99.2% KBLI 2025**. Platform ini menyediakan **25 kategori**, **100 subkategori**, dan **1,200+ layanan sertifikasi** untuk berbagai kebutuhan bisnis.

### 🎯 Fitur Utama

- ✨ **Animasi Super Keren** - Framer Motion dengan micro-interactions
- 🎨 **Modern UI/UX** - Shadcn/ui dengan Tailwind CSS
- 📱 **Responsive Design** - Mobile-first approach
- 🔐 **SSO Integration** - Single sign-on dengan MUHDIN
- ⚡ **Performance Optimized** - Next.js 15 dengan App Router
- 🛡️ **Type Safe** - TypeScript dengan Zod validation
- 📊 **Real-time Updates** - WebSocket integration
- 🔍 **Advanced Search** - Berdasarkan KBLI, izin, dan kategori

### 🏗️ Teknologi Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4 + Shadcn/ui
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod
- **Database:** Prisma + PostgreSQL
- **Authentication:** NextAuth.js
- **Deployment:** Docker + Vercel

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm 9+ atau pnpm 8+
- Git 2.40+

### Installation

```bash
# Clone repository
git clone https://github.com/username/arofahajj-super-app.git
cd arofahajj-super-app

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local

# Start development server
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000) untuk melihat aplikasi.

## 📁 Struktur Project

```
arofahajj-super-app/
├── apps/                          # Aplikasi frontend
│   ├── web/                       # Website utama (arofahajj.com)
│   ├── sertifikasi-web/           # Portal sertifikasi (focus)
│   ├── muhdin-web/               # SSO & membership
│   ├── marketplace-web/          # Marketplace
│   └── admin/                    # Admin dashboard
├── services/                     # Backend services
│   └── api/                      # Main API service
├── packages/                     # Shared packages
│   ├── ui/                       # UI components
│   ├── types/                    # TypeScript types
│   └── utils/                    # Utility functions
├── data/                         # Data & fixtures
│   └── fixtures/                 # Mock data
└── docs/                         # Documentation
```

## 🎨 Components

### Layout Components

- **Header** - Navigation dengan search dan user menu
- **Footer** - Multi-section footer dengan links dan social media
- **Sidebar** - Collapsible sidebar untuk dashboard
- **Breadcrumb** - Navigation breadcrumb

### UI Components

- **CategoryCard** - Card untuk menampilkan kategori dengan animasi
- **ServiceCard** - Card untuk layanan dengan pricing dan rating
- **StatCard** - Card untuk statistik dengan trend indicators
- **Wizard** - Multi-step form dengan progress indicator

## 📝 Pages

### Core Pages

1. **Homepage** (`/`) - Hero section dengan 25 kategori grid
2. **Kategori** (`/kategori`) - Index semua kategori dengan search & filter
3. **Wizard** (`/wizard`) - 8-step form untuk pengajuan sertifikasi
4. **Dashboard** (`/dashboard`) - User dashboard dengan 3 roles
5. **Registry** (`/registry`) - Verifikasi sertifikat dengan QR

### Dynamic Pages

- **Detail Kategori** (`/kategori/[slug]`) - Halaman detail kategori
- **Subkategori** (`/kategori/[slug]/subkategori/[subslug]`) - Halaman subkategori
- **Layanan** (`/layanan/[slug]`) - Halaman detail layanan

## 🛠️ Development

### Commands

```bash
# Development
pnpm dev                    # Start all apps
pnpm dev:web               # Start web app only
pnpm dev:sertifikasi       # Start sertifikasi app only

# Building
pnpm build                 # Build all apps
pnpm build:web            # Build web app only
pnpm build:sertifikasi    # Build sertifikasi app only

# Linting & Formatting
pnpm lint                  # Check code quality
pnpm lint:fix             # Fix linting issues
pnpm format               # Format code with Prettier

# Testing
pnpm test                 # Run tests
pnpm test:watch          # Watch mode
pnpm test:coverage       # Coverage report
```

### Environment Variables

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

## 🎯 Features

### 1. Animations & Interactions

- **Page Transitions** - Smooth animations antar halaman
- **Hover Effects** - Micro-interactions pada cards dan buttons
- **Loading States** - Skeleton loaders dan spinners
- **Scroll Animations** - Animasi saat scroll dengan Framer Motion

### 2. Forms & Validation

- **Multi-step Wizard** - 8-step form dengan progress indicator
- **Real-time Validation** - Zod schema validation
- **File Upload** - Drag & drop file upload dengan preview
- **Form Persistence** - Auto-save form data

### 3. Search & Filter

- **Advanced Search** - Search berdasarkan KBLI, izin, kategori
- **Dynamic Filtering** - Filter berdasarkan multiple criteria
- **Instant Results** - Real-time search results
- **Search History** - Save search history

### 4. User Experience

- **Responsive Design** - Mobile, tablet, desktop optimized
- **Dark Mode** - Theme toggle (coming soon)
- **Accessibility** - WCAG 2.1 AA compliant
- **Performance** - Optimized images dan lazy loading

## 📊 Database Schema

### Core Models

```typescript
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

## 🚀 Deployment

### Local Development

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

### Docker Deployment

```bash
# Build Docker image
docker build -t sertifikasi-web:latest .

# Run container
docker run -d \
  --name sertifikasi-web \
  -p 3000:3000 \
  -e NODE_ENV=production \
  sertifikasi-web:latest
```

### VPS Deployment

Lihat tutorial lengkap di [TUTORIAL_VPS_IDCLOUDHOST.md](./TUTORIAL_VPS_IDCLOUDHOST.md)

## 📚 Documentation

- [Tutorial Windows 10](./TUTORIAL_WINDOWS_10.md)
- [Tutorial VPS IDCloudHost](./TUTORIAL_VPS_IDCLOUDHOST.md)
- [Tutorial Pengembangan](./TUTORIAL_PENGEMBANGAN.md)
- [API Documentation](./docs/api.md)
- [Component Library](./docs/components.md)

## 🧪 Testing

```bash
# Unit tests
pnpm test

# Integration tests
pnpm test:integration

# E2E tests
pnpm test:e2e

# Coverage report
pnpm test:coverage
```

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'feat: add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

### Commit Convention

```bash
feat:     New feature
fix:      Bug fix
docs:     Documentation
style:    Formatting
refactor: Refactoring
test:     Tests
chore:    Maintenance
```

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📧 Email: support@sertifikasi.arofahajj.com
- 💬 Discord: [Join Community](https://discord.gg/arofahajj)
- 📱 WhatsApp: +62 812-3456-7890
- 📖 Documentation: [docs.sertifikasi.arofahajj.com](https://docs.sertifikasi.arofahajj.com)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Shadcn/ui](https://ui.shadcn.com/) - Component library
- [Prisma](https://www.prisma.io/) - Database ORM

---

<div align="center">
  <p>Made with ❤️ by Arofahajj Team</p>
  <p>© 2024 Sertifikasi.Arofahajj. All rights reserved.</p>
</div>