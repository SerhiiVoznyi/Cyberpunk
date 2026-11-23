import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Connect, Plugin } from 'vite'

const ROUTE = '/api/client'

const addressOf = (request: IncomingMessage) => {
  const forwarded = request.headers['x-forwarded-for']
  const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)
    ?.split(',')[0]
    ?.trim()
  return (first || request.socket.remoteAddress || '').replace(/^::ffff:/, '') || null
}

const middleware: Connect.NextHandleFunction = (
  request: IncomingMessage,
  response: ServerResponse,
  next,
) => {
  if (request.url?.split('?')[0] !== ROUTE) return next()
  response.setHeader('Content-Type', 'application/json')
  response.setHeader('Cache-Control', 'no-store')
  response.end(JSON.stringify({ ip: addressOf(request) }))
}

/** Answers `/api/client` in `vite dev` and `vite preview` the way `server.js` does in production. */
export const clientAddress = (): Plugin => ({
  name: 'client-address',
  configureServer(server) {
    server.middlewares.use(middleware)
  },
  configurePreviewServer(server) {
    server.middlewares.use(middleware)
  },
})
