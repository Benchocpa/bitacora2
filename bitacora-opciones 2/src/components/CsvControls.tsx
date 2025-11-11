
import { exportCSV, importCSV } from '@/utils/csv'
import { Button } from '@/components/ui/button'
import { Operacion } from '@/types'

export function CsvControls({ ops, onImport }: { ops: Operacion[], onImport: (arr: Operacion[]) => void }) {
  function download() {
    const csv = exportCSV(ops)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'bitacora.csv'
    a.click()
    URL.revokeObjectURL(url)
  }
  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const text = await file.text()
    const arr = importCSV(text)
    onImport(arr)
    e.currentTarget.value = ''
  }
  return (
    <div className="flex items-center gap-2">
      <Button onClick={download}>Exportar CSV</Button>
      <label className="inline-flex items-center gap-2 cursor-pointer">
        <span className="px-4 py-2 bg-secondary text-secondary-foreground rounded-2xl">Importar CSV</span>
        <input type="file" accept=".csv,text/csv" className="hidden" onChange={upload} />
      </label>
    </div>
  )
}
