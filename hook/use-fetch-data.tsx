
import { useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import useToastShow from '@/hook/use-toast-show'
import { IRequestPayload } from '@/types'

interface IUseFetchDataOptions<T> {
    fetchFn: (payload: IRequestPayload) => Promise<T>
    pageSize?: number
    enabled?: boolean
}

const useFetchData = <T,>({
    fetchFn,
    pageSize = 9,
    enabled = true,
}: IUseFetchDataOptions<T>) => {
    const params = useLocalSearchParams<{
        page?: string
        search?: string
        category_id?: string
    }>()

    const toast = useToastShow()

    const page = Number(params.page) || 1
    const search = params.search ?? ''
    const category_id = params.category_id ?? ''

    const [result, setResult] = useState<T | undefined>()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!enabled) {
            setLoading(false)
            return
        }

        let isMounted = true

        const fetchData = async () => {
            try {
                if (!enabled) return
                setError(null)
                setLoading(true)
                const payload = await fetchFn({
                    search,
                    page,
                    pageSize,
                    category_id,
                })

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
    }, [fetchFn, search, page, pageSize, category_id, enabled])

    return {
        error,
        result,
        loading,
    }
}

export default useFetchData
