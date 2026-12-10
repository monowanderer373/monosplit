import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './design.css'
import './denim-paper.css'
import './styles/multicurrency.css'
import App from './App.tsx'
// Whole-app Ticket Stub layer. Gated by html[data-theme="ticket-stub"], loaded
// after App so it resolves behind the lazily imported page styles but wins on
// the extra html[data-theme] + #root specificity.
import './ticket-stub-theme.css'
import { applyPreviewBuildMarker } from './lib/previewBuildMarker'
import { initializeObservability } from './lib/telemetry'

applyPreviewBuildMarker(
  typeof __TABBY_TALLY_DEPLOYMENT_ENVIRONMENT__ === 'string'
    ? __TABBY_TALLY_DEPLOYMENT_ENVIRONMENT__
    : undefined,
)
initializeObservability()
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
