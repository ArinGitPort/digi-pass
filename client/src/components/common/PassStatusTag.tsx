import { Tag } from 'antd'
import { statusTagClasses } from '../../styles/uiClasses'
import type { PassRequest } from '../../types/pass'
import { getPassStatusDisplay } from '../../utils/pass-display'

export function PassStatusTag({ request }: { request: PassRequest }) {
  const { primary, approvalLabel } = getPassStatusDisplay(request, request.status)
  return (
    <span className="inline-flex flex-wrap gap-1">
      <Tag color={primary.color} className={statusTagClasses}>
        {primary.text}
      </Tag>
      {approvalLabel && <Tag className={statusTagClasses}>{approvalLabel}</Tag>}
    </span>
  )
}
