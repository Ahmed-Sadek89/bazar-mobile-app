
import { useEffect, useState } from 'react'
import useToastShow from '@/hook/use-toast-show'
import { Models } from 'react-native-appwrite'

interface IUseFetchObjectOptions<T> {
    fetchFn: (payload: string) => Promise<T>
    payload: string
}

const useFetchObject = <T extends Models.DefaultDocument>({
    fetchFn,
    payload,
}: IUseFetchObjectOptions<T>) => {
    const toast = useToastShow()

    const [result, setResult] = useState<T | undefined>()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!payload) {
            setResult(undefined)
            setLoading(false)
            setError(null)
            return
        }

        let isMounted = true

        const fetchData = async () => {
            try {
                setLoading(true)
                setError(null)

                const response = await fetchFn(payload)

                if (isMounted) {
                    setResult(response)
                }
            } catch (error) {
                const message = error instanceof Error
                    ? error.message
                    : 'Fetch failed'

                if (isMounted) {
                    setError(message)
                    setResult(undefined)
                    toast(message, 'danger')
                }
            } finally {
                if (isMounted) {
                    setLoading(false)
                }
            }
        }

        fetchData()

        return () => {
            isMounted = false
        }
    }, [fetchFn, payload])

    return { result, loading, error }
}

export default useFetchObject
