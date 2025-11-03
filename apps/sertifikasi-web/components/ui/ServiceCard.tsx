'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  FileText, 
  Shield,
  TrendingUp,
  Star,
  ArrowRight,
  Zap
} from 'lucide-react'

interface ServiceCardProps {
  service: {
    id: number
    name: string
    description: string
    price: number
    sla: string
    legalBasis: string
    kbli: string
    difficulty: 'Mudah' | 'Sedang' | 'Sulit'
    popularity: number
    rating: number
  }
  index: number
}

const ServiceCard = ({ service, index }: ServiceCardProps) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Mudah': return 'bg-green-100 text-green-700'
      case 'Sedang': return 'bg-yellow-100 text-yellow-700'
      case 'Sulit': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getPopularityColor = (popularity: number) => {
    if (popularity >= 80) return 'text-red-500'
    if (popularity >= 50) return 'text-yellow-500'
    return 'text-green-500'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        y: -5,
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
    >
      <Card className="h-full bg-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden">
        {/* Status Bar */}
        <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-600" />
        
        {/* Card Header */}
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                {service.name}
              </h3>
              <p className="text-sm text-gray-600 line-clamp-2">
                {service.description}
              </p>
            </div>
            <div className="flex flex-col items-end space-y-2 ml-4">
              <Badge variant="outline" className={getDifficultyColor(service.difficulty)}>
                {service.difficulty}
              </Badge>
              <div className="flex items-center space-x-1">
                <TrendingUp className={`w-4 h-4 ${getPopularityColor(service.popularity)}`} />
                <span className="text-xs text-gray-500">{service.popularity}%</span>
              </div>
            </div>
          </div>
          
          {/* Rating */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(service.rating)
                      ? 'text-yellow-500 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">{service.rating}</span>
          </div>
        </CardHeader>
        
        {/* Card Content */}
        <CardContent className="pt-0">
          {/* Key Info */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="flex items-center space-x-2 text-blue-700">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">SLA</span>
              </div>
              <p className="text-xs text-blue-600 mt-1">{service.sla}</p>
            </div>
            <div className="bg-green-50 rounded-lg p-3">
              <div className="flex items-center space-x-2 text-green-700">
                <Shield className="w-4 h-4" />
                <span className="text-sm font-medium">Legal</span>
              </div>
              <p className="text-xs text-green-600 mt-1">{service.legalBasis}</p>
            </div>
          </div>
          
          {/* KBLI Code */}
          <div className="bg-gray-50 rounded-lg p-3 mb-4">
            <div className="flex items-center space-x-2 text-gray-700">
              <FileText className="w-4 h-4" />
              <span className="text-sm font-medium">KBLI</span>
            </div>
            <p className="text-xs text-gray-600 mt-1">{service.kbli}</p>
          </div>
          
          {/* Price & Action */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-gray-900">
                Rp {service.price.toLocaleString('id-ID')}
              </p>
              <p className="text-xs text-gray-500">Estimasi biaya</p>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="group/btn">
                <Zap className="w-4 h-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
                Ajukan
              </Button>
            </motion.div>
          </div>
        </CardContent>
        
        {/* Hover Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        />
      </Card>
    </motion.div>
  )
}

export default ServiceCard