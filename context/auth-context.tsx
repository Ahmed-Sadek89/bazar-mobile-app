import { supabase } from '@/lib/supabase'
import type { AuthError, User } from '@supabase/supabase-js'
import React, { createContext, useEffect, useState } from 'react'

export interface IUser {
    $id: string
    email: string
    phone: string
    name: string
    emailVerification: boolean
    phoneVerification: boolean
}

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

function toErrorMessage(err: unknown, fallback: string) {
    if (err instanceof Error && err.message) return err.message
    return fallback
}

function isEmailNotConfirmed(error: AuthError) {
    return error.code === 'email_not_confirmed'
        || /email not confirmed/i.test(error.message)
}

function mapUser(user: User): IUser {
    const metadata = user.user_metadata ?? {}
    const phone = user.phone
        || (typeof metadata.phone === 'string' ? metadata.phone : '')
    const name = typeof metadata.name === 'string' ? metadata.name : ''

    return {
        $id: user.id,
        email: user.email ?? '',
        phone,
        name,
        emailVerification: Boolean(user.email_confirmed_at),
        phoneVerification: Boolean(user.phone_confirmed_at),
    }
}

async function sendPhoneVerification(phone: string) {
    const { error } = await supabase.auth.updateUser({ phone })
    if (error) throw error
}

async function sendEmailVerificationCode(email: string) {
    const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
    })
    if (error) throw error
}

async function verifyEmailCode(email: string, code: string) {
    const { data, error } = await supabase.auth.verifyOtp({
        email,
        token: code,
        type: 'email',
    })
    if (error) throw error
    if (!data.user) throw new Error('Email verification failed')
    return data.user
}

const AuthContextProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<IUser | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    const handleSignIn = async ({ email, password }: ISigninPayload) => {
        if (!email || !password) {
            throw new Error('Email and password are required')
        }

        try {
            const { data, error } = await supabase.auth.signInWithPassword({ email, password })

            if (error) {
                if (isEmailNotConfirmed(error)) {
                    await sendEmailVerificationCode(email)

                    const pendingUser: IUser = {
                        $id: '',
                        email,
                        phone: '',
                        name: '',
                        emailVerification: false,
                        phoneVerification: false,
                    }
                    setUser(pendingUser)
                    return pendingUser
                }
                throw error
            }

            if (!data.user) {
                throw new Error('Sign in failed')
            }

            let payload = mapUser(data.user)

            if (payload.emailVerification && !payload.phoneVerification && payload.phone) {
                await sendPhoneVerification(payload.phone)
                const { data: refreshed, error: refreshError } = await supabase.auth.getUser()
                if (refreshError) throw refreshError
                if (refreshed.user) payload = mapUser(refreshed.user)
            }

            setUser(payload)
            return payload
        } catch (err) {
            const errorPayload = toErrorMessage(err, 'Sign in failed')
            console.log(errorPayload)
            throw new Error(errorPayload)
        }
    }

    const handleSignUp = async ({ name, email, phone, password }: ISignupPayload) => {
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: { name, phone },
                },
            })

            if (error) throw error
            if (!data.user) throw new Error('Sign up failed')

            if (data.user.identities && data.user.identities.length === 0) {
                throw new Error('An account with this email already exists')
            }

            let payload = mapUser(data.user)
            if (!payload.email) payload.email = email

            if (!payload.emailVerification) {
                if (!data.user.confirmation_sent_at) {
                    await sendEmailVerificationCode(email)
                }
            } else if (!payload.phoneVerification && phone) {
                await sendPhoneVerification(phone)
                const { data: refreshed, error: refreshError } = await supabase.auth.getUser()
                if (refreshError) throw refreshError
                if (refreshed.user) payload = mapUser(refreshed.user)
            }

            setUser(payload)
        } catch (err) {
            const errorPayload = toErrorMessage(err, 'Sign up failed')
            console.log(errorPayload)
            throw new Error(errorPayload)
        }
    }

    const handleSignout = async () => {
        try {
            const { error } = await supabase.auth.signOut()
            if (error) throw error
            setUser(null)
        } catch (err) {
            const errorPayload = toErrorMessage(err, 'Sign out failed')
            console.log(errorPayload)
            throw new Error(errorPayload)
        }
    }

    async function verifyEmail(code: string) {
        const email = user?.email
        if (!email) {
            throw new Error('You must be signed in to verify your email')
        }

        try {
            const verifiedUser = await verifyEmailCode(email, code)
            let payload = mapUser(verifiedUser)
            if (!payload.phoneVerification && payload.phone) {
                await sendPhoneVerification(payload.phone)
                const { data: refreshed, error: refreshError } = await supabase.auth.getUser()
                if (refreshError) throw refreshError
                if (refreshed.user) payload = mapUser(refreshed.user)
            }

            setUser(payload)
        } catch (err) {
            const errorPayload = toErrorMessage(err, 'Email verification failed')
            console.log(errorPayload)
            throw new Error(errorPayload)
        }
    }

    async function resendEmailVerification() {
        const email = user?.email
        if (!email) {
            throw new Error('You must be signed in to verify your email')
        }

        try {
            await sendEmailVerificationCode(email)
        } catch (err) {
            throw new Error(toErrorMessage(err, 'Failed to resend verification email'))
        }
    }

    const verifyPhone = async (code: string) => {
        const phone = user?.phone
        if (!phone) {
            throw new Error('You must be signed in to verify your phone')
        }

        try {
            const { data, error } = await supabase.auth.verifyOtp({
                phone,
                token: code,
                type: 'phone_change',
            })
            if (error) throw error
            if (!data.user) throw new Error('Phone verification failed')

            setUser(mapUser(data.user))
        } catch (err) {
            throw new Error(toErrorMessage(err, 'Phone verification failed'))
        }
    }

    const resendPhoneVerification = async () => {
        const phone = user?.phone
        if (!phone) {
            throw new Error('You must be signed in')
        }

        try {
            await sendPhoneVerification(phone)
        } catch (err) {
            throw new Error(toErrorMessage(err, 'Failed to resend phone verification'))
        }
    }

    useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
            if (session?.user) {
                setUser(mapUser(session.user))
            } else if (event === 'SIGNED_OUT') {
                setUser((current) => (
                    current && !current.emailVerification ? current : null
                ))
            }
            setIsLoading(false)
        })

        return () => subscription.unsubscribe()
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
