export type ClassSituation = 'excelente' | 'bom' | 'atencao' | 'critico'
export type ActionType = 'reuniao' | 'simulado' | 'fechamento'
export type ClassShift = 'Manhã' | 'Tarde' | 'Noite' | 'Integral'

export interface DirectorKPIData {
  generalAverage: number
  totalClasses: number
  trendPercent: number
  classesAboveAverage: number
  classesAbovePercent: number
  classesCritical: number
  classesAttention: number
  engagementScore: number
  frequency: number
  approval: number
  retention: number
}

export interface ClassPerformance {
  id: string
  series: string
  average: number
}

export interface ClassDetail {
  id: string
  name: string
  coordinator: string
  shift: ClassShift
  average: number
  trend: 'up' | 'down' | 'stable'
  frequency: number
  approval: number
  situation: ClassSituation
}

export interface PedagogicalAction {
  id: string
  title: string
  date: string
  type: ActionType
}

export interface UrgentAttentionClass {
  id: string
  name: string
  issue: string
}

export interface PerformanceDistribution {
  name: string
  value: number
  color: string
  situation: ClassSituation
}
