
import { Operacion } from '@/types'
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { roiOperacion } from '@/utils/roi'

export function OperationsTable({ ops, onEdit, onDelete }: {
  ops: Operacion[]
  onEdit: (op: Operacion) => void
  onDelete: (id: string) => void
}) {
  return (
    <div className="overflow-auto rounded-2xl border">
      <Table>
        <Thead>
          <Tr>
            <Th>Inicio</Th><Th>Venc.</Th><Th>Cierre</Th><Th>Ticker</Th><Th>Estrategia</Th>
            <Th className="text-right">Acciones</Th><Th className="text-right">Strike</Th><Th className="text-right">Prima</Th>
            <Th className="text-right">Comisión</Th><Th className="text-right">Costo Cierre</Th><Th>Estado</Th>
            <Th className="text-right">P. Cierre</Th><Th>Notas</Th><Th className="text-right">ROI %</Th><Th>Acciones</Th>
          </Tr>
        </Thead>
        <Tbody>
          {ops.map(op => (
            <Tr key={op.id}>
              <Td>{op.fechaInicio}</Td>
              <Td>{op.fechaVencimiento}</Td>
              <Td>{op.fechaCierre}</Td>
              <Td className="font-semibold">{op.ticker}</Td>
              <Td>{op.estrategia}</Td>
              <Td className="text-right">{op.acciones}</Td>
              <Td className="text-right">{op.strike.toFixed(2)}</Td>
              <Td className="text-right">{op.primaRecibida.toFixed(2)}</Td>
              <Td className="text-right">{op.comision.toFixed(2)}</Td>
              <Td className="text-right">{op.costoCierre.toFixed(2)}</Td>
              <Td>{op.estado}</Td>
              <Td className="text-right">{op.precioCierre?.toFixed(2)}</Td>
              <Td className="max-w-[16rem] truncate" title={op.notas}>{op.notas}</Td>
              <Td className="text-right">{roiOperacion(op).toFixed(2)}</Td>
              <Td className="whitespace-nowrap">
                <Button className="mr-2 bg-secondary text-secondary-foreground" onClick={() => onEdit(op)}>Editar</Button>
                {op.id && <Button className="bg-destructive" onClick={() => onDelete(op.id!)}>Eliminar</Button>}
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </div>
  )
}
