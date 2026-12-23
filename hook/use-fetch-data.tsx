
import { useEffect, useState } from 'react'
import useToastShow from '@/hook/use-toast-show'
import { IRequestPayload } from '@/types'

interface ISearchParams {
    page?: number
    pageSize?: number
    search?: string
    category_id?: string
}

interface IUseFetchDataOptions<T> {
    fetchFn: (payload: IRequestPayload) => Promise<T>
    params?: ISearchParams
    enabled?: boolean
}

const useFetchData = <T,>({
    fetchFn,
    params = {},
    enabled = true,
}: IUseFetchDataOptions<T>) => {


    const toast = useToastShow()

    const page = Number(params.page) || 1
    const pageSize = Number(params.pageSize) || 1
    const search = params.search ?? ''
    const category_id = params.category_id ?? ''

    const [result, setResult] = useState<T>()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!enabled) return

        let cancelled = false

        const fetchData = async () => {
            setLoading(true)
            setError(null)

            try {
                const payload = await fetchFn({
                    search,
                    page,
                    pageSize,
                    category_id,
                })

                if (!cancelled) {
                    setResult(payload)
                }
            } catch (err) {
                if (cancelled) return

                const message =
                    err instanceof Error ? err.message : 'Fetch failed'

                setError(message)
                toast(message, 'danger')
            } finally {
                if (!cancelled) {
                    setLoading(false)
                }
            }
        }

        fetchData()

        return () => {
            cancelled = true
        }
    }, [fetchFn, search, page, pageSize, category_id, enabled])

    return { result, loading, error }
}

export default useFetchData
