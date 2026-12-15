import { AuthorContext } from '@/context/author-context'
import { useContext } from 'react'

const useAuthorContext = () => {
    const context = useContext(AuthorContext)
    if (!context) {
        throw new Error("useAuthor must be used within a AuthorProvider")
    }

    return context
}

export default useAuthorContext