export type Pagination<TData> = {
  count: number
  next?: string
  previous?: string
  results: TData[]
}

export type TableParams = {
  sort_by?: string
  sort_order?: string
  page: number
  limit: number
  search?: string
  [key: string]: string | number | undefined | boolean
}
