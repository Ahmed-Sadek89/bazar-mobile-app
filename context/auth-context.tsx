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
    name: string,
}

export interface IChangePassowrd {
    userId: string, secret: string, password: string
}

interface IAuthContext {
    user: IUser | null
    isLoading: boolean
    handleSignIn: ({ email, password }: ISigninPayload) => Promise<IUser>
    handleSignUp: ({ name, email, password }: ISignupPayload) => Promise<void>,
    handleSignout: () => Promise<void>,
    verifyEmail(code: string): Promise<void>
    resendEmailVerification(): Promise<void>,
    sendRecoveryEmailOTP(email: string): Promise<Models.Token>,
    changePassword({ userId, secret, password }: IChangePassowrd): Promise<Models.Token>
}

export const AuthContext = createContext<IAuthContext | null>(null)

const AuthContextProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<IUser | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    const handleSignIn = async ({ email, password }: ISigninPayload) => {
        if (!email || !password) {
            throw new Error('Email and password are required')
        }

        try {
            await account.deleteSession({ sessionId: 'current' }).catch(err => { console.log({ err }) })
            await account.createEmailPasswordSession({ email, password })
            const payload = await account.get()

            if (!payload.emailVerification) {
                await account.createEmailVerificationOTP()
            }
            setUser(payload)
            return payload
        } catch (err) {
            const errorPayload = err instanceof Error ? err.message : 'Sign in failed'
            console.log(errorPayload)
            throw new Error(errorPayload)
        }
    }

    const handleSignUp = async ({ name, email, password }: ISignupPayload) => {

        try {
            await account.deleteSession({ sessionId: 'current' }).catch(() => { })

            await account.create({
                userId: ID.unique(),
                email,
                password,
                name,
            })
            await account.createEmailPasswordSession({ email, password })
            await account.createEmailVerificationOTP()
            const updatedUser = await account.get()
            setUser(updatedUser)
        } catch (err) {
            const errorPayload = err instanceof Error ? err.message : 'Sign up failed'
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
        } catch {
            setUser(null)
        } finally {
            setIsLoading(false)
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


    async function sendRecoveryEmailOTP(email: string) {
        try {
            const response = await account.createRecoveryOTP({
                email,
                phrase: true
            })

            console.log({ response });
            return response
        } catch (error) {
            const errorPayload = error instanceof Error
                ? error.message
                : 'Failed to resend verification email recovery'

            throw new Error(errorPayload)
        }

    }

    async function changePassword({ userId, secret, password }: IChangePassowrd) {
        try {
            return await account.updateRecoveryOTP({
                userId,
                secret, // otp
                password, // new password
            });
        } catch (error) {
            const errorPayload = error instanceof Error
                ? error.message
                : 'Failed to Change password'

            throw new Error(errorPayload)
        }

    }

    return (
        <AuthContext.Provider value={{
            user,
            isLoading,
            handleSignIn,
            handleSignUp,
            handleSignout,
            verifyEmail,
            resendEmailVerification,
            sendRecoveryEmailOTP,
            changePassword
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContextProvider
