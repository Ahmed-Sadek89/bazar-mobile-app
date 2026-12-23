
import { databases } from '@/lib/appwrite'
import { IRequestPayload, IResponsePayload } from '@/types'
import React, { createContext } from 'react'
import { Models, Query } from 'react-native-appwrite'

interface IAuthorContext {
    getAuthors: (payload: IRequestPayload) => Promise<IResponsePayload>,
    getAuthorById: (id: string) => Promise<Models.DefaultDocument>
}

export const AuthorContext = createContext<IAuthorContext | null>(null)

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!
const AUTHORS_COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_AUTHORS_COLLECTION_ID!

const PAGE_SIZE = 9

const AuthorContextProvider = ({ children }: { children: React.ReactNode }) => {

    const getAuthors = async ({
        search = "",
        page = 1,
        pageSize = PAGE_SIZE,
        category_id = ""
    }: IRequestPayload): Promise<IResponsePayload> => {

        const searchValue = search.trim()

        const queries = [
            Query.orderDesc('$createdAt'),
            Query.limit(pageSize),
            Query.offset((page - 1) * pageSize),
            Query.select([
                '*',
                'category_author_id.name',
            ]),
        ]

        if (searchValue.length > 0) {
            queries.push(Query.search('name', searchValue))
        }

        if (category_id.trim().length > 0) {
            queries.push(Query.equal('category_author_id', category_id))
        }

        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                AUTHORS_COLLECTION_ID,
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
                : 'Failed to get Authors'

            throw new Error(errorPayload)
        }
    }

    const getAuthorById = async (id: string): Promise<Models.DefaultDocument> => {
        try {
            const response = await databases.getDocument(
                DATABASE_ID,
                AUTHORS_COLLECTION_ID,
                id,
                [
                    Query.select([
                        '*',
                        'book_id.*',
                        'category_author_id.*',
                    ]),
                ]
            )

            return response

        } catch (error) {
            const errorPayload = error instanceof Error
                ? error.message
                : 'Failed to get author'

            throw new Error(errorPayload)
        }
    }
    return (
        <AuthorContext.Provider value={{ getAuthors, getAuthorById }}>
            {children}
        </AuthorContext.Provider>
    )
}

export default AuthorContextProvider
