
import * as React from 'react'
export function Select({ value, onChange, children, className = '' }: { value: string, onChange: (v: string) => void, children: React.ReactNode, className?: string }) {
  return (
    <select className={`h-10 w-full rounded-md border bg-background px-3 text-sm ${className}`} value={value} onChange={(e) => onChange(e.target.value)}>
      {children}
    </select>
  )
}
export const Option = (props: React.OptionHTMLAttributes<HTMLOptionElement>) => <option {...props} />
