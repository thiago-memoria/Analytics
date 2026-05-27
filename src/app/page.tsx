'use client'

import { useState } from 'react'
import { DirectorDashboard } from '@/components/dashboard/director/DirectorDashboard'
import { TrendingUp, CheckSquare, GraduationCap, Target, AlertTriangle } from 'lucide-react'
import { Sidebar } from '@/components/layout/Sidebar'
import { Header, DashboardView } from '@/components/layout/Header'
import { FilterBar } from '@/components/layout/FilterBar'
import { KPICard } from '@/components/dashboard/KPICard'
import { StudyPlanProgress } from '@/components/dashboard/StudyPlanProgress'
import { CorrelationChart } from '@/components/dashboard/CorrelationChart'
import { ActivitySummary } from '@/components/dashboard/ActivitySummary'
import { StudentsTable } from '@/components/dashboard/StudentsTable'
import { AttentionList } from '@/components/dashboard/AttentionList'
import { InsightsList } from '@/components/dashboard/InsightsList'
import {
  mockKPI,
  mockStages,
  mockActivitySummary,
  mockCorrelationPoints,
  mockInsights,
} from '@/lib/mocks/dashboard'
import { mockStudents } from '@/lib/mocks/students'
import { FilterState } from '@/types'

const DEFAULT_FILTERS: FilterState = {
  turma: '3º Ano A',
  disciplina: 'Matemática',
  periodo: '2º Bimestre',
  plano: 'Plano 2026 - Mat',
}

const VIEW_LABELS: Record<DashboardView, string> = {
  professor: 'Professor',
  coordenador: 'Coordenador',
  diretor: 'Diretor',
  pai: 'Pai / Responsável',
}

export default function DashboardPage() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS)
  const [activeTab, setActiveTab] = useState<DashboardView>('professor')

  function handleFilterChange(key: keyof FilterState, value: string) {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <div className="flex-1 ml-16 flex flex-col min-w-0">
        <Header activeTab={activeTab} onTabChange={setActiveTab} />
        <FilterBar filters={filters} onFilterChange={handleFilterChange} />

        {/* mt = 108px header + 64px filter bar = 172px */}
        <main className="flex-1 px-8 py-8 mt-[172px] overflow-x-hidden">
          {activeTab === 'professor' ? (
            <>
              {/* Page Header */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-on-surface tracking-tight">
                  Acompanhamento do Plano de Estudos
                </h2>
                <p className="text-sm text-on-surface-variant mt-1">
                  Visão geral do plano e desempenho dos alunos • {filters.turma} •{' '}
                  {filters.disciplina}
                </p>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
                <KPICard
                  icon={TrendingUp}
                  label="Progresso Médio"
                  value={`${mockKPI.averageProgress}%`}
                  secondary={`+${mockKPI.progressVariation}%`}
                  secondaryColor="success"
                />
                <KPICard
                  icon={CheckSquare}
                  label="Atividades Realizadas"
                  value={`${mockKPI.activitiesPercent}%`}
                  secondary={`${mockKPI.activitiesDone}/${mockKPI.activitiesTotal}`}
                  secondaryColor="muted"
                />
                <KPICard
                  icon={GraduationCap}
                  label="Média da Turma"
                  value={mockKPI.classAverage.toFixed(1)}
                  secondary={`+${mockKPI.classAverageVariation}`}
                  secondaryColor="success"
                />
                <KPICard
                  icon={Target}
                  label="Média do Plano"
                  value={mockKPI.planAverage.toFixed(1)}
                />
                <KPICard
                  icon={AlertTriangle}
                  label="Alunos c/ Atraso"
                  value={String(mockKPI.studentsWithDelay)}
                  secondary="Necessitam atenção"
                  secondaryColor="error"
                  critical
                />
              </div>

              {/* Main Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2 flex flex-col gap-6">
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    <StudyPlanProgress stages={mockStages} />
                    <CorrelationChart data={mockCorrelationPoints} pearsonR={0.68} />
                  </div>
                  <StudentsTable students={mockStudents} />
                </div>
                <div className="flex flex-col gap-6">
                  <ActivitySummary data={mockActivitySummary} />
                  <AttentionList students={mockStudents} />
                </div>
              </div>

              <InsightsList insights={mockInsights} />
            </>
          ) : activeTab === 'diretor' ? (
            <DirectorDashboard />
          ) : (
            /* Placeholder para Coordenador e Pai */
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-4">
                <span className="text-2xl">🚧</span>
              </div>
              <h2 className="text-xl font-semibold text-on-surface mb-2">
                Visão {VIEW_LABELS[activeTab]}
              </h2>
              <p className="text-sm text-on-surface-variant max-w-sm">
                Esta visão será implementada na próxima fase. Por ora, os dados e o layout para{' '}
                <strong>{VIEW_LABELS[activeTab]}</strong> estão em desenvolvimento.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
