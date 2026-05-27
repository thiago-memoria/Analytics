'use client'

import { CorrelationPoint } from '@/types'
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'

interface CorrelationChartProps {
  data: CorrelationPoint[]
  pearsonR: number
}

function getColor(status: CorrelationPoint['status']) {
  if (status === 'critico') return '#ba1a1a'
  if (status === 'atencao') return '#ffb95f'
  return '#006c49'
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomDot = (props: any) => {
  const { cx, cy, payload } = props
  return (
    <circle
      cx={cx}
      cy={cy}
      r={5}
      fill={getColor(payload.status)}
      fillOpacity={0.85}
      stroke="white"
      strokeWidth={1}
    />
  )
}

function getPearsonLabel(r: number) {
  if (r >= 0.7) return 'Correlação forte positiva'
  if (r >= 0.4) return 'Correlação moderada positiva'
  if (r >= 0) return 'Correlação fraca'
  return 'Correlação negativa'
}

export function CorrelationChart({ data, pearsonR }: CorrelationChartProps) {
  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-6">
      <h3 className="text-base font-semibold text-on-surface mb-1">Progresso × Média das Notas</h3>
      <p className="text-xs text-on-surface-variant mb-4">
        Correlação entre progresso no plano e desempenho acadêmico
      </p>
      <div className="flex gap-4">
        <div className="flex-1">
          <ResponsiveContainer width="100%" height={200}>
            <ScatterChart margin={{ top: 4, right: 8, bottom: 20, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5eeff" />
              <XAxis
                dataKey="progress"
                type="number"
                domain={[0, 100]}
                tickFormatter={(v) => `${v}%`}
                tick={{ fontSize: 11, fill: '#434655' }}
                label={{
                  value: 'Progresso (%)',
                  position: 'insideBottom',
                  offset: -12,
                  fontSize: 11,
                  fill: '#434655',
                }}
              />
              <YAxis
                dataKey="average"
                type="number"
                domain={[0, 10]}
                tick={{ fontSize: 11, fill: '#434655' }}
                label={{
                  value: 'Média',
                  angle: -90,
                  position: 'insideLeft',
                  fontSize: 11,
                  fill: '#434655',
                }}
              />
              <Tooltip
                cursor={{ strokeDasharray: '3 3' }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const d = payload[0].payload as CorrelationPoint
                    return (
                      <div className="bg-white border border-outline-variant rounded-lg p-2 text-xs shadow-sm">
                        <p className="font-semibold text-on-surface">{d.studentName}</p>
                        <p className="text-on-surface-variant">Progresso: {d.progress}%</p>
                        <p className="text-on-surface-variant">Média: {d.average}</p>
                      </div>
                    )
                  }
                  return null
                }}
              />
              <ReferenceLine y={6} stroke="#f59e0b" strokeDasharray="4 4" strokeWidth={1} />
              <Scatter data={data} shape={<CustomDot />} />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        <div className="w-36 flex flex-col gap-3">
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-2">
              Legenda
            </p>
            {[
              { color: '#006c49', label: 'Alto desempenho' },
              { color: '#ffb95f', label: 'Médio desempenho' },
              { color: '#ba1a1a', label: 'Baixo desempenho' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 mb-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-on-surface-variant">{item.label}</span>
              </div>
            ))}
          </div>
          <div className="bg-surface-container-low p-3 rounded-xl">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase block mb-1">
              Correlação
            </p>
            <div className="text-2xl font-bold text-on-surface">
              {pearsonR.toFixed(2).replace('.', ',')}
            </div>
            <div className="text-xs font-semibold text-secondary mb-1">
              {getPearsonLabel(pearsonR)}
            </div>
            <p className="text-[10px] text-on-surface-variant leading-tight">
              Quanto maior o progresso, maior a média.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
