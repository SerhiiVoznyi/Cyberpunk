import { dirname, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import express from 'express'

const root = join(dirname(fileURLToPath(import.meta.url)), 'dist')
const app = express()

// Behind a host's load balancer set TRUST_PROXY (a hop count or a list of proxy addresses) so
// req.ip reads the client from X-Forwarded-For instead of the proxy.
const trustProxy = process.env.TRUST_PROXY ?? 'loopback, linklocal, uniquelocal'
app.set('trust proxy', /^\d+$/.test(trustProxy) ? Number(trustProxy) : trustProxy)

app.get('/api/client', (req, res) => {
  res.set('Cache-Control', 'no-store')
  res.json({ ip: (req.ip ?? '').replace(/^::ffff:/, '') || null })
})

app.use(express.static(root, { index: false, redirect: false }))

/** Languages with their own shell, built by plugins/localized-html.ts; the rest get the English one. */
const LOCALE_PREFIX = /^\/(uk|pl)(?=\/|$)/i

app.use((req, res) => {
  if (req.method !== 'GET' || extname(req.path)) {
    res.status(404).end()
    return
  }
  const locale = LOCALE_PREFIX.exec(req.path)?.[1].toLowerCase() ?? ''
  res.sendFile(join(root, locale, 'index.html'))
})

const port = Number(process.env.PORT) || 3000
app.listen(port, () => console.log(`Serving dist on port ${port}`))
