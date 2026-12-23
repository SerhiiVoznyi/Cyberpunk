import { createRoot } from 'react-dom/client'

import { loadApp } from './app.tsx'
import { enterApp } from './platform/resolve-app'

const root = createRoot(document.getElementById('root')!)

void loadApp(enterApp()).then((app) => root.render(app))
