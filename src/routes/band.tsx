import { createFileRoute, redirect } from '@tanstack/react-router'
import BandPage from '@/pages/BandPage'

export const Route = createFileRoute('/band')({
  // Per ora l'unica pagina è la landing di FAULKS: questa rotta rimanda lì.
  beforeLoad: () => {
    throw redirect({ to: '/' })
  },
  component: RouteComponent,
})

function RouteComponent() {
  return <BandPage />
}
