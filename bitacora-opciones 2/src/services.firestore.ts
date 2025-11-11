
import { db } from '@/firebase'
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot, query, orderBy } from 'firebase/firestore'
import { Operacion } from '@/types'

const COL = 'operaciones'

export function listenOperaciones(cb: (ops: Operacion[]) => void) {
  const q = query(collection(db, COL), orderBy('fechaInicio', 'desc'))
  return onSnapshot(q, (snap) => {
    const data = snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })) as Operacion[]
    cb(data)
  })
}

export async function addOperacion(op: Operacion) {
  const ref = await addDoc(collection(db, COL), op as any)
  return ref.id
}

export async function updateOperacion(id: string, op: Partial<Operacion>) {
  const ref = doc(db, COL, id)
  await updateDoc(ref, op as any)
}

export async function deleteOperacion(id: string) {
  const ref = doc(db, COL, id)
  await deleteDoc(ref)
}
