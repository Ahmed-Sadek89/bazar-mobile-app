import { account } from '@/lib/appwrite'
import React, { createContext, useEffect, useState } from 'react'
import { ID, Models } from 'react-native-appwrite'


export interface IUser extends Models.User<{
    [key: string]: any;
}> { }

export interface ISigninPayload {
    email: string,
    password: string
}

export interface ISignupPayload extends ISigninPayload {
    name: string
}


interface IAuthContext {
    user: IUser | null
    handleSignIn: ({ email, password }: ISigninPayload) => Promise<void>
    handleSignUp: ({ name, email, password }: ISignupPayload) => Promise<void>,
    handleSignout: () => Promise<void>,
    verifyEmail(code: string): Promise<void>
    resendEmailVerification(): Promise<void>
}

export const AuthContext = createContext<IAuthContext | null>(null)

const AuthContextProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<IUser | null>(null)

    const handleSignIn = async ({ email, password }: ISigninPayload) => {
        if (!email || !password) return
        try {
            await account.createEmailPasswordSession({ email, password })
            const payload = await account.get()
            setUser(payload)
        } catch (err) {
            const errorPayload = err instanceof Error ? err.message : 'Sign in failed'
            console.log(errorPayload)
            throw new Error(errorPayload)
        }
    }

    const handleSignUp = async ({ name, email, password }: ISignupPayload) => {
        try {
            await account.create({
                userId: ID.unique(),
                email,
                password,
                name
            })
            await account.createEmailPasswordSession({ email, password })
            const updatedUser = await account.get()
            setUser(updatedUser)
            await account.createEmailVerificationOTP()
        } catch (err) {
            const errorPayload = err instanceof Error ? err.message : 'Sign in failed'
            console.log(errorPayload)
            throw new Error(errorPayload)
        }
    }

    const handleSignout = async () => {
        try {
            await account.deleteSession({ sessionId: 'current' })
            setUser(null)
        } catch (err) {
            const errorPayload = err instanceof Error ? err.message : 'Sign out failed'
            console.log(errorPayload)
            throw new Error(errorPayload)
        }
    }

    async function getInitialUserValue() {
        try {
            const user = await account.get()
            console.log({ user })
            setUser(user)
        } catch (err) {
            const errorPayload = err instanceof Error ? err.message : 'User not found'
            console.log(errorPayload)
            throw new Error(errorPayload)
        }
    }

    async function verifyEmail(
        code: string
    ) {
        if (!user) {
            throw new Error('You must be signed in to verify your email')
        }
        try {
            const userId = user.$id
            await account.updateEmailVerificationOTP({
                userId,
                secret: code,
            })
            const updatedUser = await account.get()
            setUser(updatedUser)
        } catch (err) {
            const errorPayload = err instanceof Error ? err.message : 'Email verification failed'
            console.log(errorPayload)
            throw new Error(errorPayload)
        }
    }

    async function resendEmailVerification() {
        if (!user) {
            throw new Error('You must be signed in to verify your email')
        }
        try {
            await account.createEmailVerificationOTP()
        } catch (err) {
            const errorPayload = err instanceof Error
                ? err.message
                : 'Failed to resend verification email'

            throw new Error(errorPayload)
        }
    }

    useEffect(() => {
        getInitialUserValue()
    }, [])

    return (
        <AuthContext.Provider value={{
            user,
            handleSignIn,
            handleSignUp,
            handleSignout,
            verifyEmail,
            resendEmailVerification
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContextProvider