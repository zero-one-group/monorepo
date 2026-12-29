import '@tanstack/react-start' // adds the `server` route option to the types
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/api/health')({
  server: {
    handlers: {
      GET: async () => {
        return Response.json({ ok: true, ts: new Date().toISOString() })
      },
    },
  },
})
