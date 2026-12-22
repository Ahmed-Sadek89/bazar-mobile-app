
import { databases } from '@/lib/appwrite'
import { IRequestPayload, IResponsePayload } from '@/types'
import React, { createContext } from 'react'
import { Models, Query } from 'react-native-appwrite'

interface IBookContext {
    getBookById: (id: string) => Promise<Models.DefaultDocument>,
    getBooks: (payload: IRequestPayload & { orderRandom?: boolean }) => Promise<IResponsePayload>,
    getTopBooksDiscounted: () => Promise<Models.DefaultDocument[]>
}

export const BookContext = createContext<IBookContext | null>(null)

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!
const BOOKS_COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_BOOKS_COLLECTION_ID!

const PAGE_SIZE = 9

const BookContextProvider = ({ children }: { children: React.ReactNode }) => {

    const getBooks = async ({
        search = "",
        page = 1,
        pageSize = PAGE_SIZE,
        category_id = "",
        orderRandom = false
    }: IRequestPayload & { orderRandom?: boolean }): Promise<IResponsePayload> => {

        const searchValue = search.trim()

        const queries = [
            Query.limit(pageSize),
            Query.offset((page - 1) * pageSize),
            orderRandom ? Query.orderRandom() : Query.orderDesc("$createdAt")
        ]

        if (searchValue.length > 0) {
            queries.push(Query.search('name', searchValue))
        }

        if (category_id.trim().length > 0) {
            queries.push(Query.equal('category_book_id', category_id))
        }

        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                BOOKS_COLLECTION_ID,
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
                : 'Failed to get books'

            throw new Error(errorPayload)
        }
    }

    const getTopBooksDiscounted = async (): Promise<Models.DefaultDocument[]> => {


        const queries = [

            Query.greaterThanEqual('discount', 50),
            Query.lessThanEqual('discount', 75),
            Query.orderRandom(),
            Query.limit(5),
        ]


        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                BOOKS_COLLECTION_ID,
                queries
            )

            return response.documents

        } catch (error) {

            const errorPayload = error instanceof Error
                ? error.message
                : 'Failed to get discounted books'

            throw new Error(errorPayload)
        }
    }

    const getBookById = async (id: string): Promise<Models.DefaultDocument> => {
        try {
            const response = await databases.getDocument(
                DATABASE_ID,
                BOOKS_COLLECTION_ID,
                id,
                [
                    Query.select([
                        '*',
                        'author_id.id',
                        'author_id.name',
                        'author_id.image_url',
                        'author_id.category_author_id.name',
                        'vendor_id.image_url',
                        'vendor_id.name',
                        'category_book_id.name',
                    ]),
                ]
            )

            return response

        } catch (error) {
            const errorPayload = error instanceof Error
                ? error.message
                : 'Failed to get book'

            throw new Error(errorPayload)
        }
    }

    return (
        <BookContext.Provider
            value={{
                getBookById,
                getBooks,
                getTopBooksDiscounted
            }}
        >
            {children}
        </BookContext.Provider>
    )
}

export default BookContextProvider
