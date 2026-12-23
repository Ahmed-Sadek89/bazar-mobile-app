import { CategoryAuthorContext } from '@/context/category-authors-context'
import { useContext } from 'react'

const useCategoryAuthorContext = () => {
    const context = useContext(CategoryAuthorContext)
    if (!context) {
        throw new Error("useCategoryAuthor must be used within a CategoryAuthorProvider")
    }

    return context
}

export default useCategoryAuthorContext