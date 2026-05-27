'use client'

import { ChevronDown, Download } from 'lucide-react'
import { FilterState } from '@/types'
import { mockFilters } from '@/lib/mocks/dashboard'

interface FilterBarProps {
  filters: FilterState
  onFilterChange: (key: keyof FilterState, value: string) => void
}

const FILTER_ITEMS = [
  { key: 'turma' as const, label: 'Turma', optionsKey: 'turmas' as const },
  { key: 'disciplina' as const, label: 'Disciplina', optionsKey: 'disciplinas' as const },
  { key: 'periodo' as const, label: 'Período', optionsKey: 'periodos' as const },
]

export function FilterBar({ filters, onFilterChange }: FilterBarProps) {
  return (
    <div className="bg-surface-container-lowest border-b border-outline-variant fixed top-[108px] right-0 w-[calc(100%-64px)] z-30 flex items-center justify-between px-6 h-16">
      <div className="flex items-center gap-3 flex-wrap">
        {FILTER_ITEMS.map((filter) => (
          <div
            key={filter.key}
            className="relative flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-lg bg-surface-container-lowest hover:bg-surface-container transition-colors"
          >
            <span className="text-sm font-medium text-on-surface-variant">{filter.label}:</span>
            <span className="text-sm font-semibold text-on-surface">{filters[filter.key]}</span>
            <ChevronDown size={15} className="text-on-surface-variant flex-shrink-0" />
            <select
              value={filters[filter.key]}
              onChange={(e) => onFilterChange(filter.key, e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            >
              {mockFilters[filter.optionsKey].map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary text-on-primary text-sm font-medium rounded-lg hover:opacity-90 transition-opacity shadow-sm flex-shrink-0">
        <Download size={16} />
        Exportar
      </button>
    </div>
  )
}
