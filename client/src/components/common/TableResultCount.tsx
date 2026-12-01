import { recordMetadataClasses } from '../../styles/uiClasses'

export function TableResultCount({
  matching,
  total,
  label,
}: {
  matching: number
  total: number
  label: string
}) {
  return (
    <span
      className={`${recordMetadataClasses} whitespace-nowrap`}
      aria-live="polite"
      aria-atomic="true"
    >
      {matching} of {total} {label}
    </span>
  )
}
