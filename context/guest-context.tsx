import { Redirect } from 'expo-router'
import React from 'react'
import useAuthContext from '../hook/context-hooks/use-auth-context'

const GuestContext = ({ children }: { children: React.ReactNode }) => {
    const { user, isLoading } = useAuthContext()

    if (isLoading) return null

    if (user && user.emailVerification) {
        return <Redirect href="/(protected-groups)/home-screen" />
    }

    return (
        <>
            {children}
        </>
    )
}

export default GuestContext