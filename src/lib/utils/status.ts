import { StudentStatus } from '@/types'

export function getStatusLabel(status: StudentStatus): string {
  const labels: Record<StudentStatus, string> = {
    no_prazo: 'No prazo',
    atencao: 'Atenção',
    critico: 'Crítico',
  }
  return labels[status]
}

export function getStatusColors(status: StudentStatus) {
  const colors: Record<StudentStatus, { bg: string; text: string; border: string }> = {
    no_prazo: {
      bg: 'bg-secondary-fixed',
      text: 'text-on-secondary-fixed',
      border: 'border-secondary-fixed',
    },
    atencao: {
      bg: 'bg-tertiary-fixed',
      text: 'text-on-tertiary-fixed',
      border: 'border-tertiary-fixed',
    },
    critico: {
      bg: 'bg-error-container',
      text: 'text-on-error-container',
      border: 'border-error-container',
    },
  }
  return colors[status]
}

export function computeStudentStatus(
  progress: number,
  delayedActivities: number,
  average: number
): StudentStatus {
  if (progress < 50 || delayedActivities >= 3 || average < 5.0) return 'critico'
  if (
    (progress >= 50 && progress < 80) ||
    (delayedActivities >= 1 && delayedActivities < 3) ||
    (average >= 5.0 && average < 7.0)
  )
    return 'atencao'
  return 'no_prazo'
}
