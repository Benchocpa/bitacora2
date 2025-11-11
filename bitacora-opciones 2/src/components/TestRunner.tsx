
import { Button } from '@/components/ui/button'
import { exportCSV, importCSV } from '@/utils/csv'
import { computeKPIs, roiPorTicker } from '@/utils/roi'
import { Operacion } from '@/types'

function approx(a: number, b: number, eps = 1e-6) { return Math.abs(a - b) < eps }

export function TestRunner({ onResult, sample }: { onResult: (msg: string) => void, sample: Operacion[] }) {
  function run() {
    try {
      // CSV roundtrip
      const csv = exportCSV(sample)
      const parsed = importCSV(csv)
      if (parsed.length !== sample.length) throw new Error('CSV: length mismatch')

      // KPIs & ROI
      const kpi = computeKPIs(sample)
      const tick = roiPorTicker(sample)

      // Simple asserts
      const expectedPrimas = sample.reduce((a, s) => a + s.primaRecibida, 0)
      if (!approx(kpi.primas, expectedPrimas)) throw new Error('KPI primas mismatch')

      const expectedCostos = sample.reduce((a, s) => a + s.comision + s.costoCierre, 0)
      if (!approx(kpi.costos, expectedCostos)) throw new Error('KPI costos mismatch')

      // by ticker should sum back to neto
      const netoTick = tick.reduce((a, t) => a + t.neto, 0)
      if (!approx(netoTick, kpi.neto)) throw new Error('ROI por ticker neto != neto total')

      onResult('✅ Tests OK')
    } catch (e: any) {
      onResult('❌ Tests failed: ' + e.message)
    }
  }
  return <Button onClick={run}>Run Tests</Button>
}
