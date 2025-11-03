'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  title: string
  value: string
  description: string
  icon: LucideIcon
  color: string
  trend?: {
    value: number
    isPositive: boolean
  }
  index: number
}

const StatCard = ({ title, value, description, icon: Icon, color, trend, index }: StatCardProps) => {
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
    >
      <Card className="relative overflow-hidden bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
        {/* Background Gradient */}
        <div className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-5",
          color
        )} />
        
        {/* Content */}
        <CardContent className="relative p-6">
          <div className="flex items-center justify-between mb-4">
            <motion.div
              className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center",
                color.replace('text-', 'bg-').replace('600', '100')
              )}
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <Icon className={cn("w-6 h-6", color)} />
            </motion.div>
            
            {trend && (
              <motion.div
                className={cn(
                  "flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium",
                  trend.isPositive 
                    ? "bg-green-100 text-green-700" 
                    : "bg-red-100 text-red-700"
                )}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                <span>{trend.isPositive ? '↑' : '↓'}</span>
                <span>{Math.abs(trend.value)}%</span>
              </motion.div>
            )}
          </div>
          
          <div className="space-y-1">
            <h3 className="text-3xl font-bold text-gray-900">
              {value}
            </h3>
            <p className="text-sm font-medium text-gray-700">
              {title}
            </p>
            <p className="text-xs text-gray-500">
              {description}
            </p>
          </div>
          
          {/* Animated Bar */}
          <motion.div
            className={cn(
              "absolute bottom-0 left-0 h-1",
              color.replace('text-', 'bg-')
            )}
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
          />
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default StatCard