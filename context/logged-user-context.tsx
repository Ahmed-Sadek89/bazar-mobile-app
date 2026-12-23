import { Redirect } from 'expo-router'
import React from 'react'
import useAuthContext from '../hook/context-hooks/use-auth-context'

const LoggedUserContext = ({ children }: { children: React.ReactNode }) => {
    const { user, isLoading } = useAuthContext()

    if (isLoading) return null

    if (!user) {
        return <Redirect href="/(on-boarding)" />
    }
    if (user && !user.emailVerification) {
        return <Redirect href="/(auth)/verify-email" />
    }
    return (
        <>
            {children}
        </>
    )
}

export default LoggedUserContext