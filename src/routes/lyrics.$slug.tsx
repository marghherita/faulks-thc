import LyricsDetailPage from '@/pages/LyricsDetailPage'
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/lyrics/$slug')({
    // Per ora l'unica pagina è la landing di FAULKS: questa rotta rimanda lì.
    beforeLoad: () => {
        throw redirect({ to: '/' })
    },
    component: RouteComponent,
})

function RouteComponent() {
    const { slug } = Route.useParams()
    return <LyricsDetailPage slug={slug} />
}