'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowRight, Shield, Star, Users } from 'lucide-react'
import Link from 'next/link'

interface CategoryCardProps {
  category: {
    id: number
    slug: string
    name: string
    emoji: string
    description: string
    servicesCount: number
    color: string
    icon: string
  }
  index: number
}

const CategoryCard = ({ category, index }: CategoryCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        y: -10,
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
    >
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
    </motion.div>
  )
}

export default CategoryCard