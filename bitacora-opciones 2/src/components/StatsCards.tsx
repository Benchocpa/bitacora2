
import { KPI } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

function fmt(n: number) { return n.toLocaleString(undefined, { maximumFractionDigits: 2 }) }

export function StatsCards({ kpi }: { kpi: KPI }) {
  const items = [
    { label: 'Prima', value: '$ ' + fmt(kpi.primas) },
    { label: 'Costos', value: '$ ' + fmt(kpi.costos) },
    { label: 'Neto', value: '$ ' + fmt(kpi.neto) },
    { label: 'ROI General', value: fmt(kpi.roiGeneral) + ' %' },
  ]
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((it) => (
        <Card key={it.label}>
          <CardHeader><CardTitle>{it.label}</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">{it.value}</div></CardContent>
        </Card>
      ))}
    </div>
  )
}
