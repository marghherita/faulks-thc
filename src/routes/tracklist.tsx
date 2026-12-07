import AlertPage from '@/pages/AlertPage'
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/tracklist')({
  // Per ora l'unica pagina è la landing di FAULKS: questa rotta rimanda lì.
  beforeLoad: () => {
    throw redirect({ to: '/' })
  },
  component: RouteComponent,
})

function RouteComponent() {
  return <AlertPage />;
}
