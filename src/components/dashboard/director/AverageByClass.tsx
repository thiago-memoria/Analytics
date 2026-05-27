'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import type { ClassPerformance } from '@/types/director'

interface Props {
  data: ClassPerformance[]
}

function getBarColor(avg: number) {
  if (avg >= 7) return '#006c49'
  if (avg >= 5) return '#f59e0b'
  return '#ba1a1a'
}

const CustomLabel = (props: any) => {
  const { x, y, width, height, value } = props
  return (
    <text
      x={x + width + 6}
      y={y + height / 2}
      dominantBaseline="middle"
      fontSize={11}
      fontWeight={600}
      fill="#0b1c30"
    >
      {Number(value).toFixed(1)}
    </text>
  )
}

export function AverageByClass({ data }: Props) {
  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-6">
      <h3 className="text-base font-semibold text-on-surface mb-4">Desempenho Médio por Turma</h3>
      <ResponsiveContainer width="100%" height={data.length * 44}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 0, right: 40, bottom: 0, left: 0 }}
          barSize={16}
        >
          <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke="#e5eeff" />
          <XAxis
            type="number"
            domain={[0, 10]}
            tick={{ fontSize: 11, fill: '#434655' }}
            tickCount={6}
          />
          <YAxis
            type="category"
            dataKey="series"
            width={120}
            tick={{ fontSize: 11, fill: '#434655' }}
          />
          <Tooltip
            formatter={(value: number) => [`${value.toFixed(1)}`, 'Média']}
            contentStyle={{ borderRadius: '8px', border: '1px solid #c3c6d7', fontSize: '12px' }}
          />
          <Bar dataKey="average" radius={[0, 4, 4, 0]} label={<CustomLabel />}>
            {data.map((entry, i) => (
              <Cell key={i} fill={getBarColor(entry.average)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
