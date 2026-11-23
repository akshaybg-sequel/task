// Same fields as backend dto/ErrorResponse.java
export interface ErrorResponse {
  status: number
  message: string
}

// What Spring sends for Page<...>  (the /search, /user/{id}, /completed endpoints).
// T is the blank: Page<User> or Page<Task>.
export interface Page<T> {
  content: T[]          // the items on this page
  totalElements: number // items across ALL pages
  totalPages: number
  number: number        // current page index, starts at 0
  size: number          // page size
  first: boolean
  last: boolean
  empty: boolean
}

// Optional paging values we can pass: ?page=0&size=10&sort=title,asc
export interface PageOptions {
  page?: number
  size?: number
  sort?: string
}
