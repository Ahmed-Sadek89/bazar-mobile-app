import { VendorContext } from '@/context/vendor-context'
import { useContext } from 'react'

const useVendorContext = () => {
    const context = useContext(VendorContext)
    if (!context) {
        throw new Error("useVendor must be used within a VendorProvider")
    }

    return context
}

export default useVendorContext