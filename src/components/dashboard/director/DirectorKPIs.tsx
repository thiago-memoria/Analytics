import { TrendingUp, LayoutGrid, AlertTriangle } from 'lucide-react'
import type { DirectorKPIData } from '@/types/director'

interface Props {
  data: DirectorKPIData
}

function Sparkline() {
  const points = [5.8, 6.2, 6.9, 7.1, 6.8, 7.4]
  const max = Math.max(...points)
  const min = Math.min(...points)
  const w = 72
  const h = 28
  const coords = points.map((v, i) => {
    const x = (i / (points.length - 1)) * w
    const y = h - ((v - min) / (max - min)) * h
    return `${x},${y}`
  })
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={coords.join(' ')} fill="none" stroke="#006c49" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CircularGauge({ value }: { value: number }) {
  const size = 72
  const strokeWidth = 7
  const r = (size - strokeWidth) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (value / 100) * circ
  return (
    <svg width={size} height={size}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e5eeff" strokeWidth={strokeWidth} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke="#004ac6" strokeWidth={strokeWidth}
        strokeDasharray={`${circ} ${circ}`}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="52%" textAnchor="middle" dominantBaseline="middle" fontSize="17" fontWeight="700" fill="#0b1c30">
        {value}
      </text>
    </svg>
  )
}

export function DirectorKPIs({ data }: Props) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* Card 1 — Média Geral */}
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-5 flex flex-col gap-2">
        <div className="flex items-center gap-2 text-on-surface-variant">
          <TrendingUp size={16} strokeWidth={1.5} />
          <span className="text-xs font-medium">Média Geral Institucional</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold text-on-surface">{data.generalAverage}</span>
          <span className="text-sm text-on-surface-variant">pontos</span>
        </div>
        <span className="text-xs text-on-surface-variant">{data.totalClasses} turmas</span>
        <Sparkline />
        <span className="text-xs font-medium text-secondary">+{data.trendPercent}% vs semestre anterior</span>
      </div>

      {/* Card 2 — Turmas Acima da Média */}
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-5 flex flex-col gap-2">
        <div className="flex items-center gap-2 text-on-surface-variant">
          <LayoutGrid size={16} strokeWidth={1.5} />
          <span className="text-xs font-medium">Turmas Acima da Média</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold text-secondary">{data.classesAboveAverage}</span>
          <span className="text-sm text-on-surface-variant">turmas</span>
        </div>
        <div className="mt-1 w-full bg-surface-container-high rounded-full h-2">
          <div
            className="h-2 rounded-full bg-secondary"
            style={{ width: `${data.classesAbovePercent}%` }}
          />
        </div>
        <span className="text-xs text-secondary font-medium">{data.classesAbovePercent}% acima da meta</span>
      </div>

      {/* Card 3 — Risco */}
      <div className="bg-error-container/10 rounded-xl border border-error/30 shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-5 flex flex-col gap-2">
        <div className="flex items-center gap-2 text-error">
          <AlertTriangle size={16} strokeWidth={1.5} />
          <span className="text-xs font-medium">Turmas em Situação de Risco</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold text-error">{data.classesCritical}</span>
          <span className="text-sm text-error/70">críticas</span>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-error-container text-on-error-container">
            {data.classesCritical} críticas
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-tertiary-fixed text-on-tertiary-fixed">
            {data.classesAttention} atenção
          </span>
        </div>
      </div>

      {/* Card 4 — Engajamento */}
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-5 flex flex-col gap-2">
        <span className="text-xs font-medium text-on-surface-variant">Engajamento Estudantil</span>
        <div className="flex items-center gap-4">
          <CircularGauge value={data.engagementScore} />
          <div className="flex flex-col gap-2 text-xs">
            <div>
              <p className="text-on-surface-variant font-medium uppercase tracking-wider" style={{ fontSize: '10px' }}>Frequência</p>
              <p className="text-sm font-bold text-on-surface">{data.frequency}%</p>
            </div>
            <div>
              <p className="text-on-surface-variant font-medium uppercase tracking-wider" style={{ fontSize: '10px' }}>Aprovação</p>
              <p className="text-sm font-bold text-on-surface">{data.approval}%</p>
            </div>
            <div>
              <p className="text-on-surface-variant font-medium uppercase tracking-wider" style={{ fontSize: '10px' }}>Retenção</p>
              <p className="text-sm font-bold text-on-surface">{data.retention}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
