
import { databases } from '@/lib/appwrite'
import { IRequestPayload, IResponsePayload } from '@/types'
import React, { createContext } from 'react'
import { Query } from 'react-native-appwrite'

interface ICategoryVendorContext {
    getCategoryVendors: (payload: IRequestPayload) => Promise<IResponsePayload>
}

export const CategoryVendorContext = createContext<ICategoryVendorContext | null>(null)

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!
const CATEGORY_VENDORS_COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_CATEGORY_VENDORS_COLLECTION_ID!

const PAGE_SIZE = 9

const CategoryVendorContextProvider = ({ children }: { children: React.ReactNode }) => {

    const getCategoryVendors = async ({
        search = "",
        page = 1,
        pageSize = PAGE_SIZE,
    }: IRequestPayload): Promise<IResponsePayload> => {

        const searchValue = search.trim()

        const queries = [
            Query.orderDesc('$createdAt'),
            Query.limit(pageSize),
            Query.offset((page - 1) * pageSize),
        ]

        if (searchValue.length > 0) {
            queries.push(Query.search('name', searchValue))
        } 

        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                CATEGORY_VENDORS_COLLECTION_ID,
                queries
            )

            return {
                data: response.documents,
                total: response.total,
                page,
                totalPages: Math.ceil(response.total / pageSize),
            }

        } catch (error) {

            const errorPayload = error instanceof Error
                ? error.message
                : 'Failed to get category vendors'

            throw new Error(errorPayload)
        }
    }

    return (
        <CategoryVendorContext.Provider value={{ getCategoryVendors }}>
            {children}
        </CategoryVendorContext.Provider>
    )
}

export default CategoryVendorContextProvider
