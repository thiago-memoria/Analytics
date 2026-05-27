'use client'

import { Bell } from 'lucide-react'
import { cn } from '@/lib/utils'

export type DashboardView = 'professor' | 'coordenador' | 'diretor' | 'pai'

const TABS: { key: DashboardView; label: string }[] = [
  { key: 'professor', label: 'Professor' },
  { key: 'coordenador', label: 'Coordenador' },
  { key: 'diretor', label: 'Diretor' },
  { key: 'pai', label: 'Pai' },
]

interface HeaderProps {
  activeTab: DashboardView
  onTabChange: (tab: DashboardView) => void
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="bg-surface-bright border-b border-outline-variant fixed top-0 right-0 w-[calc(100%-64px)] z-40 flex flex-col">
      {/* Row 1: título + usuário */}
      <div className="flex justify-between items-center h-16 px-6">
        <h1 className="text-xl font-semibold text-on-surface tracking-tight hidden sm:block">
          Educational Analytics
        </h1>
        <div className="flex items-center gap-6">
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <Bell size={20} strokeWidth={1.5} />
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-outline-variant">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-sm font-semibold text-on-surface">Prof. Carla Mendes</span>
              <span className="text-xs text-on-surface-variant">Portal do Professor</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary-container text-primary font-bold text-sm flex items-center justify-center">
              CM
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: abas de navegação */}
      <div className="flex items-end px-6 h-11 gap-1">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={cn(
              'px-4 h-full text-sm font-medium transition-colors border-b-2 -mb-px',
              activeTab === tab.key
                ? 'text-primary border-primary'
                : 'text-on-surface-variant border-transparent hover:text-on-surface hover:border-outline-variant'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </header>
  )
}
