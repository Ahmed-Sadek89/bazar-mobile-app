import { AuthContext } from '@/context/auth-context'
import { useContext } from 'react'

const useAuthContext = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error("useAuth must be used within a AuthProvider")
    }

    return context
}

export default useAuthContext