import { lazy, Suspense } from 'react'
import { useReducedMotion } from './hooks/useReducedMotion'
import { ReducedView } from './components/layout/ReducedView'
const ExperienceStage = lazy(() => import('./components/layout/ExperienceStage'))
export default function App() {
  const reduced = useReducedMotion()
  return reduced ? <ReducedView /> : <Suspense fallback={<div style={{ height: '100svh', background: 'var(--ivory)' }} />}><ExperienceStage /></Suspense>
}
