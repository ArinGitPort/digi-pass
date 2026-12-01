import { SearchOutlined } from '@ant-design/icons'
import { Input, Select } from 'antd'

type SearchFilterBarProps<Filter extends string> = {
  searchLabel: string
  query: string
  onQueryChange: (query: string) => void
  filterLabel: string
  filterPlaceholder: string
  filterOptions: { label: string; value: Filter }[]
  filterValue: Filter | undefined
  onFilterChange: (value: Filter | undefined) => void
}

export function SearchFilterBar<Filter extends string>({
  searchLabel,
  query,
  onQueryChange,
  filterLabel,
  filterPlaceholder,
  filterOptions,
  filterValue,
  onFilterChange,
}: SearchFilterBarProps<Filter>) {
  return (
    <div
      role="search"
      aria-label={searchLabel}
      className="grid gap-2.5 sm:grid-cols-[minmax(0,1fr)_13rem]"
    >
      <Input
        allowClear
        aria-label={searchLabel}
        placeholder={searchLabel}
        prefix={<SearchOutlined aria-hidden />}
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
      <Select<Filter | undefined>
        allowClear
        aria-label={filterLabel}
        className="w-full"
        placeholder={filterPlaceholder}
        options={filterOptions}
        value={filterValue}
        onChange={onFilterChange}
      />
    </div>
  )
}
