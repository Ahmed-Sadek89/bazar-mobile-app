import { Models } from "react-native-appwrite"

export interface IRequestPayload {
    search?: string,
    page?: number,
    pageSize?: number,
    category_id?: string
}

export interface IResponsePayload {
    data: Models.DefaultDocument[]
    total: number
    page: number
    totalPages: number
}