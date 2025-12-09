import { useMemo } from 'react'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const SalesChart = () => {
  const data = useMemo(
    () => [
      { month: 'Jan', pipeline: 120, closed: 80, target: 100 },
      { month: 'Feb', pipeline: 140, closed: 95, target: 110 },
      { month: 'Mar', pipeline: 160, closed: 120, target: 115 },
      { month: 'Apr', pipeline: 155, closed: 105, target: 120 },
      { month: 'May', pipeline: 180, closed: 135, target: 130 },
      { month: 'Jun', pipeline: 190, closed: 150, target: 135 },
      { month: 'Jul', pipeline: 210, closed: 160, target: 140 },
      { month: 'Aug', pipeline: 205, closed: 155, target: 140 },
      { month: 'Sep', pipeline: 195, closed: 165, target: 145 },
      { month: 'Oct', pipeline: 220, closed: 175, target: 150 },
      { month: 'Nov', pipeline: 230, closed: 185, target: 155 },
      { month: 'Dec', pipeline: 260, closed: 200, target: 160 },
    ],
    [],
  )

  return (
    <div className="card chart-card">
      <h2>Monthly Sales Performance</h2>
      <p className="muted">Pipeline vs. closed revenue against target</p>
      <div style={{ width: '100%', height: 360 }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" stroke="var(--text-muted)" />
            <YAxis stroke="var(--text-muted)" />
            <Tooltip
              contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}
              labelStyle={{ color: 'var(--text-primary)' }}
            />
            <Legend />
            <ReferenceLine y={150} label="Stretch Target" stroke="#f97316" strokeDasharray="5 5" />
            <Line type="monotone" dataKey="pipeline" stroke="#0ea5e9" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="closed" stroke="#22c55e" strokeWidth={3} dot />
            <Line type="monotone" dataKey="target" stroke="#a855f7" strokeWidth={2} strokeDasharray="4 4" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default SalesChart
