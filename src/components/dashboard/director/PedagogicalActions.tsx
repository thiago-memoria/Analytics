import { CalendarDays, FileText, BookOpen, PhoneCall } from 'lucide-react'
import type { PedagogicalAction, UrgentAttentionClass, ActionType } from '@/types/director'

interface Props {
  actions: PedagogicalAction[]
  urgentClasses: UrgentAttentionClass[]
}

const ACTION_ICONS: Record<ActionType, React.ElementType> = {
  reuniao: CalendarDays,
  simulado: FileText,
  fechamento: BookOpen,
}

const ACTION_COLORS: Record<ActionType, string> = {
  reuniao: 'bg-primary-container text-primary',
  simulado: 'bg-secondary-fixed text-on-secondary-fixed',
  fechamento: 'bg-tertiary-fixed text-on-tertiary-fixed',
}

export function PedagogicalActions({ actions, urgentClasses }: Props) {
  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-6 flex flex-col gap-6">
      {/* Ações programadas */}
      <div>
        <h3 className="text-base font-semibold text-on-surface mb-4">Próximas Ações Pedagógicas</h3>
        <div className="space-y-3">
          {actions.map((action) => {
            const Icon = ACTION_ICONS[action.type]
            return (
              <div key={action.id} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${ACTION_COLORS[action.type]}`}>
                  <Icon size={15} strokeWidth={1.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-on-surface truncate">{action.title}</p>
                  <p className="text-xs text-on-surface-variant">{action.date}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Divisor */}
      <div className="border-t border-outline-variant" />

      {/* Atenção imediata */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-error animate-pulse" />
          <h4 className="text-sm font-semibold text-on-surface">Requer Atenção Imediata</h4>
        </div>
        <div className="space-y-3">
          {urgentClasses.map((cls) => (
            <div key={cls.id} className="p-3 rounded-lg border border-error/20 bg-error-container/10">
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className="text-sm font-semibold text-on-surface">{cls.name}</p>
                <button className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-primary text-on-primary text-xs font-medium hover:opacity-90 transition-opacity flex-shrink-0">
                  <PhoneCall size={11} />
                  Iniciar contato
                </button>
              </div>
              <p className="text-xs text-on-surface-variant">{cls.issue}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
