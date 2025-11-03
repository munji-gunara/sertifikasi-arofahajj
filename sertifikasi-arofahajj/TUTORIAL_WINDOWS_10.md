# 🚀 Tutorial Instalasi Lengkap Sertifikasi.Arofahajj di Windows 10

## 📋 Persyaratan Sistem

### **Minimum Requirements:**
- **OS:** Windows 10 (64-bit) - Version 1903 atau lebih baru
- **Processor:** Intel Core i3 atau AMD Ryzen 3 (atau lebih tinggi)
- **RAM:** 8GB DDR4 (minimum 4GB)
- **Storage:** 10GB free space pada SSD/HDD
- **Internet:** Koneksi stabil minimal 10 Mbps

### **Recommended Requirements:**
- **OS:** Windows 11 (64-bit) atau Windows 10 terbaru
- **Processor:** Intel Core i5 atau AMD Ryzen 5 (atau lebih tinggi)
- **RAM:** 16GB DDR4 atau lebih
- **Storage:** 20GB free space pada SSD NVMe
- **Internet:** Koneksi stabil 50 Mbps atau lebih

---

## 🔧 Step 1: Install Prerequisites

### **1.1 Install Git untuk Windows**
1. Download Git dari: https://git-scm.com/download/win
2. Run installer `Git-2.42.0-64-bit.exe`
3. Ikuti wizard installation:
   - Pilih "Git from the command line and also from 3rd-party software"
   - Pilih "Use the native Windows Secure Channel library"
   - Pilih "Checkout Windows-style, commit Unix-style line endings"
   - Pilih "Use Windows' default console window"
   - Pilih "Default (fast-forward or merge)"
   - Pilih "Git Credential Manager"
   - Pilih "Enable file system caching"
   - Pilih "Enable Git Credential Manager"

### **1.2 Install Node.js (LTS Version)**
1. Download Node.js dari: https://nodejs.org/en/download/
2. Pilih versi LTS (Long Term Support) - Recommended For Most Users
3. Run installer `node-v20.9.0-x64.msi`
4. Ikuti wizard installation:
   - Centang "Add to PATH" (sangat penting!)
   - Pilih "npm package manager"
   - Pilih "Online documentation shortcuts"
   - Pilih "Add to PATH"

### **1.3 Install Visual Studio Code**
1. Download VS Code dari: https://code.visualstudio.com/download
2. Run installer `VSCodeSetup-x64-1.84.2.exe`
3. Centang semua opsi:
   - ✅ Add "Open with Code" action to Windows Explorer file context menu
   - ✅ Add "Open with Code" action to Windows Explorer directory context menu
   - ✅ Register Code as an editor for supported file types
   - ✅ Add Code to PATH (recommended)
   - ✅ Allow Code to be launched from Command Prompt

### **1.4 Install Windows Terminal (Recommended)**
1. Download dari Microsoft Store: "Windows Terminal"
2. Atau download manual dari: https://github.com/microsoft/terminal/releases
3. Install dan set sebagai default terminal

---

## 📥 Step 2: Clone Repository

### **2.1 Buka Windows Terminal**
1. Press `Win + R`, ketik `wt`, tekan Enter
2. Atau buka Start Menu, cari "Windows Terminal"

### **2.2 Navigate ke Folder Project**
```bash
# Buat folder untuk project (misal di Documents)
cd C:\Users\%USERNAME%\Documents

# Buat folder projects
mkdir projects
cd projects

# Clone repository
git clone https://github.com/username/arofahajj-super-app.git
cd arofahajj-super-app
```

### **2.3 Verify Repository**
```bash
# Lihat struktur folder
dir

# Lihat status git
git status

# Lihat branch yang tersedia
git branch -a
```

---

## 🛠️ Step 3: Install Dependencies

### **3.1 Install Global Packages**
```bash
# Install pnpm (package manager yang lebih cepat)
npm install -g pnpm

# Install TypeScript global
npm install -g typescript

# Install Prisma CLI
npm install -g prisma

# Install Vite (jika diperlukan)
npm install -g vite
```

### **3.2 Install Project Dependencies**
```bash
# Install semua dependencies di root project
pnpm install

# Install dependencies untuk setiap app
cd apps/web
pnpm install

cd ../sertifikasi-web
pnpm install

cd ../muhdin-web
pnpm install

cd ../marketplace-web
pnpm install

cd ../admin
pnpm install

# Kembali ke root
cd ../../
```

### **3.3 Verify Installation**
```bash
# Cek Node.js version
node --version

# Cek npm version
npm --version

# Cek pnpm version
pnpm --version

# Cek Git version
git --version
```

---

## 🗄️ Step 4: Setup Database

### **4.1 Install PostgreSQL (Opsional - jika menggunakan local DB)**
1. Download PostgreSQL dari: https://www.postgresql.org/download/windows/
2. Run installer `postgresql-16.1-1-windows-x64.exe`
3. Ikuti wizard:
   - Password: `admin123` (ingat password ini!)
   - Port: 5432 (default)
   - Centang "Install Stack Builder"
4. Install pgAdmin untuk database management

### **4.2 Install Prisma & Setup Database**
```bash
# Generate Prisma Client
npx prisma generate

# Push schema ke database (jika menggunakan local DB)
npx prisma db push

# Seed data (isi data awal)
npx prisma db seed
```

### **4.3 Setup Environment Variables**
```bash
# Buat file .env.local di root project
copy .env.example .env.local

# Edit file .env.local dengan notepad atau VS Code
notepad .env.local
```

Isi dengan konfigurasi berikut:
```env
# Database
DATABASE_URL="postgresql://postgres:admin123@localhost:5432/arofahajj"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# API Keys (sesuaikan dengan kebutuhan)
API_KEY="your-api-key"
REDIS_URL="redis://localhost:6379"

# External Services
MIDTRANS_CLIENT_KEY="your-midtrans-key"
XENDIT_API_KEY="your-xendit-key"
```

---

## 🚀 Step 5: Jalankan Development Server

### **5.1 Jalankan Semua Services**
```bash
# Dari root project, jalankan semua apps
pnpm dev
```

Atau jalankan per app:

```bash
# Jalankan web utama (port 3000)
cd apps/web
pnpm dev

# Jalankan sertifikasi web (port 3001)
cd ../sertifikasi-web
pnpm dev

# Jalankan API (port 4000)
cd ../../services/api
pnpm dev
```

### **5.2 Verify Running Services**
Buka browser dan akses:
- **Web Utama:** http://localhost:3000
- **Sertifikasi Web:** http://localhost:3001
- **API Documentation:** http://localhost:4000/docs
- **Admin Dashboard:** http://localhost:3002

---

## 🔍 Step 6: Troubleshooting Common Issues

### **Issue 1: "node_modules not found"**
```bash
# Clear cache
pnpm store prune

# Delete node_modules
rmdir /s node_modules

# Reinstall
pnpm install
```

### **Issue 2: "Port already in use"**
```bash
# Cari process yang menggunakan port
netstat -ano | findstr :3000

# Kill process
taskkill /PID <PID_NUMBER> /F

# Atau gunakan port berbeda
pnpm dev --port 3001
```

### **Issue 3: "Git command not found"**
1. Restart Windows Terminal
2. Atau tambahkan Git ke PATH manual:
   - Press `Win + R`, ketik `sysdm.cpl`
   - Tab Advanced → Environment Variables
   - Edit PATH, tambahkan: `C:\Program Files\Git\bin`

### **Issue 4: "Prisma generate failed"**
```bash
# Clear Prisma cache
npx prisma generate --force

# Reinstall Prisma
npm uninstall prisma
npm install prisma @prisma/client
```

### **Issue 5: "Module not found"**
```bash
# Clear Next.js cache
rm -rf .next

# Rebuild
pnpm build
pnpm dev
```

---

## 🎯 Step 7: Development Workflow

### **7.1 Daily Development Commands**
```bash
# Start development
pnpm dev

# Run tests
pnpm test

# Build for production
pnpm build

# Lint code
pnpm lint

# Format code
pnpm format
```

### **7.2 Git Workflow**
```bash
# Create new branch
git checkout -b feature/nama-feature

# Add changes
git add .

# Commit changes
git commit -m "feat: tambah fitur baru"

# Push to remote
git push origin feature/nama-feature

# Merge to main
git checkout main
git merge feature/nama-feature
```

### **7.3 Database Operations**
```bash
# Create new migration
npx prisma migrate dev --name nama-migration

# Reset database
npx prisma migrate reset

# View database
npx prisma studio
```

---

## 🛠️ Step 8: Setup Development Tools

### **8.1 VS Code Extensions**
Install extensions berikut di VS Code:
1. **ES7+ React/Redux/React-Native snippets** - dsznajder
2. **Prettier - Code formatter** - Prettier
3. **ESLint** - Microsoft
4. **Tailwind CSS IntelliSense** - Tailwind Labs
5. **Prisma** - Prisma
6. **GitLens** - GitKraken
7. **Thunder Client** - Ranga Vadhineni
8. **Auto Rename Tag** - Jun Han
9. **Bracket Pair Colorizer** - CoenraadS
10. **Material Icon Theme** - PKief

### **8.2 VS Code Settings**
Buka VS Code, tekan `Ctrl + ,` dan tambahkan ke settings.json:
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "tailwindCSS.includeLanguages": {
    "typescript": "javascript",
    "typescriptreact": "javascript"
  },
  "files.associations": {
    "*.css": "tailwindcss"
  }
}
```

### **8.3 Configure Windows Terminal**
Buka Windows Terminal, tekan `Ctrl + ,` dan tambahkan:
```json
{
    "profiles": {
        "defaults": {
            "fontFace": "Cascadia Code",
            "fontSize": 12,
            "colorScheme": "Campbell"
        }
    }
}
```

---

## 📱 Step 9: Mobile Development Setup

### **9.1 Install Expo CLI**
```bash
npm install -g @expo/cli
```

### **9.2 Setup Mobile Development**
```bash
# Install Expo Go di smartphone
# Download dari App Store / Google Play

# Jalankan mobile app
cd apps/mobile
npx expo start

# Scan QR code dengan Expo Go
```

---

## 🚀 Step 10: Production Deployment

### **10.1 Build for Production**
```bash
# Build semua apps
pnpm build

# Build specific app
cd apps/sertifikasi-web
pnpm build
```

### **10.2 Environment Production**
```bash
# Buat .env.production
copy .env.example .env.production

# Edit dengan production values
notepad .env.production
```

### **10.3 Run Production Server**
```bash
# Start production server
pnpm start

# Atau dengan PM2
npm install -g pm2
pm2 start ecosystem.config.js
```

---

## 🎉 Selamat! Anda Siap Mengembangkan

### **Quick Start Commands:**
```bash
# Start development server
pnpm dev

# Open database studio
npx prisma studio

# Run tests
pnpm test

# Build project
pnpm build
```

### **Useful Links:**
- **Documentation:** http://localhost:3000/docs
- **API Docs:** http://localhost:4000/docs
- **Database Studio:** http://localhost:5555
- **Admin Panel:** http://localhost:3002

### **Need Help?**
1. Cek troubleshooting section di atas
2. Join Discord community
3. Email: support@sertifikasi.arofahajj.com
4. WhatsApp: +62 812-3456-7890

---

**💡 Tips Tambahan:**
- Gunakan SSD untuk performa lebih baik
- Install RAM minimal 16GB untuk development yang smooth
- Gunakan Windows Terminal untuk experience terbaik
- Setup Git SSH key untuk security lebih baik
- Backup project secara rutin ke GitHub

**🔥 Happy Coding! 🚀**