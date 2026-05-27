import { ChevronRight, Bell } from 'lucide-react'
import { Student } from '@/types'
import { cn } from '@/lib/utils'

interface AttentionListProps {
  students: Student[]
}

export function AttentionList({ students }: AttentionListProps) {
  const atRisk = students
    .filter((s) => s.status !== 'no_prazo')
    .sort((a, b) => b.riskScore - a.riskScore)
    .slice(0, 8)

  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-6 flex-1">
      <div className="flex items-center gap-2 mb-5">
        <Bell size={18} className="text-error" strokeWidth={1.5} />
        <h3 className="text-base font-semibold text-on-surface">Atenção Necessária</h3>
      </div>
      <div className="space-y-3">
        {atRisk.map((student) => (
          <div
            key={student.id}
            className="flex items-center gap-3 p-3 rounded-lg border border-surface-container-high hover:bg-surface-bright transition-colors cursor-pointer"
          >
            <div
              className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0',
                student.status === 'critico'
                  ? 'bg-error-container text-error'
                  : 'bg-tertiary-fixed text-on-tertiary-fixed'
              )}
            >
              {student.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-on-surface truncate">{student.name}</p>
              <p className="text-xs text-on-surface-variant truncate">
                {student.riskReasons[0] || 'Em monitoramento'}
              </p>
            </div>
            <ChevronRight size={16} className="text-outline-variant flex-shrink-0" />
          </div>
        ))}
      </div>
      <button className="w-full mt-4 py-2 text-sm font-medium text-primary border border-primary/20 rounded-lg hover:bg-surface-container transition-colors">
        Ver relatório completo
      </button>
    </div>
  )
}
