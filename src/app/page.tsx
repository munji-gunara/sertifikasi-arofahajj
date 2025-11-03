'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'

// ✨ FX mewah (sudah kamu simpan terpisah)
import ScrollProgress from '@/components/fx/ScrollProgress'
import CountUp from '@/components/fx/CountUp'
import TiltCard from '@/components/fx/TiltCard'
import Spotlight from '@/components/fx/Spotlight'
import Orbs from '@/components/fx/Orbs'

import { 
  Search,
  Shield,
  Award,
  Clock,
  Users,
  Globe,
  Target,
  Star,
  ArrowRight,
  Zap,
  ChevronDown
} from 'lucide-react'

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Kategori (contoh)
  const categories = [
    {
      id: 1,
      slug: 'religi-ibadah',
      name: 'Religi & Ibadah',
      emoji: '🕌',
      description: 'Penyelenggaraan Haji, Umrah, dan Bimbingan Ibadah dengan sertifikasi resmi dari Kemenag RI',
      servicesCount: 40,
      color: 'from-green-400 to-blue-600',
    },
    {
      id: 2,
      slug: 'pariwisata-travel',
      name: 'Pariwisata & Travel',
      emoji: '🌴',
      description: 'Biro Perjalanan Wisata, Tour Leader, dan Pemandu Wisata berlisensi Kemenparekraf',
      servicesCount: 35,
      color: 'from-blue-400 to-purple-600',
    },
    {
      id: 3,
      slug: 'transportasi-logistik',
      name: 'Transportasi & Logistik',
      emoji: '🚛',
      description: 'Izin angkutan darat, laut, udara, dan jasa logistik dengan standar internasional',
      servicesCount: 48,
      color: 'from-purple-400 to-pink-600',
    },
    {
      id: 4,
      slug: 'konstruksi-properti',
      name: 'Konstruksi & Properti',
      emoji: '🏗️',
      description: 'IUJK, Sertifikasi Kontraktor, dan Perizinan Bangunan dengan sistem terintegrasi',
      servicesCount: 52,
      color: 'from-orange-400 to-red-600',
    },
    {
      id: 5,
      slug: 'pendidikan-pelatihan',
      name: 'Pendidikan & Pelatihan',
      emoji: '📚',
      description: 'LPK, Lembaga Kursus, dan Sertifikasi Profesi dengan akreditasi nasional',
      servicesCount: 38,
      color: 'from-cyan-400 to-blue-600',
    },
    {
      id: 6,
      slug: 'kesehatan-farmasi',
      name: 'Kesehatan & Farmasi',
      emoji: '🏥',
      description: 'Izin Rumah Sakit, Klinik, Apotek, dan Sertifikasi Tenaga Medis terpercaya',
      servicesCount: 45,
      color: 'from-red-400 to-pink-600',
    }
  ]

  // Statistik
  const stats = [
    {
      title: 'Kategori Tersedia',
      value: '25+',
      description: 'Lengkap mencakup seluruh sektor',
      icon: Globe,
      color: 'text-blue-600',
      trend: { value: 8, isPositive: true }
    },
    {
      title: 'Layanan Sertifikasi',
      value: '1,200+',
      description: 'Terlengkap di Indonesia',
      icon: Shield,
      color: 'text-green-600',
      trend: { value: 15, isPositive: true }
    },
    {
      title: 'Client Puas',
      value: '98%',
      description: 'Tingkat kepuasan pelanggan',
      icon: Users,
      color: 'text-purple-600',
      trend: { value: 3, isPositive: true }
    },
    {
      title: 'KBLI Coverage',
      value: '99.2%',
      description: 'Cakupan KBLI 2025',
      icon: Target,
      color: 'text-orange-600',
      trend: { value: 2, isPositive: true }
    }
  ]

  // Keunggulan
  const features = [
    {
      icon: Clock,
      title: 'Proses Cepat',
      description: 'SLA 14+7 hari dengan workflow otomatis dan monitoring real-time',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Shield,
      title: 'Sertifikat Terpercaya',
      description: 'Terintegrasi dengan blockchain dan dapat diverifikasi secara publik',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: Users,
      title: 'SSO MUHDIN',
      description: 'Single sign-on terintegrasi dengan ekosistem asosiasi profesional',
      color: 'from-purple-500 to-pink-600'
    }
  ]

  // Testimoni
  const testimonials = [
    {
      name: 'Ahmad Wijaya',
      role: 'Direktur PT. Haji Utama',
      content: 'Proses sertifikasi PPIU menjadi sangat mudah dan cepat. Tim support sangat profesional.',
      rating: 5,
      avatar: '👨‍💼'
    },
    {
      name: 'Siti Nurhaliza',
      role: 'Manager Travel Umrah',
      content: 'Platform terbaik untuk kebutuhan sertifikasi travel religi. Sangat recommended!',
      rating: 5,
      avatar: '👩‍💼'
    },
    {
      name: 'Budi Santoso',
      role: 'Kontraktor Grade 1',
      content: 'IUJK dan sertifikasi kontraktor selesai dalam waktu 2 minggu. Luar biasa!',
      rating: 5,
      avatar: '👷‍♂️'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-white">
      {/* Progress bar scroll global */}
      <ScrollProgress />

      {/* Navigation Header */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
            : 'bg-white/80 backdrop-blur-sm'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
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
                <p className="text-xs text-gray-500 hidden sm:block">Portal Perizinan Terpercaya</p>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {['Beranda', 'Kategori', 'Wizard', 'Registry'].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={item === 'Beranda' ? '/' : `/${item.toLowerCase()}`}
                    className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* CTA Button */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/wizard">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  <Zap className="w-4 h-4 mr-2" />
                  Mulai Wizard
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.header>
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20">
        {/* Glow orbs & spotlight premium */}
        <Orbs />
        <Spotlight />

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5 -z-10">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}
          />
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2">
                Portal Sertifikasi Terlengkap di Indonesia
              </Badge>
              
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Sertifikasi Terpercaya,
                <br />
                <span className="text-4xl md:text-5xl">Bisnis Berkembang</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Platform sertifikasi nomor 1 dengan coverage 99.2% KBLI 2025. 
                25 kategori, 100 subkategori, dan 1,200+ layanan terintegrasi.
              </p>
            </motion.div>
            
            {/* Search Bar */}
            <motion.div
              className="max-w-2xl mx-auto mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Cari sertifikasi, KBLI, atau layanan yang Anda butuhkan..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-24 h-14 text-lg border-2 border-gray-200 focus:border-blue-500 rounded-full shadow-lg"
                />
                <Button className="absolute right-2 top-1/2 -translate-y-1/2 h-10 px-6 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Cari
                </Button>
              </div>
              
              {/* Popular Searches */}
              <div className="flex items-center justify-center space-x-2 mt-4">
                <span className="text-sm text-gray-500">Populer:</span>
                {['PPIU', 'SIUP', 'IUJK', 'Halal MUI'].map((term) => (
                  <Badge key={term} variant="outline" className="cursor-pointer hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300">
                    {term}
                  </Badge>
                ))}
              </div>
            </motion.div>
            
            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link href="/wizard">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-3 rounded-full">
                  <Zap className="w-5 h-5 mr-2" />
                  Mulai Wizard Sertifikasi
                </Button>
              </Link>
              <Link href="/kategori">
                <Button size="lg" variant="outline" className="text-lg px-8 py-3 rounded-full border-2">
                  Jelajahi Kategori
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-6 h-6 text-gray-400" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.5, delay: index * 0.1, type: "spring", stiffness: 100 }}
              >
                <TiltCard className="relative">
                  <Card className="relative overflow-hidden bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
                    {/* Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br opacity-5 ${stat.color.replace('text-', 'bg-').replace('600', '100')}`} />
                    
                    {/* Content */}
                    <CardContent className="relative p-6">
                      <div className="flex items-center justify-between mb-4">
                        <motion.div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color.replace('text-', 'bg-').replace('600', '100')}`}
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                        >
                          <stat.icon className={`w-6 h-6 ${stat.color}`} />
                        </motion.div>
                        
                        {stat.trend && (
                          <motion.div
                            className={cn(
                              "flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium",
                              stat.trend.isPositive 
                                ? "bg-green-100 text-green-700" 
                                : "bg-red-100 text-red-700"
                            )}
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 + 0.3 }}
                          >
                            <span>{stat.trend.isPositive ? '↑' : '↓'}</span>
                            <span>{Math.abs(stat.trend.value)}%</span>
                          </motion.div>
                        )}
                      </div>
                      
                      <div className="space-y-1">
                        <h3 className="text-3xl font-bold text-gray-900">
                          {(() => {
                            const raw = stat.value.replace(/[+,%]/g, '')
                            const num = parseFloat(raw)
                            const hasPlus = stat.value.includes('+')
                            const hasPercent = stat.value.includes('%')
                            const decimals = stat.value.includes('.') ? 1 : 0
                            return (
                              <>
                                <CountUp endValue={num} decimals={decimals} />
                                {hasPlus ? '+' : ''}{hasPercent ? '%' : ''}
                              </>
                            )
                          })()}
                        </h3>
                        <p className="text-sm font-medium text-gray-700">
                          {stat.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          {stat.description}
                        </p>
                      </div>
                      
                      {/* Animated Bar */}
                      <motion.div
                        className={cn(
                          "absolute bottom-0 left-0 h-1",
                          stat.color.replace('text-', 'bg-')
                        )}
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
                      />
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-blue-100 text-blue-700">
              25 Kategori Lengkap
            </Badge>
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Temukan Sertifikasi yang Anda Butuhkan
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dari perizinan usaha hingga sertifikasi profesi, semua tersedia dalam satu platform terintegrasi
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.5, delay: index * 0.1, type: "spring", stiffness: 100 }}
              >
                <TiltCard className="h-full">
                  <Card className="h-full bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group overflow-hidden">
                    {/* Gradient Border Effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                    
                    {/* Card Content */}
                    <div className="relative h-full">
                      {/* Header */}
                      <CardHeader className="pb-4">
                        <motion.div
                          className="flex items-center justify-between mb-4"
                          initial={{ rotate: 0 }}
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                            <span className="text-3xl">{category.emoji}</span>
                          </div>
                          <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                            {category.servicesCount} Layanan
                          </Badge>
                        </motion.div>
                        
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                          {category.name}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-3">
                          {category.description}
                        </p>
                      </CardHeader>
                      
                      {/* Content */}
                      <CardContent className="pt-0">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 text-yellow-500" />
                              <span>4.9</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="w-4 h-4 text-blue-500" />
                              <span>2.3k</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Shield className="w-4 h-4 text-green-500" />
                              <span>Tersertifikasi</span>
                            </div>
                          </div>
                        </div>
                        
                        <Link href={`/kategori/${category.slug}`}>
                          <Button className="w-full group/btn">
                            <span className="mr-2">Jelajahi</span>
                            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </CardContent>
                    </div>
                    
                    {/* Hover Effect Overlay */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    />
                  </Card>
                </TiltCard>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link href="/kategori">
              <Button size="lg" variant="outline" className="px-8 py-3 rounded-full border-2">
                Lihat Semua 25 Kategori
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-purple-100 text-purple-700">
              <Award className="w-4 h-4 mr-2" />
              Keunggulan Platform
            </Badge>
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Mengapa Memilih Kami?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Platform sertifikasi modern dengan teknologi terkini dan proses yang transparan
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <TiltCard>
                  <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
                    <CardContent className="p-8">
                      <motion.div
                        className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <feature.icon className="w-8 h-8 text-white" />
                      </motion.div>
                      <h3 className="text-2xl font-bold mb-4 text-gray-900">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-green-100 text-green-700">
              <Star className="w-4 h-4 mr-2" />
              Testimoni Client
            </Badge>
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Apa Kata Mereka?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ribuan client telah mempercayakan sertifikasi mereka kepada kami
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <TiltCard>
                  <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
                    <CardContent className="p-8">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl mr-4">
                          {testimonial.avatar}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                          <p className="text-sm text-gray-600">{testimonial.role}</p>
                        </div>
                      </div>
                      <div className="flex mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-600 italic">
                        "{testimonial.content}"
                      </p>
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-6"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            >
              <Shield className="w-10 h-10 text-white" />
            </motion.div>
            
            <h2 className="text-4xl font-bold mb-4 text-white">
              Siap Memulai Sertifikasi Anda?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Bergabunglah dengan 10,000+ perusahaan yang telah mempercayakan sertifikasi kepada kami
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/wizard">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3 rounded-full">
                  <Zap className="w-5 h-5 mr-2" />
                  Mulai Sekarang
                </Button>
              </Link>
              <Link href="/help">
                <Button size="lg" variant="outline" className="text-lg px-8 py-3 rounded-full border-2 border-white text-white hover:bg-white hover:text-blue-600">
                  Pelajari Lebih Lanjut
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Sertifikasi.Arofahajj</h3>
                  <p className="text-sm text-gray-400">Portal Perizinan Terpercaya</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Platform sertifikasi terlengkap di Indonesia dengan coverage 99.2% KBLI 2025.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/kategori" className="hover:text-white transition-colors">Semua Kategori</Link></li>
                <li><Link href="/wizard" className="hover:text-white transition-colors">Wizard Sertifikasi</Link></li>
                <li><Link href="/registry" className="hover:text-white transition-colors">Registry</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Bantuan</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/help" className="hover:text-white transition-colors">FAQ</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Kontak</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>+62 21 1234 5678</li>
                <li>info@sertifikasi.arofahajj.com</li>
                <li>Jakarta, Indonesia</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} Sertifikasi.Arofahajj. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
