export interface ApiSingleResponse<T> {
    data: T
}

export interface PageInformation {
    page: number
    pageSize: number
    totalPage: number
    totalData: number
}

export interface ApiListResponse<T> {
    data: T[]
    pageInformation: PageInformation
}


