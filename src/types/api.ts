/** Girandole wraps every response body in a `results` field. */
export interface ApiResponse<T> {
    results: T
}
