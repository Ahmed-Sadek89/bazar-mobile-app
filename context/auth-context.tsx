import { account } from '@/lib/appwrite'
import React, { createContext, useEffect, useState } from 'react'
import { Models } from 'react-native-appwrite'


export interface IUser extends Models.User<{
    [key: string]: any;
}> { }

export interface ISigninPayload {
    email: string,
    password: string
}

export interface ISignupPayload extends ISigninPayload {
    username: string
}


interface IAuthContext {
    user: IUser | null
    handleSignIn: ({ email, password }: ISigninPayload) => Promise<void>
    // handleSignUp: ({ username, email, password }: ISignupPayload) => Promise<void>,
    handleSignout: () => Promise<void>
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
            console.error(errorPayload)
            throw new Error(errorPayload)
        }
    }

    // const handleSignUp = async ({ username, email, password }: ISignupPayload) => {
    //     if (!username || !email || !password) return
    //     try {
    //         await account.create({
    //             userId: ID.unique(),
    //             email,
    //             password,
    //             name: username,
    //         })
    //         const payload = await account.createEmailPasswordSession({ email, password })
    //         setUser(payload)

    //     } catch (err) {
    //         const errorPayload = err instanceof Error ? err.message : 'Sign in failed'
    //         console.error(errorPayload)
    //         throw new Error(errorPayload)
    //     }
    // }

    const handleSignout = async () => {
        try {
            await account.deleteSession({ sessionId: 'current' })
            setUser(null)
        } catch (err) {
            const errorPayload = err instanceof Error ? err.message : 'Sign out failed'
            console.error(errorPayload)
            throw new Error(errorPayload)
        }
    }

    async function getInitialUserValue() {
        try {
            const user = await account.get()
            console.log({ user })
            setUser(user)
        } catch (error) {
            console.log("no user logged in!")
        }
    }

    useEffect(() => {
        getInitialUserValue()
    }, [])

    return (
        <AuthContext.Provider value={{
            user,
            handleSignIn,
            // handleSignUp,
            handleSignout
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContextProvider