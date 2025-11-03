'use client'

import { motion } from 'framer-motion'
import { useState, useMemo } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import CategoryCard from '@/components/ui/CategoryCard'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Breadcrumb from '@/components/layout/Breadcrumb'
import { 
  Search,
  Filter,
  Grid3X3,
  List,
  SortAsc,
  SortDesc,
  Shield,
  Globe,
  Target,
  Star,
  Users,
  TrendingUp
} from 'lucide-react'

const KategoriPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState<'name' | 'services' | 'popularity'>('name')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
  const [selectedFilter, setSelectedFilter] = useState<string>('all')

  // Mock data untuk semua kategori
  const allCategories = [
    {
      id: 1,
      slug: 'religi-ibadah',
      name: 'Religi & Ibadah',
      emoji: '🕌',
      description: 'Penyelenggaraan Haji, Umrah, dan Bimbingan Ibadah dengan sertifikasi resmi dari Kemenag RI',
      servicesCount: 40,
      color: 'from-green-400 to-blue-600',
      icon: 'mosque',
      popularity: 95,
      rating: 4.9,
      category: 'core'
    },
    {
      id: 2,
      slug: 'pariwisata-travel',
      name: 'Pariwisata & Travel',
      emoji: '🌴',
      description: 'Biro Perjalanan Wisata, Tour Leader, dan Pemandu Wisata berlisensi Kemenparekraf',
      servicesCount: 35,
      color: 'from-blue-400 to-purple-600',
      icon: 'plane',
      popularity: 88,
      rating: 4.8,
      category: 'core'
    },
    {
      id: 3,
      slug: 'transportasi-logistik',
      name: 'Transportasi & Logistik',
      emoji: '🚛',
      description: 'Izin angkutan darat, laut, udara, dan jasa logistik dengan standar internasional',
      servicesCount: 48,
      color: 'from-purple-400 to-pink-600',
      icon: 'truck',
      popularity: 82,
      rating: 4.7,
      category: 'core'
    },
    {
      id: 4,
      slug: 'konstruksi-properti',
      name: 'Konstruksi & Properti',
      emoji: '🏗️',
      description: 'IUJK, Sertifikasi Kontraktor, dan Perizinan Bangunan dengan sistem terintegrasi',
      servicesCount: 52,
      color: 'from-orange-400 to-red-600',
      icon: 'building',
      popularity: 90,
      rating: 4.8,
      category: 'core'
    },
    {
      id: 5,
      slug: 'pendidikan-pelatihan',
      name: 'Pendidikan & Pelatihan',
      emoji: '📚',
      description: 'LPK, Lembaga Kursus, dan Sertifikasi Profesi dengan akreditasi nasional',
      servicesCount: 38,
      color: 'from-cyan-400 to-blue-600',
      icon: 'graduation-cap',
      popularity: 75,
      rating: 4.6,
      category: 'core'
    },
    {
      id: 6,
      slug: 'kesehatan-farmasi',
      name: 'Kesehatan & Farmasi',
      emoji: '🏥',
      description: 'Izin Rumah Sakit, Klinik, Apotek, dan Sertifikasi Tenaga Medis terpercaya',
      servicesCount: 45,
      color: 'from-red-400 to-pink-600',
      icon: 'hospital',
      popularity: 92,
      rating: 4.9,
      category: 'core'
    },
    {
      id: 7,
      slug: 'teknologi-digital',
      name: 'Teknologi & Digital',
      emoji: '💻',
      description: 'PSE, Fintech, dan Sertifikasi Teknologi Informasi dengan standar global',
      servicesCount: 42,
      color: 'from-indigo-400 to-purple-600',
      icon: 'laptop',
      popularity: 85,
      rating: 4.7,
      category: 'specialized'
    },
    {
      id: 8,
      slug: 'perdagangan-umkm',
      name: 'Perdagangan & UMKM',
      emoji: '🏪',
      description: 'SIUP, Halal MUI, dan Sertifikasi Produk untuk UMKM dan perusahaan dagang',
      servicesCount: 36,
      color: 'from-yellow-400 to-orange-600',
      icon: 'store',
      popularity: 78,
      rating: 4.5,
      category: 'core'
    },
    {
      id: 9,
      slug: 'industri-manufaktur',
      name: 'Industri & Manufaktur',
      emoji: '🏭',
      description: 'IUI, ISO, dan Sertifikasi Industri dengan standar nasional dan internasional',
      servicesCount: 44,
      color: 'from-gray-400 to-gray-600',
      icon: 'factory',
      popularity: 80,
      rating: 4.6,
      category: 'specialized'
    },
    {
      id: 10,
      slug: 'lingkungan-sustainability',
      name: 'Lingkungan & Sustainability',
      emoji: '🌿',
      description: 'AMDAL, ISO 14001, dan Sertifikasi Lingkungan untuk keberlanjutan bisnis',
      servicesCount: 28,
      color: 'from-green-400 to-emerald-600',
      icon: 'leaf',
      popularity: 70,
      rating: 4.4,
      category: 'specialized'
    }
  ]

  // Filter options
  const filterOptions = [
    { value: 'all', label: 'Semua Kategori', count: 25 },
    { value: 'core', label: 'Core Business', count: 15 },
    { value: 'specialized', label: 'Specialized', count: 10 },
  ]

  // Filter and sort categories
  const filteredAndSortedCategories = useMemo(() => {
    let filtered = allCategories.filter(category =>
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.description.toLowerCase().includes(searchQuery.toLowerCase())
    )

    if (selectedFilter !== 'all') {
      filtered = filtered.filter(category => category.category === selectedFilter)
    }

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name)
          break
        case 'services':
          comparison = a.servicesCount - b.servicesCount
          break
        case 'popularity':
          comparison = a.popularity - b.popularity
          break
      }
      return sortOrder === 'asc' ? comparison : -comparison
    })

    return filtered
  }, [searchQuery, selectedFilter, sortBy, sortOrder])

  const breadcrumbItems = [
    { label: 'Kategori' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <Breadcrumb items={breadcrumbItems} />
        
        {/* Hero Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 bg-blue-100 text-blue-700">
            <Target className="w-4 h-4 mr-2" />
            25 Kategori Lengkap
          </Badge>
          <h1 className="text-4xl font-bold mb-4 text-gray-900">
            Jelajahi Semua Kategori Sertifikasi
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Temukan sertifikasi yang tepat untuk bisnis Anda dari 25 kategori lengkap dengan coverage 99.2% KBLI 2025
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-white border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Globe className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">25</p>
                  <p className="text-sm text-gray-600">Kategori</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">100</p>
                  <p className="text-sm text-gray-600">Subkategori</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">1,200+</p>
                  <p className="text-sm text-gray-600">Layanan</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">99.2%</p>
                  <p className="text-sm text-gray-600">KBLI Coverage</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          className="bg-white rounded-xl shadow-md p-6 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Cari kategori atau deskripsi..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
            </div>
            
            {/* Filter */}
            <div className="flex gap-2">
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {filterOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label} ({option.count})
                  </option>
                ))}
              </select>
              
              {/* Sort */}
              <select
                value={`${sortBy}-${sortOrder}`}
                onChange={(e) => {
                  const [sort, order] = e.target.value.split('-')
                  setSortBy(sort as any)
                  setSortOrder(order as any)
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="name-asc">Nama (A-Z)</option>
                <option value="name-desc">Nama (Z-A)</option>
                <option value="services-desc">Layanan Terbanyak</option>
                <option value="services-asc">Layanan Tersedikit</option>
                <option value="popularity-desc">Populer</option>
              </select>
              
              {/* View Mode */}
              <div className="flex border border-gray-300 rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Categories Grid/List */}
        <div className="mb-8">
          {filteredAndSortedCategories.length === 0 ? (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Tidak ada kategori ditemukan
              </h3>
              <p className="text-gray-600">
                Coba ubah kata kunci pencarian atau filter yang digunakan
              </p>
            </motion.div>
          ) : (
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
            }>
              {filteredAndSortedCategories.map((category, index) => (
                viewMode === 'grid' ? (
                  <CategoryCard key={category.id} category={category} index={index} />
                ) : (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="bg-white border-0 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-4">
                          <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center text-2xl`}>
                            {category.emoji}
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-900 mb-1">
                              {category.name}
                            </h3>
                            <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                              {category.description}
                            </p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>{category.servicesCount} layanan</span>
                              <div className="flex items-center space-x-1">
                                <Star className="w-4 h-4 text-yellow-500" />
                                <span>{category.rating}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <TrendingUp className="w-4 h-4 text-green-500" />
                                <span>{category.popularity}%</span>
                              </div>
                            </div>
                          </div>
                          <Button variant="outline">
                            Lihat Detail
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              ))}
            </div>
          )}
        </div>

        {/* Load More */}
        {filteredAndSortedCategories.length > 9 && (
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button variant="outline" size="lg" className="px-8">
              Muat Lebih Banyak
            </Button>
          </motion.div>
        )}
      </div>
      
      <Footer />
    </div>
  )
}

export default KategoriPage