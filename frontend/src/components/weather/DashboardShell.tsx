import type { ReactNode } from 'react'

interface DashboardShellProps {
  children: ReactNode
  statusText: string
}

export function DashboardShell({ children, statusText }: DashboardShellProps) {
  return (
    <main className="min-h-screen bg-[#121212] px-4 py-5 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-2.5rem)] w-full max-w-6xl flex-col gap-5 rounded-[8px] bg-[#181818] p-4 shadow-[rgba(0,0,0,0.5)_0px_8px_24px] sm:p-5">
        <p className="sr-only" role="status" aria-live="polite">
          {statusText}
        </p>
        {children}
      </div>
    </main>
  )
}
