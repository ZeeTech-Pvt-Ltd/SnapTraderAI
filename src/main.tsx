import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './i18n'
import App from './App.tsx'

const container = document.getElementById('root')!

// Swap out the static above-the-fold shell from index.html in the same frame
// the React tree commits - no visible gap, but first paint no longer waits
// for this bundle.
container.replaceChildren()

createRoot(container).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
