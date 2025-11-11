
import { roiPorTicker } from '@/utils/roi'

export function RoiRanking({ ops }: { ops: any[] }) {
  const rows = roiPorTicker(ops)
  return (
    <div className="rounded-2xl border p-4">
      <div className="font-semibold mb-2">Ranking por ROI (Ticker)</div>
      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr><th className="p-2 text-left">Ticker</th><th className="p-2 text-right">ROI %</th><th className="p-2 text-right">Neto</th><th className="p-2 text-right">Capital</th></tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.ticker} className="border-b last:border-0">
                <td className="p-2">{r.ticker}</td>
                <td className="p-2 text-right">{r.roi.toFixed(2)}</td>
                <td className="p-2 text-right">{r.neto.toFixed(2)}</td>
                <td className="p-2 text-right">{r.capital.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
