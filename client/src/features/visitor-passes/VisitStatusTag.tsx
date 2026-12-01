import { Tag } from 'antd'
import { statusTagClasses } from '../../styles/uiClasses'
import type { VisitStatus } from './visitor-preview-data'

const statusColors: Record<VisitStatus, string> = {
  Scheduled: 'blue',
  'Checked in': 'green',
  'Checked out': 'default',
}

export function VisitStatusTag({
  status,
  prominent = false,
}: {
  status: VisitStatus
  prominent?: boolean
}) {
  return (
    <Tag
      color={statusColors[status]}
      className={
        prominent ? 'm-0 rounded-md px-2.5 py-0.5 text-xs font-semibold' : statusTagClasses
      }
    >
      {status}
    </Tag>
  )
}
