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
    phone: string
}


interface IAuthContext {
    user: IUser | null
    isLoading: boolean
    handleSignIn: ({ email, password }: ISigninPayload) => Promise<IUser>
    handleSignUp: ({ name, email, password }: ISignupPayload) => Promise<void>,
    handleSignout: () => Promise<void>,
    verifyEmail(code: string): Promise<void>
    resendEmailVerification(): Promise<void>
    verifyPhone: (code: string) => Promise<void>,
    resendPhoneVerification: () => Promise<void>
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
            await account.createEmailPasswordSession({ email, password })
            const payload = await account.get()
            setUser(payload)

            if (!payload.emailVerification) {
                await account.createEmailVerificationOTP()
            } else if (!payload.phoneVerification) {
                await account.createPhoneVerification()
            }

            return payload
        } catch (err) {
            const errorPayload = err instanceof Error ? err.message : 'Sign in failed'
            console.log(errorPayload)
            throw new Error(errorPayload)
        }
    }

    const handleSignUp = async ({ name, email, phone, password }: ISignupPayload) => {
        try {
            await account.create({
                userId: ID.unique(),
                email,
                password,
                name
            })
            await account.createEmailPasswordSession({ email, password })
            await account.updatePhone({
                phone,
                password,
            });
            await account.createEmailVerificationOTP()
            const updatedUser = await account.get()
            setUser(updatedUser)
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
            await account.createPhoneVerification()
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


    const verifyPhone = async (code: string) => {
        if (!user) {
            throw new Error('You must be signed in to verify your phone')
        }

        try {
            await account.updatePhoneVerification({
                userId: user.$id,
                secret: code,
            })

            const updatedUser = await account.get()
            setUser(updatedUser)
        } catch (err) {
            const message = err instanceof Error
                ? err.message
                : 'Phone verification failed'

            throw new Error(message)
        }
    }

    const resendPhoneVerification = async () => {
        if (!user) {
            throw new Error('You must be signed in')
        }

        try {
            await account.createPhoneVerification()
        } catch (err) {
            const message = err instanceof Error
                ? err.message
                : 'Failed to resend phone verification'

            throw new Error(message)
        }
    }



    useEffect(() => {
        getInitialUserValue()
    }, [])

    return (
        <AuthContext.Provider value={{
            user,
            isLoading,
            handleSignIn,
            handleSignUp,
            handleSignout,
            verifyEmail,
            resendEmailVerification,
            verifyPhone,
            resendPhoneVerification
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContextProvider
