
import { useState, useEffect } from 'react'
import { Operacion } from '@/types'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, Option } from '@/components/ui/select'
import { Button } from '@/components/ui/button'

const empty: Operacion = {
  fechaInicio: '', fechaVencimiento: '', fechaCierre: '',
  ticker: '', estrategia: 'CSP', acciones: 100, strike: 0, primaRecibida: 0,
  comision: 0, costoCierre: 0, estado: 'Abierta', precioCierre: 0, notas: ''
}

export function OperationForm({ open, onClose, onSubmit, initial }: {
  open: boolean
  onClose: () => void
  onSubmit: (o: Operacion) => void
  initial?: Operacion | null
}) {
  const [op, setOp] = useState<Operacion>(initial || empty)
  useEffect(() => { setOp(initial || empty) }, [initial, open])

  function update<K extends keyof Operacion>(k: K, v: any) {
    setOp(prev => ({ ...prev, [k]: typeof prev[k] === 'number' ? Number(v) : v } as Operacion))
  }
  function handleSubmit() { onSubmit(op) }

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
      <div className="relative z-10 w-full max-w-3xl rounded-2xl bg-card text-card-foreground shadow-lg border">
        <div className="p-4 border-b font-semibold">{initial ? 'Editar operación' : 'Nueva operación'}</div>
        <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <Label>Fecha inicio</Label>
            <Input type="date" value={op.fechaInicio} onChange={e => update('fechaInicio', e.target.value)} />
          </div>
          <div>
            <Label>Fecha vencimiento</Label>
            <Input type="date" value={op.fechaVencimiento} onChange={e => update('fechaVencimiento', e.target.value)} />
          </div>
          <div>
            <Label>Fecha cierre</Label>
            <Input type="date" value={op.fechaCierre} onChange={e => update('fechaCierre', e.target.value)} />
          </div>
          <div>
            <Label>Ticker</Label>
            <Input value={op.ticker} onChange={e => update('ticker', e.target.value.toUpperCase())} placeholder="INTC" />
          </div>
          <div>
            <Label>Estrategia</Label>
            <Select value={op.estrategia} onChange={v => update('estrategia', v)}>
              <Option value="CSP">CSP</Option>
              <Option value="CC">CC</Option>
              <Option value="IC">Iron Condor</Option>
              <Option value="VERT">Vertical</Option>
              <Option value="OTRA">Otra</Option>
            </Select>
          </div>
          <div>
            <Label>Acciones</Label>
            <Input type="number" value={op.acciones} onChange={e => update('acciones', e.target.value)} />
          </div>
          <div>
            <Label>Strike</Label>
            <Input type="number" step="0.01" value={op.strike} onChange={e => update('strike', e.target.value)} />
          </div>
          <div>
            <Label>Prima recibida</Label>
            <Input type="number" step="0.01" value={op.primaRecibida} onChange={e => update('primaRecibida', e.target.value)} />
          </div>
          <div>
            <Label>Comisión</Label>
            <Input type="number" step="0.01" value={op.comision} onChange={e => update('comision', e.target.value)} />
          </div>
          <div>
            <Label>Costo cierre</Label>
            <Input type="number" step="0.01" value={op.costoCierre} onChange={e => update('costoCierre', e.target.value)} />
          </div>
          <div>
            <Label>Estado</Label>
            <Select value={op.estado} onChange={v => update('estado', v)}>
              <Option value="Abierta">Abierta</Option>
              <Option value="Cerrada">Cerrada</Option>
              <Option value="Asignada">Asignada</Option>
              <Option value="Vencida">Vencida</Option>
            </Select>
          </div>
          <div>
            <Label>Precio cierre</Label>
            <Input type="number" step="0.01" value={op.precioCierre ?? 0} onChange={e => update('precioCierre', e.target.value)} />
          </div>
          <div className="md:col-span-3">
            <Label>Notas</Label>
            <Textarea value={op.notas ?? ''} onChange={e => update('notas', e.target.value)} placeholder="Detalles de la operación..." />
          </div>
        </div>
        <div className="p-4 border-t flex justify-end gap-2">
          <Button className="bg-secondary text-secondary-foreground" onClick={onClose}>Cancelar</Button>
          <Button onClick={handleSubmit}>{initial ? 'Guardar cambios' : 'Agregar'}</Button>
        </div>
      </div>
    </div>
  )
}
