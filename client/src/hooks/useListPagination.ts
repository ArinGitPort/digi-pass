import { useState } from 'react'
import type { ListPaginationProps } from '../components/common/ListPagination'

export function useListPagination<Item>(items: Item[]) {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const lastPage = Math.max(1, Math.ceil(items.length / pageSize))
  const current = Math.min(page, lastPage)
  const start = (current - 1) * pageSize

  const pagination: ListPaginationProps = {
    current,
    pageSize,
    total: items.length,
    onChange: (nextPage, nextPageSize) => {
      setPage(nextPageSize === pageSize ? nextPage : 1)
      setPageSize(nextPageSize)
    },
  }

  return {
    pageItems: items.slice(start, start + pageSize),
    pagination,
    resetPage: () => setPage(1),
  }
}
