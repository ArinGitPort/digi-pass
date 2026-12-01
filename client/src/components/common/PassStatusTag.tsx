import { Tag } from 'antd'
import { statusTagClasses } from '../../styles/uiClasses'
import type { PassStatus } from '../../types/pass'

const statusColors: Record<PassStatus, string> = {
  'Pending Department Head': 'gold',
  'Pending HR': 'blue',
  Approved: 'green',
  Rejected: 'red',
}

export function PassStatusTag({ status }: { status: PassStatus }) {
  return (
    <Tag color={statusColors[status]} className={statusTagClasses}>
      {status}
    </Tag>
  )
}
