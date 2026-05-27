'use client'

import { useState, useMemo } from 'react'
import { Search, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ClassDetail, ClassSituation } from '@/types/director'

interface Props {
  classes: ClassDetail[]
}

type FilterTab = 'todas' | ClassSituation

const TABS: { key: FilterTab; label: string }[] = [
  { key: 'todas', label: 'Todas' },
  { key: 'excelente', label: 'Excelente' },
  { key: 'bom', label: 'Boa' },
  { key: 'atencao', label: 'Atenção' },
  { key: 'critico', label: 'Crítico' },
]

const SITUATION_CONFIG: Record<ClassSituation, { label: string; bg: string; text: string }> = {
  excelente: { label: 'Excelente', bg: 'bg-secondary-fixed', text: 'text-on-secondary-fixed' },
  bom: { label: 'Boa', bg: 'bg-primary-fixed', text: 'text-on-primary-fixed' },
  atencao: { label: 'Atenção', bg: 'bg-tertiary-fixed', text: 'text-on-tertiary-fixed' },
  critico: { label: 'Crítico', bg: 'bg-error-container', text: 'text-on-error-container' },
}

function TrendIcon({ trend }: { trend: ClassDetail['trend'] }) {
  if (trend === 'up') return <TrendingUp size={14} className="text-secondary" />
  if (trend === 'down') return <TrendingDown size={14} className="text-error" />
  return <Minus size={14} className="text-on-surface-variant" />
}

export function ClassesTable({ classes }: Props) {
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState<FilterTab>('todas')
  const [page, setPage] = useState(1)
  const perPage = 10

  const tabCounts = useMemo(() => {
    const counts: Record<FilterTab, number> = { todas: classes.length, excelente: 0, bom: 0, atencao: 0, critico: 0 }
    classes.forEach((c) => { counts[c.situation]++ })
    return counts
  }, [classes])

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return classes.filter((c) => {
      const matchSearch = c.name.toLowerCase().includes(q) || c.coordinator.toLowerCase().includes(q)
      const matchTab = activeTab === 'todas' || c.situation === activeTab
      return matchSearch && matchTab
    })
  }, [classes, search, activeTab])

  const paginated = filtered.slice((page - 1) * perPage, page * perPage)
  const totalPages = Math.ceil(filtered.length / perPage)

  function handleTab(tab: FilterTab) {
    setActiveTab(tab)
    setPage(1)
  }

  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_1px_3px_rgba(0,0,0,0.08)] overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-outline-variant">
        <h3 className="text-base font-semibold text-on-surface mb-4">Detalhamento de Turmas</h3>
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          {/* Busca */}
          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input
              type="text"
              placeholder="Buscar turma ou coordenador..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
              className="w-full pl-9 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-sm text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-shadow"
            />
          </div>
          {/* Tabs de filtro */}
          <div className="flex items-center gap-1 flex-wrap">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => handleTab(tab.key)}
                className={cn(
                  'px-3 py-1.5 rounded-md text-xs font-medium transition-colors',
                  activeTab === tab.key
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                )}
              >
                {tab.label} ({tabCounts[tab.key]})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tabela */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[760px] text-left border-collapse">
          <thead className="bg-surface border-b border-outline-variant">
            <tr>
              {['TURMA', 'COORDENADOR', 'TURNO', 'MÉDIA', 'FREQUÊNCIA', 'APROVAÇÃO', 'SITUAÇÃO'].map((col) => (
                <th
                  key={col}
                  className="px-6 py-3 text-xs font-medium text-on-surface-variant uppercase tracking-wider"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-outline-variant">
            {paginated.map((cls) => {
              const sit = SITUATION_CONFIG[cls.situation]
              return (
                <tr key={cls.id} className="h-14 hover:bg-surface transition-colors cursor-pointer">
                  <td className="px-6 py-3">
                    <p className="font-semibold text-on-surface">{cls.name}</p>
                  </td>
                  <td className="px-6 py-3 text-on-surface-variant">{cls.coordinator}</td>
                  <td className="px-6 py-3">
                    <span className="px-2 py-0.5 rounded-md bg-surface-container text-on-surface-variant text-xs font-medium">
                      {cls.shift}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-on-surface">{cls.average.toFixed(1)}</span>
                      <TrendIcon trend={cls.trend} />
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-surface-container-high rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${cls.frequency}%` }}
                        />
                      </div>
                      <span className="text-on-surface-variant text-xs">{cls.frequency}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-surface-container-high rounded-full overflow-hidden">
                        <div
                          className={cn(
                            'h-full rounded-full',
                            cls.approval >= 80 ? 'bg-secondary' : cls.approval >= 60 ? 'bg-tertiary-fixed-dim' : 'bg-error'
                          )}
                          style={{ width: `${cls.approval}%` }}
                        />
                      </div>
                      <span className="text-on-surface-variant text-xs">{cls.approval}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', sit.bg, sit.text)}>
                      {sit.label}
                    </span>
                  </td>
                </tr>
              )
            })}
            {paginated.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-10 text-center text-sm text-on-surface-variant">
                  Nenhuma turma encontrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer paginação */}
      <div className="px-6 py-4 border-t border-outline-variant flex justify-between items-center">
        <span className="text-sm text-on-surface-variant">
          Mostrando{' '}
          <span className="font-medium text-on-surface">
            {filtered.length === 0 ? 0 : (page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)}
          </span>{' '}
          de <span className="font-medium text-on-surface">{filtered.length}</span> turmas
        </span>
        <div className="flex items-center gap-3">
          {page > 1 && (
            <button onClick={() => setPage((p) => p - 1)} className="text-primary text-sm font-medium hover:underline">
              Anterior
            </button>
          )}
          <span className="text-xs text-on-surface-variant">
            {page}/{totalPages || 1}
          </span>
          {page < totalPages && (
            <button onClick={() => setPage((p) => p + 1)} className="text-primary text-sm font-medium hover:underline">
              Próxima
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
