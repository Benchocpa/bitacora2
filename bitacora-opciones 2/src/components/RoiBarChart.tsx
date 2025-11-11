
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { roiPorTicker } from '@/utils/roi'

export function RoiBarChart({ ops }: { ops: any[] }) {
  const data = roiPorTicker(ops).map(r => ({ name: r.ticker, roi: Number(r.roi.toFixed(2)) }))
  return (
    <div className="rounded-2xl border p-4 h-80">
      <div className="font-semibold mb-2">ROI por Ticker</div>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="roi" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
