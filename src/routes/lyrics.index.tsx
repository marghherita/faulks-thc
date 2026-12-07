import LyricsPage from '@/pages/LyricsPage'
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/lyrics/')({
  // Per ora l'unica pagina è la landing di FAULKS: questa rotta rimanda lì.
  beforeLoad: () => {
    throw redirect({ to: '/' })
  },
  component: RouteComponent,
})

function RouteComponent() {
  return <LyricsPage />
}
