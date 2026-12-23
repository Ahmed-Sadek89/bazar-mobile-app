import useBookContext from '@/hook/context-hooks/use-book-context'
import useFetchData from '@/hook/use-fetch-data'
import { IRequestPayload, IResponsePayload } from '@/types'
import { useEffect, useMemo, useState } from 'react'
import { Models } from 'react-native-appwrite'

const useSearchQueryResult = () => {
    const [books, setBooks] = useState<Models.DefaultDocument[]>([])
    const { getBooks } = useBookContext()
    const fetchFn = useMemo(
        () => (payload: IRequestPayload) =>
            getBooks({
                ...payload,
                orderRandom: true,
            }),
        [getBooks]
    )
    const { result, loading, error } =
        useFetchData<IResponsePayload>({
            fetchFn: fetchFn,
            params: {
                page: 1,
                pageSize: 9
            }
        })
    useEffect(() => {
        if (result) {
            setBooks(result?.data)
        }
    }, [result])

    return {
        books,
        loading,
        error
    }
}

export default useSearchQueryResult