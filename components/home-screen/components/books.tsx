import useBookContext from '@/hook/use-book-context'
import useFetchData from '@/hook/use-fetch-data'
import { IResponsePayload } from '@/types'
import { View, Text } from 'react-native'

const Books = () => {
    const { getBooks } = useBookContext()
    const { result, loading, error } =
        useFetchData<IResponsePayload>({
            fetchFn: getBooks,
            pageSize: 9,
        })
        
    console.log({ result, loading, error })
    return (
        <View>
            <Text>Books</Text>
        </View>
    )
}

export default Books