import { Pagination } from 'antd'

export type ListPaginationProps = {
  current: number
  pageSize: number
  total: number
  onChange: (page: number, pageSize: number) => void
}

export function ListPagination({ total, ...pagination }: ListPaginationProps) {
  if (total === 0) return null

  return (
    <nav
      aria-label="List pagination"
      className="flex justify-end border-t border-slate-200 px-3 py-3 sm:px-5"
    >
      <Pagination
        {...pagination}
        total={total}
        responsive
        showLessItems
        showSizeChanger={{ 'aria-label': 'Rows per page' }}
        pageSizeOptions={[5, 10, 20, 50]}
        className="max-w-full flex-wrap justify-end gap-y-2"
      />
    </nav>
  )
}
