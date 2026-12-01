import { Tag } from 'antd'
import type { PassStatus } from '../../types/pass'

const statusColors: Record<PassStatus, string> = {
  'Pending Department Head': 'gold',
  'Pending HR': 'blue',
  Approved: 'green',
  Rejected: 'red',
}

export function PassStatusTag({ status }: { status: PassStatus }) {
  return (
    <Tag
      color={statusColors[status]}
      className="m-0 rounded-[5px] border-0 px-[7px] py-[2px] text-[9px] font-semibold"
    >
      {status}
    </Tag>
  )
}
