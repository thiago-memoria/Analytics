'use client'

import { useState, useMemo } from 'react'
import { Search, ChevronUp, ChevronDown, SlidersHorizontal } from 'lucide-react'
import { Student, StudentStatus } from '@/types'
import { getStatusLabel, getStatusColors } from '@/lib/utils/status'
import { cn } from '@/lib/utils'

interface StudentsTableProps {
  students: Student[]
}

type SortKey =
  | 'name'
  | 'progress'
  | 'activitiesDone'
  | 'lastEvaluation'
  | 'planAverage'
  | 'realAverage'
  | 'status'

const STATUS_ORDER: Record<StudentStatus, number> = { critico: 0, atencao: 1, no_prazo: 2 }

export function StudentsTable({ students }: StudentsTableProps) {
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('status')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [page, setPage] = useState(1)
  const perPage = 20

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return students.filter((s) => s.name.toLowerCase().includes(q))
  }, [students, search])

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let cmp = 0
      if (sortKey === 'name') cmp = a.name.localeCompare(b.name)
      else if (sortKey === 'status') cmp = STATUS_ORDER[a.status] - STATUS_ORDER[b.status]
      else cmp = (a[sortKey] as number) - (b[sortKey] as number)
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filtered, sortKey, sortDir])

  const paginated = sorted.slice((page - 1) * perPage, page * perPage)
  const totalPages = Math.ceil(sorted.length / perPage)

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  function SortIcon({ k }: { k: SortKey }) {
    if (sortKey !== k) return <ChevronUp size={12} className="text-outline-variant" />
    return sortDir === 'asc' ? (
      <ChevronUp size={12} className="text-primary" />
    ) : (
      <ChevronDown size={12} className="text-primary" />
    )
  }

  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_1px_3px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col">
      <div className="bg-surface p-6 border-b border-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-on-surface mb-0.5">
            Acompanhamento dos Alunos
          </h3>
          <p className="text-sm text-on-surface-variant">
            {students.length} alunos · 3º Ano A · Matemática
          </p>
        </div>
        <div className="flex gap-3">
          <div className="relative w-full sm:w-64">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
            />
            <input
              type="text"
              placeholder="Buscar aluno..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              className="w-full pl-9 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-sm text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-shadow"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-sm text-on-surface hover:bg-surface-container transition-colors">
            <SlidersHorizontal size={16} />
            Filtrar
          </button>
        </div>
      </div>
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[800px] text-left border-collapse">
          <thead className="bg-surface border-b border-outline-variant">
            <tr>
              {[
                { key: 'name', label: 'Aluno', w: 'w-1/4' },
                { key: 'progress', label: 'Progresso', w: 'w-1/6' },
                { key: 'activitiesDone', label: 'Atividades', w: 'w-1/6' },
                { key: 'lastEvaluation', label: 'Avaliação', w: 'w-1/6' },
                { key: 'planAverage', label: 'Média Plano', w: '' },
                { key: 'realAverage', label: 'Média Real', w: '' },
                { key: 'status', label: 'Status', w: '', right: true },
              ].map((col) => (
                <th
                  key={col.key}
                  onClick={() => toggleSort(col.key as SortKey)}
                  className={cn(
                    'px-6 py-3 text-xs font-medium text-on-surface-variant uppercase tracking-wider cursor-pointer select-none hover:text-on-surface transition-colors',
                    col.w,
                    col.right && 'text-right'
                  )}
                >
                  <div className={cn('flex items-center gap-1', col.right && 'justify-end')}>
                    {col.label}
                    <SortIcon k={col.key as SortKey} />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-sm text-on-surface divide-y divide-outline-variant">
            {paginated.map((student) => {
              const statusColors = getStatusColors(student.status)
              return (
                <tr
                  key={student.id}
                  className="h-14 hover:bg-surface transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0',
                          student.status === 'critico'
                            ? 'bg-error-container text-error'
                            : student.status === 'atencao'
                              ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                              : 'bg-secondary-container text-on-secondary-container'
                        )}
                      >
                        {student.initials}
                      </div>
                      <span className="font-medium group-hover:text-primary transition-colors">
                        {student.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-surface-variant rounded-full overflow-hidden">
                        <div
                          className={cn(
                            'h-full rounded-full',
                            student.status === 'critico'
                              ? 'bg-error'
                              : student.status === 'atencao'
                                ? 'bg-tertiary-fixed-dim'
                                : 'bg-secondary'
                          )}
                          style={{ width: `${student.progress}%` }}
                        />
                      </div>
                      <span
                        className={cn(
                          'font-medium w-9 text-right text-xs',
                          student.status === 'critico'
                            ? 'text-error'
                            : student.status === 'atencao'
                              ? 'text-tertiary-container'
                              : 'text-secondary'
                        )}
                      >
                        {student.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-on-surface-variant">
                    {student.activitiesDone}/{student.activitiesTotal}
                  </td>
                  <td className="px-4 py-3 text-on-surface-variant">
                    {student.lastEvaluation.toFixed(1)}
                  </td>
                  <td className="px-4 py-3 text-on-surface-variant">
                    {student.planAverage.toFixed(1)}
                  </td>
                  <td
                    className={cn(
                      'px-4 py-3 font-medium',
                      student.status === 'critico'
                        ? 'text-error'
                        : student.status === 'atencao'
                          ? 'text-tertiary-container'
                          : 'text-secondary'
                    )}
                  >
                    {student.realAverage.toFixed(1)}
                  </td>
                  <td className="px-6 py-3 text-right">
                    <span
                      className={cn(
                        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                        statusColors.bg,
                        statusColors.text
                      )}
                    >
                      {getStatusLabel(student.status)}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div className="bg-surface p-4 border-t border-outline-variant flex justify-between items-center">
        <span className="text-sm text-on-surface-variant">
          Exibindo{' '}
          <span className="font-medium text-on-surface">
            {(page - 1) * perPage + 1}–{Math.min(page * perPage, sorted.length)}
          </span>{' '}
          de <span className="font-medium text-on-surface">{sorted.length}</span> alunos
        </span>
        <div className="flex items-center gap-2">
          {page > 1 && (
            <button
              onClick={() => setPage((p) => p - 1)}
              className="text-primary text-sm font-medium hover:underline"
            >
              Anterior
            </button>
          )}
          {page < totalPages && (
            <button
              onClick={() => setPage((p) => p + 1)}
              className="text-primary text-sm font-medium hover:underline flex items-center gap-1"
            >
              Ver mais
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
