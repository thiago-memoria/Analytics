'use client'

import { LayoutGrid, Users, ClipboardList, BarChart2, Settings, HelpCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { icon: LayoutGrid, label: 'Dashboard', active: true },
  { icon: Users, label: 'Alunos', active: false },
  { icon: ClipboardList, label: 'Atividades', active: false },
  { icon: BarChart2, label: 'Análises', active: false },
]

const bottomItems = [
  { icon: Settings, label: 'Configurações' },
  { icon: HelpCircle, label: 'Ajuda' },
]

export function Sidebar() {
  return (
    <nav className="bg-surface-container-lowest border-r border-outline-variant fixed left-0 top-0 h-full w-16 z-50 flex flex-col items-center py-4 gap-2">
      <div className="mb-4 mt-2">
        <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-sm">
          EA
        </div>
      </div>
      <div className="flex flex-col gap-1 w-full px-2 flex-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={cn(
              'w-full aspect-square flex flex-col items-center justify-center rounded-lg transition-colors gap-1',
              item.active
                ? 'text-primary bg-surface-container-high'
                : 'text-on-surface-variant hover:bg-surface-container'
            )}
          >
            <item.icon size={20} strokeWidth={item.active ? 2.5 : 1.5} />
            <span className="text-[9px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-1 w-full px-2 pb-4">
        {bottomItems.map((item) => (
          <button
            key={item.label}
            className="w-full aspect-square flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors gap-1"
          >
            <item.icon size={20} strokeWidth={1.5} />
            <span className="text-[9px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
