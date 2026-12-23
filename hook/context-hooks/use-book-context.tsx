import { BookContext } from '@/context/book-context'
import { useContext } from 'react'

const useBookContext = () => {
    const context = useContext(BookContext)
    if (!context) {
        throw new Error("useBook must be used within a BookProvider")
    }

    return context
}

export default useBookContext