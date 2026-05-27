import type {
  DirectorKPIData,
  ClassPerformance,
  ClassDetail,
  PedagogicalAction,
  UrgentAttentionClass,
  PerformanceDistribution,
} from '@/types/director'

export const mockDirectorKPI: DirectorKPIData = {
  generalAverage: 7.4,
  totalClasses: 36,
  trendPercent: 4.2,
  classesAboveAverage: 26,
  classesAbovePercent: 72,
  classesCritical: 8,
  classesAttention: 4,
  engagementScore: 72,
  frequency: 74,
  approval: 66,
  retention: 69,
}

export const mockPerformanceDistribution: PerformanceDistribution[] = [
  { name: 'Excelente', value: 22, color: '#004ac6', situation: 'excelente' },
  { name: 'Bom', value: 16, color: '#006c49', situation: 'bom' },
  { name: 'Regular', value: 10, color: '#f59e0b', situation: 'atencao' },
  { name: 'Crítico', value: 4, color: '#ba1a1a', situation: 'critico' },
]

export const mockClassPerformances: ClassPerformance[] = [
  { id: '1', series: '1ª série/EF-A', average: 8.4 },
  { id: '2', series: '1ª série/EF-B', average: 7.9 },
  { id: '3', series: '2ª série/EF-A', average: 7.5 },
  { id: '4', series: '2ª série/EF-B', average: 5.8 },
  { id: '5', series: '2ª série/EF-C', average: 5.2 },
  { id: '6', series: '3ª série/EF', average: 8.1 },
]

export const mockPedagogicalActions: PedagogicalAction[] = [
  { id: '1', title: 'Reunião de Conselhos', date: '30/05/2026', type: 'reuniao' },
  { id: '2', title: 'Simulado de Classe', date: '05/06/2026', type: 'simulado' },
  { id: '3', title: 'Fechamento de Notas', date: '15/06/2026', type: 'fechamento' },
]

export const mockUrgentClasses: UrgentAttentionClass[] = [
  { id: '1', name: '2ª série EF-B', issue: 'Média crítica: 5.8 · 3 atividades atrasadas' },
  { id: '2', name: '2ª série EF-C', issue: 'Frequência baixa: 58% · Média: 5.2' },
]

export const mockClassDetails: ClassDetail[] = [
  { id: '1', name: '1ª série/EF-A', coordinator: 'Prof.ª Ana Beatriz', shift: 'Manhã', average: 8.2, trend: 'up', frequency: 91, approval: 96, situation: 'excelente' },
  { id: '2', name: '1ª série/EF-B', coordinator: 'Prof.ª Carla Souza', shift: 'Tarde', average: 8.1, trend: 'stable', frequency: 88, approval: 94, situation: 'excelente' },
  { id: '3', name: '2ª série/EF-A', coordinator: 'Prof.ª Ana Beatriz', shift: 'Manhã', average: 7.6, trend: 'up', frequency: 85, approval: 89, situation: 'bom' },
  { id: '4', name: '2ª série/EF-B', coordinator: 'Prof. João Marcos', shift: 'Tarde', average: 4.2, trend: 'down', frequency: 62, approval: 52, situation: 'critico' },
  { id: '5', name: '2ª série/EF-C', coordinator: 'Prof. João Marcos', shift: 'Noite', average: 5.1, trend: 'down', frequency: 58, approval: 60, situation: 'critico' },
  { id: '6', name: '3ª série/EF-A', coordinator: 'Prof.ª Carla Souza', shift: 'Manhã', average: 8.3, trend: 'up', frequency: 90, approval: 95, situation: 'excelente' },
  { id: '7', name: '3ª série/EF-B', coordinator: 'Prof. Ricardo Lima', shift: 'Tarde', average: 7.2, trend: 'stable', frequency: 82, approval: 85, situation: 'bom' },
  { id: '8', name: '4ª série/EF-A', coordinator: 'Prof.ª Maria Helena', shift: 'Manhã', average: 6.8, trend: 'up', frequency: 79, approval: 80, situation: 'bom' },
  { id: '9', name: '4ª série/EF-B', coordinator: 'Prof.ª Maria Helena', shift: 'Tarde', average: 5.9, trend: 'down', frequency: 70, approval: 68, situation: 'atencao' },
  { id: '10', name: '5ª série/EF-A', coordinator: 'Prof. Ricardo Lima', shift: 'Manhã', average: 7.8, trend: 'up', frequency: 87, approval: 91, situation: 'bom' },
]
