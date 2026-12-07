import { createFileRoute, redirect } from '@tanstack/react-router'
import AlertPage from '@/pages/AlertPage'

export const Route = createFileRoute('/alert')({
    // Per ora l'unica pagina è la landing di FAULKS: questa rotta rimanda lì.
    beforeLoad: () => {
        throw redirect({ to: '/' })
    },
    component: RouteComponent,
})

function RouteComponent() {
    return <AlertPage />
}
