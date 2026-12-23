import { CategoryVendorContext } from '@/context/category-vendor-context'
import { useContext } from 'react'

const useCategoryVendorContext = () => {
    const context = useContext(CategoryVendorContext)
    if (!context) {
        throw new Error("useCategoryVendor must be used within a CategoryVendorProvider")
    }

    return context
}

export default useCategoryVendorContext