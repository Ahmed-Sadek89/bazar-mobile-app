import { CategoryBookContext } from '@/context/category-books-context'
import { useContext } from 'react'

const useCategoryBookContext = () => {
    const context = useContext(CategoryBookContext)
    if (!context) {
        throw new Error("useCategoryBook must be used within a CategoryBookProvider")
    }

    return context
}

export default useCategoryBookContext