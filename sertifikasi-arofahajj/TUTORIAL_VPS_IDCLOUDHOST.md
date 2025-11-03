# 🚀 Tutorial Instalasi Lengkap Sertifikasi.Arofahajj di VPS IDCloudHost

## 📋 Persyaratan VPS

### **Minimum VPS Specifications:**
- **Provider:** IDCloudHost
- **OS:** Ubuntu 22.04 LTS (rekomendasi) atau Ubuntu 20.04 LTS
- **CPU:** 2 vCPU (minimum)
- **RAM:** 4GB (minimum), 8GB (recommended)
- **Storage:** 50GB SSD (minimum), 100GB SSD (recommended)
- **Bandwidth:** Unlimited atau 5TB/month
- **IP Address:** 1 IPv4 + 1 IPv6 (jika tersedia)

### **Recommended VPS Specifications:**
- **CPU:** 4 vCPU
- **RAM:** 8GB DDR4
- **Storage:** 100GB NVMe SSD
- **Bandwidth:** Unlimited
- **Location:** Indonesia (Jakarta/Surabaya) untuk latency terbaik

---

## 🛒 Step 1: Beli VPS di IDCloudHost

### **1.1 Registrasi Account**
1. Buka https://idcloudhost.com
2. Click "Daftar" di pojok kanan atas
3. Isi form registrasi:
   - **Nama Lengkap:** Nama Anda
   - **Email:** Email aktif
   - **Password:** Minimal 8 karakter
   - **No. HP:** Nomor WhatsApp aktif
4. Verifikasi email dan nomor HP

### **1.2 Pilih dan Beli VPS**
1. Login ke dashboard IDCloudHost
2. Menu **Cloud** → **Cloud Server**
3. Click **Pesan Sekarang**
4. Konfigurasi VPS:
   ```
   Location: Jakarta Indonesia
   OS: Ubuntu 22.04 LTS
   CPU: 2 vCPU (upgrade ke 4 vCPU jika budget memungkinkan)
   RAM: 4GB (upgrade ke 8GB untuk production)
   Storage: 50GB SSD (upgrade ke 100GB)
   Bandwidth: Unlimited
   ```
5. Pilih billing cycle:
   - **Bulanan:** Rp 150.000/bulan (2 vCPU, 4GB RAM)
   - **Tahunan:** Rp 1.500.000/tahun (diskon 17%)
6. Click **Lanjutkan**
7. Konfirmasi pembayaran:
   - Pilih metode: Transfer Bank, OVO, GoPay, atau Credit Card
   - Upload bukti pembayaran
   - Tunggu proses aktivasi (5-30 menit)

---

## 🔧 Step 2: Setup Awal VPS

### **2.1 Akses VPS via SSH**
```bash
# Dari Windows (gunakan PowerShell atau Windows Terminal)
ssh root@IP_VPS_ANDA

# Contoh:
ssh root@192.168.1.100

# Accept fingerprint (ketik 'yes')
# Masukkan password yang dikirim via email
```

### **2.2 Update System**
```bash
# Update package list
apt update

# Upgrade system
apt upgrade -y

# Install basic utilities
apt install -y curl wget git unzip htop vim nano software-properties-common
```

### **2.3 Setup User Baru (Security Best Practice)**
```bash
# Create new user
adduser munji

# Add user to sudo group
usermod -aG sudo munji

# Switch to new user
su - munji

# Test sudo access
sudo whoami
# Harus menampilkan "root"
```

### **2.4 Setup SSH Key Authentication**
```bash
# Generate SSH key (dari local machine Windows)
ssh-keygen -t rsa -b 4096 -C "munji@arofahajj.com"

# Copy public key to VPS
ssh-copy-id munji@IP_VPS_ANDA

# Test SSH key login
ssh munji@IP_VPS_ANDA

# Disable password authentication (security)
sudo nano /etc/ssh/sshd_config

# Edit file ini:
PasswordAuthentication no
PubkeyAuthentication yes
PermitRootLogin no

# Restart SSH service
sudo systemctl restart ssh
```

---

## 🐳 Step 3: Install Docker & Docker Compose

### **3.1 Install Docker**
```bash
# Remove old versions
sudo apt remove docker docker-engine docker.io containerd runc

# Install dependencies
sudo apt install -y apt-transport-https ca-certificates curl gnupg lsb-release

# Add Docker's official GPG key
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg

# Add Docker repository
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Update package list
sudo apt update

# Install Docker Engine
sudo apt install -y docker-ce docker-ce-cli containerd.io

# Add user to docker group
sudo usermod -aG docker munji

# Test Docker
docker --version
sudo docker run hello-world
```

### **3.2 Install Docker Compose**
```bash
# Download Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.2/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose

# Make executable
sudo chmod +x /usr/local/bin/docker-compose

# Test Docker Compose
docker-compose --version
```

### **3.3 Setup Docker Auto-start**
```bash
# Enable Docker service
sudo systemctl enable docker

# Start Docker service
sudo systemctl start docker

# Check status
sudo systemctl status docker
```

---

## 🗄️ Step 4: Setup Database

### **4.1 Install PostgreSQL dengan Docker**
```bash
# Create docker-compose.yml
nano docker-compose.yml
```

Isi dengan konfigurasi berikut:
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: arofahajj-postgres
    restart: always
    environment:
      POSTGRES_DB: arofahajj
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: your_strong_password_here
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./backups:/backups
    networks:
      - arofahajj-network

  redis:
    image: redis:7-alpine
    container_name: arofahajj-redis
    restart: always
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    networks:
      - arofahajj-network

  nginx:
    image: nginx:alpine
    container_name: arofahajj-nginx
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./nginx/ssl:/etc/nginx/ssl
      - ./logs/nginx:/var/log/nginx
    depends_on:
      - app
    networks:
      - arofahajj-network

  app:
    build: .
    container_name: arofahajj-app
    restart: always
    environment:
      NODE_ENV: production
      DATABASE_URL: postgresql://postgres:your_strong_password_here@postgres:5432/arofahajj
      REDIS_URL: redis://redis:6379
      NEXTAUTH_URL: https://yourdomain.com
      NEXTAUTH_SECRET: your_nextauth_secret_here
    ports:
      - "3000:3000"
    depends_on:
      - postgres
      - redis
    volumes:
      - ./uploads:/app/uploads
      - ./logs:/app/logs
    networks:
      - arofahajj-network

volumes:
  postgres_data:
  redis_data:

networks:
  arofahajj-network:
    driver: bridge
```

### **4.2 Start Database Services**
```bash
# Start PostgreSQL and Redis
docker-compose up -d postgres redis

# Verify containers running
docker ps

# Connect to PostgreSQL
docker exec -it arofahajj-postgres psql -U postgres -d arofahajj

# Create database schema
\c arofahajj
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
\q
```

---

## 🚀 Step 5: Deploy Application

### **5.1 Clone Repository**
```bash
# Clone project
git clone https://github.com/username/arofahajj-super-app.git
cd arofahajj-super-app

# Copy environment file
cp .env.example .env.production
```

### **5.2 Configure Environment**
```bash
# Edit production environment
nano .env.production
```

Isi dengan konfigurasi production:
```env
# Database
DATABASE_URL="postgresql://postgres:your_strong_password_here@postgres:5432/arofahajj"

# Redis
REDIS_URL="redis://redis:6379"

# NextAuth
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your_very_long_random_secret_here"

# Application
NODE_ENV="production"
PORT="3000"

# External Services
MIDTRANS_CLIENT_KEY="your_production_midtrans_key"
MIDTRANS_SERVER_KEY="your_production_midtrans_server_key"
XENDIT_API_KEY="your_production_xendit_key"

# Email
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your_email@gmail.com"
SMTP_PASS="your_app_password"

# File Upload
UPLOAD_DIR="/app/uploads"
MAX_FILE_SIZE="10485760" # 10MB

# Security
CORS_ORIGIN="https://yourdomain.com"
RATE_LIMIT_WINDOW="900000" # 15 minutes
RATE_LIMIT_MAX="100"
```

### **5.3 Create Dockerfile**
```bash
# Create Dockerfile
nano Dockerfile
```

Isi dengan:
```dockerfile
# Multi-stage build
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json pnpm-lock.yaml* ./
RUN corepack enable pnpm && pnpm i --frozen-lockfile

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Build application
RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

### **5.4 Build and Deploy**
```bash
# Build Docker image
docker build -t arofahajj-app:latest .

# Run database migrations
docker-compose run --rm app npx prisma migrate deploy

# Seed database (optional)
docker-compose run --rm app npx prisma db seed

# Start all services
docker-compose up -d

# Check logs
docker-compose logs -f app
```

---

## 🌐 Step 6: Setup Nginx & SSL

### **6.1 Setup Nginx Configuration**
```bash
# Create nginx directory
mkdir -p nginx ssl logs/nginx

# Create nginx config
nano nginx/nginx.conf
```

Isi dengan konfigurasi Nginx:
```nginx
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    # Logging
    log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                    '$status $body_bytes_sent "$http_referer" '
                    '"$http_user_agent" "$http_x_forwarded_for"';
    
    access_log /var/log/nginx/access.log main;
    error_log /var/log/nginx/error.log;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
    limit_req_zone $binary_remote_addr zone=login:10m rate=1r/s;

    # Upstream backend
    upstream backend {
        server app:3000;
    }

    # HTTP to HTTPS redirect
    server {
        listen 80;
        server_name yourdomain.com www.yourdomain.com;
        return 301 https://$server_name$request_uri;
    }

    # HTTPS server
    server {
        listen 443 ssl http2;
        server_name yourdomain.com www.yourdomain.com;

        # SSL Configuration
        ssl_certificate /etc/nginx/ssl/cert.pem;
        ssl_certificate_key /etc/nginx/ssl/key.pem;
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512:ECDHE-RSA-AES256-GCM-SHA384:DHE-RSA-AES256-GCM-SHA384;
        ssl_prefer_server_ciphers off;
        ssl_session_cache shared:SSL:10m;
        ssl_session_timeout 10m;

        # Security headers
        add_header X-Frame-Options DENY;
        add_header X-Content-Type-Options nosniff;
        add_header X-XSS-Protection "1; mode=block";
        add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

        # Main application
        location / {
            proxy_pass http://backend;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_cache_bypass $http_upgrade;
        }

        # API rate limiting
        location /api/ {
            limit_req zone=api burst=20 nodelay;
            proxy_pass http://backend;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Login rate limiting
        location /api/auth/ {
            limit_req zone=login burst=5 nodelay;
            proxy_pass http://backend;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Static files caching
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
            proxy_pass http://backend;
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
}
```

### **6.2 Install SSL Certificate (Let's Encrypt)**
```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Test auto-renewal
sudo certbot renew --dry-run

# Setup auto-renewal cron job
sudo crontab -e

# Add this line:
0 12 * * * /usr/bin/certbot renew --quiet
```

---

## 🔒 Step 7: Security Hardening

### **7.1 Setup Firewall**
```bash
# Install UFW (Uncomplicated Firewall)
sudo apt install -y ufw

# Default policies
sudo ufw default deny incoming
sudo ufw default allow outgoing

# Allow SSH
sudo ufw allow ssh

# Allow HTTP/HTTPS
sudo ufw allow 80
sudo ufw allow 443

# Enable firewall
sudo ufw enable

# Check status
sudo ufw status
```

### **7.2 Setup Fail2Ban**
```bash
# Install Fail2Ban
sudo apt install -y fail2ban

# Create custom configuration
sudo cp /etc/fail2ban/jail.conf /etc/fail2ban/jail.local

# Edit configuration
sudo nano /etc/fail2ban/jail.local
```

Edit bagian ini:
```ini
[DEFAULT]
bantime = 3600
findtime = 600
maxretry = 3

[sshd]
enabled = true
port = ssh
logpath = /var/log/auth.log
maxretry = 3

[nginx-http-auth]
enabled = true
port = http,https
logpath = /var/log/nginx/error.log

[nginx-limit-req]
enabled = true
port = http,https
logpath = /var/log/nginx/error.log
```

```bash
# Restart Fail2Ban
sudo systemctl restart fail2ban
sudo systemctl enable fail2ban
```

### **7.3 Setup Automatic Updates**
```bash
# Install unattended-upgrades
sudo apt install -y unattended-upgrades

# Configure automatic updates
sudo dpkg-reconfigure -plow unattended-upgrades

# Edit configuration
sudo nano /etc/apt/apt.conf.d/50unattended-upgrades
```

---

## 📊 Step 8: Monitoring & Logging

### **8.1 Setup Log Rotation**
```bash
# Create logrotate config
sudo nano /etc/logrotate.d/arofahajj
```

Isi dengan:
```
/home/munji/arofahajj-super-app/logs/*.log {
    daily
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 644 munji munji
    postrotate
        docker-compose restart app
    endscript
}
```

### **8.2 Setup Monitoring Script**
```bash
# Create monitoring script
nano monitor.sh
```

Isi dengan:
```bash
#!/bin/bash

# Check if services are running
check_service() {
    if docker-compose ps | grep -q "Up"; then
        echo "$(date): All services are running"
    else
        echo "$(date): Some services are down!"
        # Send notification (email/WhatsApp)
        # curl -X POST "your_notification_webhook"
    fi
}

# Check disk space
check_disk() {
    USAGE=$(df / | awk 'NR==2 {print $5}' | sed 's/%//')
    if [ $USAGE -gt 80 ]; then
        echo "$(date): Disk usage is ${USAGE}%"
    fi
}

# Check memory usage
check_memory() {
    MEMORY=$(free | awk 'NR==2{printf "%.2f", $3*100/$2}')
    if (( $(echo "$MEMORY > 80" | bc -l) )); then
        echo "$(date): Memory usage is ${MEMORY}%"
    fi
}

check_service
check_disk
check_memory
```

```bash
# Make executable
chmod +x monitor.sh

# Add to crontab (every 5 minutes)
crontab -e

# Add this line:
*/5 * * * * /home/munji/arofahajj-super-app/monitor.sh >> /home/munji/arofahajj-super-app/logs/monitor.log 2>&1
```

---

## 🔄 Step 9: Backup & Recovery

### **9.1 Setup Database Backup**
```bash
# Create backup script
nano backup.sh
```

Isi dengan:
```bash
#!/bin/bash

BACKUP_DIR="/home/munji/arofahajj-super-app/backups"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="arofahajj"

# Create backup directory
mkdir -p $BACKUP_DIR

# Backup PostgreSQL
docker exec arofahajj-postgres pg_dump -U postgres $DB_NAME > $BACKUP_DIR/postgres_$DATE.sql

# Compress backup
gzip $BACKUP_DIR/postgres_$DATE.sql

# Remove old backups (keep last 7 days)
find $BACKUP_DIR -name "postgres_*.sql.gz" -mtime +7 -delete

# Backup uploads
tar -czf $BACKUP_DIR/uploads_$DATE.tar.gz uploads/

echo "$(date): Backup completed"
```

```bash
# Make executable
chmod +x backup.sh

# Add to crontab (daily at 2 AM)
crontab -e

# Add this line:
0 2 * * * /home/munji/arofahajj-super-app/backup.sh >> /home/munji/arofahajj-super-app/logs/backup.log 2>&1
```

### **9.2 Setup Recovery Script**
```bash
# Create recovery script
nano recovery.sh
```

Isi dengan:
```bash
#!/bin/bash

BACKUP_FILE=$1

if [ -z "$BACKUP_FILE" ]; then
    echo "Usage: ./recovery.sh <backup_file>"
    exit 1
fi

# Stop application
docker-compose down app

# Restore database
gunzip -c $BACKUP_FILE | docker exec -i arofahajj-postgres psql -U postgres arofahajj

# Start application
docker-compose up -d app

echo "$(date): Recovery completed from $BACKUP_FILE"
```

---

## 🚀 Step 10: Deployment Automation

### **10.1 Create Deployment Script**
```bash
# Create deploy script
nano deploy.sh
```

Isi dengan:
```bash
#!/bin/bash

echo "🚀 Starting deployment..."

# Pull latest code
git pull origin main

# Backup current version
docker-compose down
docker tag arofahajj-app:latest arofahajj-app:backup

# Build new image
docker build -t arofahajj-app:latest .

# Run database migrations
docker-compose run --rm app npx prisma migrate deploy

# Start services
docker-compose up -d

# Wait for services to start
sleep 30

# Health check
if curl -f http://localhost:3000/api/health; then
    echo "✅ Deployment successful!"
    # Remove backup image
    docker rmi arofahajj-app:backup
else
    echo "❌ Deployment failed! Rolling back..."
    docker-compose down
    docker tag arofahajj-app:backup arofahajj-app:latest
    docker-compose up -d
    echo "🔄 Rollback completed"
fi
```

```bash
# Make executable
chmod +x deploy.sh
```

### **10.2 Setup Git Hooks**
```bash
# Create post-receive hook
sudo nano /home/git/arofahajj.git/hooks/post-receive
```

Isi dengan:
```bash
#!/bin/bash
cd /home/munji/arofahajj-super-app
git checkout main
git pull origin main
./deploy.sh
```

---

## 📱 Step 11: Setup Domain & DNS

### **11.1 Configure DNS**
1. Login ke domain registrar (GoDaddy, Namecheap, dll)
2. Add DNS records:
   ```
   Type: A
   Name: @
   Value: IP_VPS_ANDA
   TTL: 3600

   Type: A
   Name: www
   Value: IP_VPS_ANDA
   TTL: 3600

   Type: CNAME
   Name: api
   Value: yourdomain.com
   TTL: 3600
   ```

### **11.2 Test Domain**
```bash
# Test DNS propagation
nslookup yourdomain.com
ping yourdomain.com

# Test SSL certificate
curl -I https://yourdomain.com
```

---

## 🎯 Step 12: Performance Optimization

### **12.1 Optimize Nginx**
```bash
# Edit nginx config
nano nginx/nginx.conf
```

Tambahkan konfigurasi ini:
```nginx
# Worker processes
worker_processes auto;
worker_connections 1024;

# File upload size
client_max_body_size 10M;

# Timeout settings
client_body_timeout 12s;
client_header_timeout 12s;
keepalive_timeout 15s;
send_timeout 10s;

# Buffer sizes
client_body_buffer_size 128k;
client_header_buffer_size 1k;
large_client_header_buffers 4 4k;
```

### **12.2 Optimize Docker**
```bash
# Edit docker-compose.yml
nano docker-compose.yml
```

Tambahkan konfigurasi ini:
```yaml
services:
  app:
    # ... existing config
    deploy:
      resources:
        limits:
          cpus: '2.0'
          memory: 2G
        reservations:
          cpus: '1.0'
          memory: 1G
    restart: unless-stopped
```

---

## 📊 Step 13: Monitoring Dashboard

### **13.1 Install Portainer**
```bash
# Create Portainer volume
docker volume create portainer_data

# Run Portainer
docker run -d -p 9443:9443 --name portainer --restart=always -v /var/run/docker.sock:/var/run/docker.sock -v portainer_data:/data portainer/portainer-ce:latest
```

Akses Portainer di: https://yourdomain.com:9443

### **13.2 Setup Prometheus & Grafana (Optional)**
```bash
# Create monitoring docker-compose
nano docker-compose.monitoring.yml
```

---

## 🎉 Selamat! Website Anda Live!

### **Quick Commands:**
```bash
# Check services status
docker-compose ps

# View logs
docker-compose logs -f app

# Restart services
docker-compose restart

# Deploy new version
./deploy.sh

# Backup database
./backup.sh

# Monitor system
./monitor.sh
```

### **Important URLs:**
- **Website:** https://yourdomain.com
- **Admin:** https://yourdomain.com/admin
- **API:** https://yourdomain.com/api
- **Portainer:** https://yourdomain.com:9443

### **Maintenance Schedule:**
- **Daily:** Check logs and monitoring
- **Weekly:** Update packages and containers
- **Monthly:** Review security and performance
- **Quarterly:** Full backup and disaster recovery test

### **Need Help?**
- **Documentation:** https://docs.sertifikasi.arofahajj.com
- **Support:** support@sertifikasi.arofahajj.com
- **WhatsApp:** +62 812-3456-7890
- **Emergency:** emergency@sertifikasi.arofahajj.com

---

**💡 Pro Tips:**
1. Monitor resource usage regularly
2. Set up alerts for critical issues
3. Keep backups in multiple locations
4. Test disaster recovery procedures
5. Regular security audits
6. Performance testing and optimization
7. Update dependencies regularly
8. Monitor SSL certificate expiration

**🔥 Your Sertification Platform is Now Live! 🚀**