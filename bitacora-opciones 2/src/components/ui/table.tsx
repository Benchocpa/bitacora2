
import * as React from 'react'
export function Table({ children }: { children: React.ReactNode }) { return <table className="w-full text-sm">{children}</table> }
export function Thead({ children }: { children: React.ReactNode }) { return <thead className="bg-muted">{children}</thead> }
export function Tbody({ children }: { children: React.ReactNode }) { return <tbody className="[&>tr:nth-child(even)]:bg-muted/40">{children}</tbody> }
export function Tr({ children }: { children: React.ReactNode }) { return <tr className="border-b last:border-0">{children}</tr> }
export function Th({ children, className='' }: { children: React.ReactNode, className?: string }) { return <th className={`text-left p-2 font-semibold ${className}`}>{children}</th> }
export function Td({ children, className='' }: { children: React.ReactNode, className?: string }) { return <td className={`p-2 align-top ${className}`}>{children}</td> }
