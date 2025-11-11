
import * as React from 'react'
export function Dialog({ open, onOpenChange, children }: { open: boolean, onOpenChange: (v: boolean) => void, children: React.ReactNode }) {
  return open ? (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={() => onOpenChange(false)}></div>
      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-card text-card-foreground shadow-lg border">{children}</div>
    </div>
  ) : null
}
export function DialogHeader({ children }: { children: React.ReactNode }) { return <div className="p-4 border-b">{children}</div> }
export function DialogContent({ children }: { children: React.ReactNode }) { return <div className="p-4">{children}</div> }
export function DialogFooter({ children }: { children: React.ReactNode }) { return <div className="p-4 border-t flex justify-end gap-2">{children}</div> }
