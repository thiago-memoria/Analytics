export type StudentStatus = 'no_prazo' | 'atencao' | 'critico'

export interface Student {
  id: string
  name: string
  initials: string
  progress: number
  activitiesDone: number
  activitiesTotal: number
  lastEvaluation: number
  planAverage: number
  realAverage: number
  status: StudentStatus
  riskScore: number
  riskReasons: string[]
  lastAccess: string
}

export interface StudyPlanStage {
  id: string
  name: string
  progress: number
  activitiesDone: number
  activitiesTotal: number
  status: 'concluido' | 'no_prazo' | 'atrasado'
  dueDate: string
}

export interface KPIData {
  averageProgress: number
  progressVariation: number
  activitiesPercent: number
  activitiesDone: number
  activitiesTotal: number
  classAverage: number
  classAverageVariation: number
  planAverage: number
  studentsWithDelay: number
}

export interface ActivitySummary {
  total: number
  done: number
  inProgress: number
  pending: number
  delayed: number
}

export interface CorrelationPoint {
  studentId: string
  studentName: string
  progress: number
  average: number
  status: StudentStatus
}

export interface RangePerformance {
  range: string
  min: number
  max: number
  students: number
  averageGrade: number
  averageActivities: number
}

export interface Insight {
  id: string
  code: string
  message: string
  urgency: 'alta' | 'media' | 'baixa'
  status: 'ativo' | 'resolvido' | 'ignorado'
}

export interface FilterState {
  turma: string
  disciplina: string
  periodo: string
  plano: string
}
