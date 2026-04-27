import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight">Inboxly</h1>
        <p className="text-muted-foreground">
          Foundation ready. Phase 0 complete.
        </p>
      </div>
    </main>
  )
}
