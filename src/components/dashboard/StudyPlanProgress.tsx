import { cn } from '@/lib/utils'
import { StudyPlanStage } from '@/types'
import { CheckCircle, AlertCircle, Clock } from 'lucide-react'

interface StudyPlanProgressProps {
  stages: StudyPlanStage[]
}

function getStageColor(status: StudyPlanStage['status']) {
  if (status === 'concluido') return 'bg-secondary'
  if (status === 'atrasado') return 'bg-error'
  return 'bg-primary'
}

function getStageIcon(status: StudyPlanStage['status']) {
  if (status === 'concluido') return <CheckCircle size={14} className="text-secondary" />
  if (status === 'atrasado') return <AlertCircle size={14} className="text-error" />
  return <Clock size={14} className="text-primary" />
}

export function StudyPlanProgress({ stages }: StudyPlanProgressProps) {
  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-6">
      <h3 className="text-base font-semibold text-on-surface mb-5">Progresso do Plano por Etapa</h3>
      <div className="space-y-5">
        {stages.map((stage) => (
          <div key={stage.id}>
            <div className="flex justify-between items-center text-sm mb-1.5">
              <div className="flex items-center gap-2">
                {getStageIcon(stage.status)}
                <span className="font-medium text-on-surface">{stage.name}</span>
              </div>
              <span
                className={cn(
                  'text-xs',
                  stage.status === 'atrasado' ? 'text-error font-medium' : 'text-on-surface-variant'
                )}
              >
                {stage.progress}%{' '}
                {stage.status === 'atrasado'
                  ? '(Atraso)'
                  : stage.status === 'concluido'
                    ? 'concluído'
                    : 'concluído'}
              </span>
            </div>
            <div className="w-full bg-surface-container-high rounded-full h-2">
              <div
                className={cn('h-2 rounded-full transition-all', getStageColor(stage.status))}
                style={{ width: `${stage.progress}%` }}
              />
            </div>
            <p className="text-xs text-on-surface-variant mt-1">
              {stage.activitiesDone}/{stage.activitiesTotal} atividades
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
