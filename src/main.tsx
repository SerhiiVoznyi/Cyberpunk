import { createRoot } from 'react-dom/client'

import App from './app.tsx'
import { enterApp } from './platform/resolve-app'

createRoot(document.getElementById('root')!).render(<App app={enterApp()} />)
