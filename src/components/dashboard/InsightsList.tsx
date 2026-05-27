'use client'

import { useState } from 'react'
import { Sparkles, X, Check } from 'lucide-react'
import { Insight } from '@/types'
import { cn } from '@/lib/utils'

interface InsightsListProps {
  insights: Insight[]
}

const urgencyConfig = {
  alta: { label: 'Alta', color: 'text-error', bg: 'bg-error-container/50' },
  media: { label: 'Média', color: 'text-tertiary-container', bg: 'bg-tertiary-fixed/50' },
  baixa: { label: 'Baixa', color: 'text-secondary', bg: 'bg-secondary-fixed/50' },
}

export function InsightsList({ insights }: InsightsListProps) {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set())

  const active = insights.filter((i) => i.status === 'ativo' && !dismissed.has(i.id))

  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-6">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles size={18} className="text-primary" strokeWidth={1.5} />
        <h3 className="text-base font-semibold text-on-surface">Insights Pedagógicos</h3>
        <span className="ml-auto text-xs text-on-surface-variant">{active.length} ativos</span>
      </div>
      <div className="space-y-3">
        {active.map((insight) => {
          const cfg = urgencyConfig[insight.urgency]
          return (
            <div key={insight.id} className={cn('flex items-start gap-3 p-3 rounded-lg', cfg.bg)}>
              <span
                className={cn(
                  'text-xs font-bold uppercase tracking-wider mt-0.5 flex-shrink-0',
                  cfg.color
                )}
              >
                {cfg.label}
              </span>
              <p className="text-sm text-on-surface flex-1">{insight.message}</p>
              <button
                onClick={() => setDismissed((prev) => new Set([...prev, insight.id]))}
                className="text-on-surface-variant hover:text-on-surface transition-colors flex-shrink-0"
              >
                <X size={14} />
              </button>
            </div>
          )
        })}
        {active.length === 0 && (
          <div className="flex items-center gap-2 text-secondary">
            <Check size={16} />
            <p className="text-sm">Nenhum insight pendente. Ótimo trabalho!</p>
          </div>
        )}
      </div>
    </div>
  )
}
