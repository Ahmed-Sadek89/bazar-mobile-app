import CategoriesWrapper from '@/components/categories'
import BazarView from '@/components/layout/BazarView'
import CategoryBookContextProvider from '@/context/category-books-context'

const Categories = () => {
    return (
        <CategoryBookContextProvider>
            <BazarView >
                <CategoriesWrapper />
            </BazarView>
        </CategoryBookContextProvider>
    )
}

export default Categories