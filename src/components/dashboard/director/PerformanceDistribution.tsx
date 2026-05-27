'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import type { PerformanceDistribution as DistributionItem } from '@/types/director'

interface Props {
  data: DistributionItem[]
}

export function PerformanceDistribution({ data }: Props) {
  const total = data.reduce((sum, d) => sum + d.value, 0)

  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-6">
      <h3 className="text-base font-semibold text-on-surface mb-4">Distribuição de Desempenho</h3>
      <div className="relative h-44">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} strokeWidth={0} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number, name: string) => [`${value} turmas`, name]}
              contentStyle={{ borderRadius: '8px', border: '1px solid #c3c6d7', fontSize: '12px' }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-3xl font-bold text-on-surface">{total}</span>
          <span className="text-xs text-on-surface-variant">Turmas</span>
        </div>
      </div>
      <div className="space-y-2 mt-2">
        {data.map((item) => (
          <div key={item.name} className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
              <span className="text-on-surface">{item.name}</span>
            </div>
            <span className="font-medium text-on-surface">
              {item.value}{' '}
              <span className="text-on-surface-variant font-normal">
                ({Math.round((item.value / total) * 100)}%)
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
