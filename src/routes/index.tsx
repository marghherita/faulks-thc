import FaulksLandingPage from '@/pages/FaulksLandingPage'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <FaulksLandingPage />
}
