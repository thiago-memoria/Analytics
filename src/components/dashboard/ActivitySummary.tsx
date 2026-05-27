'use client'

import { ActivitySummary as ActivitySummaryType } from '@/types'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

interface ActivitySummaryProps {
  data: ActivitySummaryType
}

export function ActivitySummary({ data }: ActivitySummaryProps) {
  const chartData = [
    { name: 'Realizadas', value: data.done, color: '#004ac6' },
    { name: 'Em Andamento', value: data.inProgress, color: '#6ffbbe' },
    { name: 'Pendentes', value: data.pending, color: '#d3e4fe' },
    { name: 'Atrasadas', value: data.delayed, color: '#ba1a1a' },
  ].filter((d) => d.value > 0)

  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-6">
      <h3 className="text-base font-semibold text-on-surface mb-4">Resumo de Atividades</h3>
      <div className="relative h-44">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={72}
              paddingAngle={2}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={index} fill={entry.color} strokeWidth={0} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => [`${value} atividades`]}
              contentStyle={{ borderRadius: '8px', border: '1px solid #c3c6d7', fontSize: '12px' }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-3xl font-bold text-on-surface">{data.total}</span>
          <span className="text-xs text-on-surface-variant">Total</span>
        </div>
      </div>
      <div className="space-y-2 mt-2">
        {chartData.map((item) => (
          <div key={item.name} className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-on-surface">{item.name}</span>
            </div>
            <span className="font-medium text-on-surface">
              {item.value} ({Math.round((item.value / data.total) * 100)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
