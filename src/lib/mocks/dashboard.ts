import {
  KPIData,
  StudyPlanStage,
  ActivitySummary,
  CorrelationPoint,
  RangePerformance,
  Insight,
} from '@/types'
import { mockStudents } from './students'

export const mockKPI: KPIData = {
  averageProgress: 72,
  progressVariation: 4,
  activitiesPercent: 84,
  activitiesDone: 210,
  activitiesTotal: 250,
  classAverage: 7.3,
  classAverageVariation: 0.3,
  planAverage: 7.1,
  studentsWithDelay: 7,
}

export const mockStages: StudyPlanStage[] = [
  {
    id: '1',
    name: 'Introdução a Equações',
    progress: 100,
    activitiesDone: 25,
    activitiesTotal: 25,
    status: 'concluido',
    dueDate: '2026-03-15',
  },
  {
    id: '2',
    name: 'Sistemas Lineares (Básico)',
    progress: 85,
    activitiesDone: 21,
    activitiesTotal: 25,
    status: 'no_prazo',
    dueDate: '2026-04-15',
  },
  {
    id: '3',
    name: 'Geometria Analítica - Retas',
    progress: 45,
    activitiesDone: 11,
    activitiesTotal: 25,
    status: 'no_prazo',
    dueDate: '2026-05-30',
  },
  {
    id: '4',
    name: 'Trigonometria - Revisão',
    progress: 10,
    activitiesDone: 2,
    activitiesTotal: 25,
    status: 'atrasado',
    dueDate: '2026-05-15',
  },
]

export const mockActivitySummary: ActivitySummary = {
  total: 250,
  done: 150,
  inProgress: 50,
  pending: 30,
  delayed: 20,
}

export const mockCorrelationPoints: CorrelationPoint[] = mockStudents.map((s) => ({
  studentId: s.id,
  studentName: s.name,
  progress: s.progress,
  average: s.realAverage,
  status: s.status,
}))

export const mockRangePerformance: RangePerformance[] = [
  { range: '81% - 100%', min: 81, max: 100, students: 4, averageGrade: 9.0, averageActivities: 23 },
  { range: '61% - 80%', min: 61, max: 80, students: 3, averageGrade: 7.4, averageActivities: 17 },
  { range: '41% - 60%', min: 41, max: 60, students: 2, averageGrade: 6.0, averageActivities: 12 },
  { range: '21% - 40%', min: 21, max: 40, students: 1, averageGrade: 4.2, averageActivities: 8 },
  { range: '0% - 20%', min: 0, max: 20, students: 0, averageGrade: 0, averageActivities: 0 },
]

export const mockInsights: Insight[] = [
  {
    id: '1',
    code: 'INS-01',
    message: '2 alunos não acessam a plataforma há mais de 7 dias.',
    urgency: 'alta',
    status: 'ativo',
  },
  {
    id: '2',
    code: 'INS-02',
    message: 'A etapa "Trigonometria" está com 90% de atraso médio na turma.',
    urgency: 'alta',
    status: 'ativo',
  },
  {
    id: '3',
    code: 'INS-03',
    message: 'Taxa de conclusão de atividades caiu 12% vs. semana anterior.',
    urgency: 'alta',
    status: 'ativo',
  },
  {
    id: '4',
    code: 'INS-04',
    message: 'Alunos com progresso > 80% têm média 1.5 ponto acima da turma.',
    urgency: 'media',
    status: 'ativo',
  },
  {
    id: '5',
    code: 'INS-05',
    message: '85% dos alunos concluíram a etapa 1. Considere avançar para a etapa 2.',
    urgency: 'media',
    status: 'ativo',
  },
]

export const mockFilters = {
  turmas: ['3º Ano A', '3º Ano B', '2º Ano A', '2º Ano B'],
  disciplinas: ['Matemática', 'Português', 'Física', 'Química'],
  periodos: ['1º Bimestre', '2º Bimestre', '3º Bimestre', '4º Bimestre'],
  planos: ['Plano 2026 - Mat', 'Plano 2026 - Port', 'Plano 2026 - Fís'],
}
