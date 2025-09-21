import React from 'react'
import { Card, CardContent } from '@/components/ui/card'

interface AppShellProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
}

export function AppShell({ children, title, subtitle }: AppShellProps) {
  return (
    <div className="app-shell">
      <div className="container mx-auto px-4 py-8">
        {(title || subtitle) && (
          <div className="text-center mb-8">
            {title && <h1 className="text-4xl font-bold mb-2">{title}</h1>}
            {subtitle && <p className="text-xl text-muted-foreground">{subtitle}</p>}
          </div>
        )}

        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </div>
    </div>
  )
}

