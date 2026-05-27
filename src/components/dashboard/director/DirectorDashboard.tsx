import { DirectorKPIs } from './DirectorKPIs'
import { PerformanceDistribution } from './PerformanceDistribution'
import { AverageByClass } from './AverageByClass'
import { PedagogicalActions } from './PedagogicalActions'
import { ClassesTable } from './ClassesTable'
import {
  mockDirectorKPI,
  mockPerformanceDistribution,
  mockClassPerformances,
  mockPedagogicalActions,
  mockUrgentClasses,
  mockClassDetails,
} from '@/lib/mocks/director'

export function DirectorDashboard() {
  return (
    <>
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-on-surface tracking-tight">Painel Executivo</h2>
        <p className="text-sm text-on-surface-variant mt-1">Visão Geral — Unidade Centro</p>
      </div>

      {/* KPIs */}
      <DirectorKPIs data={mockDirectorKPI} />

      {/* Middle section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <PerformanceDistribution data={mockPerformanceDistribution} />
        <AverageByClass data={mockClassPerformances} />
        <PedagogicalActions actions={mockPedagogicalActions} urgentClasses={mockUrgentClasses} />
      </div>

      {/* Detalhamento de turmas */}
      <ClassesTable classes={mockClassDetails} />
    </>
  )
}
