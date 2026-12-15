
import { useEffect, useState } from 'react'
import useToastShow from '@/hook/use-toast-show'
import { Models } from 'react-native-appwrite'

interface IUseFetchArrayOptions {
    fetchFn: () => Promise<Models.DefaultDocument[]>
}

const useFetchArray = ({
    fetchFn
}: IUseFetchArrayOptions) => {
    const toast = useToastShow()
    const [result, setResult] = useState<Models.DefaultDocument[] | undefined>()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let isMounted = true

        const fetchData = async () => {
            try {
                setError(null)
                setLoading(true)
                // setResult(undefined)

                const payload = await fetchFn()

                if (isMounted) {
                    setResult(payload)
                }
            } catch (error) {
                const errorMessage =
                    error instanceof Error
                        ? error.message
                        : 'Fetch failed'

                if (isMounted) {
                    setError(errorMessage)
                    toast(errorMessage, 'danger')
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
    }, [fetchFn])

    return {
        error,
        result,
        loading,
    }
}

export default useFetchArray
