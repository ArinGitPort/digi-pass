import { Tag } from 'antd'
import { statusTagClasses } from '../../styles/uiClasses'
import type { VisitStatus } from './visitor-preview-data'
import { verificationColors } from '../../utils/pass-display'

const statusColors: Record<VisitStatus, string> = {
  Scheduled: verificationColors.pending,
  'Checked in': verificationColors.inProgress,
  'Checked out': verificationColors.confirmed,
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
