'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { 
  Home,
  FileText,
  Search,
  User,
  Settings,
  LogOut,
  ChevronDown,
  ChevronRight,
  Shield,
  Award,
  Clock,
  CheckCircle,
  AlertCircle,
  BarChart3,
  Bell,
  HelpCircle,
  FolderOpen,
  FileCheck,
  Upload,
  Download,
  Users,
  Building,
  Globe,
  Zap
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'

interface SidebarItem {
  title: string
  href?: string
  icon: any
  badge?: string
  children?: SidebarItem[]
}

const sidebarItems: SidebarItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: Home,
  },
  {
    title: 'Pengajuan Saya',
    icon: FileText,
    children: [
      {
        title: 'Ajukan Baru',
        href: '/wizard',
        icon: Upload,
        badge: 'Baru'
      },
      {
        title: 'Draft',
        href: '/dashboard/drafts',
        icon: FileText,
        badge: '3'
      },
      {
        title: 'Dalam Proses',
        href: '/dashboard/in-progress',
        icon: Clock,
        badge: '5'
      },
      {
        title: 'Selesai',
        href: '/dashboard/completed',
        icon: CheckCircle,
        badge: '12'
      },
    ]
  },
  {
    title: 'Sertifikasi',
    icon: Shield,
    children: [
      {
        title: 'Semua Kategori',
        href: '/kategori',
        icon: FolderOpen
      },
      {
        title: 'Religi & Ibadah',
        href: '/kategori/religi-ibadah',
        icon: Globe
      },
      {
        title: 'Pariwisata',
        href: '/kategori/pariwisata-travel',
        icon: Building
      },
      {
        title: 'Konstruksi',
        href: '/kategori/konstruksi-properti',
        icon: Building
      },
    ]
  },
  {
    title: 'Registry',
    href: '/registry',
    icon: Search,
  },
  {
    title: 'Analytics',
    href: '/dashboard/analytics',
    icon: BarChart3,
  },
  {
    title: 'Notifikasi',
    href: '/dashboard/notifications',
    icon: Bell,
    badge: '8'
  },
  {
    title: 'Bantuan',
    href: '/help',
    icon: HelpCircle,
  },
]

const Sidebar = () => {
  const pathname = usePathname()
  const [openItems, setOpenItems] = useState<string[]>(['Pengajuan Saya', 'Sertifikasi'])

  const toggleItem = (title: string) => {
    setOpenItems(prev => 
      prev.includes(title) 
        ? prev.filter(item => item !== title)
        : [...prev, title]
    )
  }

  const isActive = (href: string) => {
    if (href === '/') return pathname === href
    return pathname.startsWith(href)
  }

  return (
    <motion.aside
      className="w-64 bg-white border-r border-gray-200 h-screen sticky top-0 overflow-y-auto"
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="p-6">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center space-x-3 mb-8">
          <motion.div
            className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <Shield className="w-6 h-6 text-white" />
          </motion.div>
          <div>
            <h2 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Dashboard
            </h2>
            <p className="text-xs text-gray-500">Sertifikasi.Arofahajj</p>
          </div>
        </Link>

        {/* User Info */}
        <motion.div
          className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 mb-6 border border-blue-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm">Ahmad Wijaya</p>
              <p className="text-xs text-gray-500">Premium Member</p>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-700">
              <Zap className="w-3 h-3 mr-1" />
              Pro
            </Badge>
          </div>
        </motion.div>

        {/* Navigation */}
        <nav className="space-y-2">
          {sidebarItems.map((item, index) => {
            const Icon = item.icon
            const isOpen = openItems.includes(item.title)
            const hasChildren = item.children && item.children.length > 0

            return (
              <div key={item.title}>
                {hasChildren ? (
                  <Collapsible open={isOpen} onOpenChange={() => toggleItem(item.title)}>
                    <CollapsibleTrigger asChild>
                      <motion.div
                        className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                          isActive(item.href || '') 
                            ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600' 
                            : 'hover:bg-gray-50 text-gray-700'
                        }`}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className="w-5 h-5" />
                          <span className="font-medium">{item.title}</span>
                        </div>
                        <motion.div
                          animate={{ rotate: isOpen ? 90 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronRight className="w-4 h-4" />
                        </motion.div>
                      </motion.div>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <motion.div
                        className="ml-4 mt-2 space-y-1"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.3 }}
                      >
                        {item.children?.map((child, childIndex) => {
                          const ChildIcon = child.icon
                          return (
                            <motion.div
                              key={child.title}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: childIndex * 0.05 }}
                            >
                              <Link
                                href={child.href || '#'}
                                className={`flex items-center justify-between p-2 rounded-lg transition-colors ${
                                  isActive(child.href || '')
                                    ? 'bg-blue-50 text-blue-600'
                                    : 'hover:bg-gray-50 text-gray-600'
                                }`}
                              >
                                <div className="flex items-center space-x-3">
                                  <ChildIcon className="w-4 h-4" />
                                  <span className="text-sm">{child.title}</span>
                                </div>
                                {child.badge && (
                                  <Badge variant="secondary" className="text-xs">
                                    {child.badge}
                                  </Badge>
                                )}
                              </Link>
                            </motion.div>
                          )
                        })}
                      </motion.div>
                    </CollapsibleContent>
                  </Collapsible>
                ) : (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href || '#'}
                      className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                        isActive(item.href || '')
                          ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600'
                          : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{item.title}</span>
                      </div>
                      {item.badge && (
                        <Badge variant="secondary" className="text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </motion.div>
                )}
              </div>
            )
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="mt-8 pt-8 border-t border-gray-200 space-y-2">
          <Link href="/settings">
            <Button variant="ghost" className="w-full justify-start">
              <Settings className="w-4 h-4 mr-3" />
              Pengaturan
            </Button>
          </Link>
          <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50">
            <LogOut className="w-4 h-4 mr-3" />
            Keluar
          </Button>
        </div>
      </div>
    </motion.aside>
  )
}

export default Sidebar