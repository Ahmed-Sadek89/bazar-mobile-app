import { Redirect } from 'expo-router'
import React from 'react'
import useAuthContext from '../hook/use-auth-context'

const GuestContext = ({ children }: { children: React.ReactNode }) => {
    const { user, isLoading } = useAuthContext()

    if (isLoading) return null

    if (user && user.emailVerification) {
        return <Redirect href="/(home)/homepage" />
    }

    return (
        <>
            {children}
        </>
    )
}

export default GuestContext