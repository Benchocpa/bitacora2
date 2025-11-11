
import * as React from 'react'
export function Button({ className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium bg-primary text-primary-foreground shadow hover:opacity-90 disabled:opacity-50 ${className}`} {...props} />
}
