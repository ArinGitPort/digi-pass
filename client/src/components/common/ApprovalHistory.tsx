import { AuditOutlined } from '@ant-design/icons'
import { Tag, Timeline } from 'antd'
import type { ApprovalStage, PassRequest } from '../../types/pass'
import { approvalStatusLabel, verificationColors } from '../../utils/pass-display'
import { formatRecordDateTime } from '../../utils/record-dates'

const approvalStages: { key: ApprovalStage; label: string }[] = [
  { key: 'Department Head', label: 'Department Head' },
  { key: 'HR', label: 'Human Resources (HR)' },
]

function getStageStatus(
  request: Pick<PassRequest, 'status' | 'approvalHistory'>,
  stage: ApprovalStage,
) {
  const decision = request.approvalHistory?.[stage]
  if (decision) {
    return {
      label: approvalStatusLabel(decision.outcome),
      color:
        decision.outcome === 'Approved'
          ? verificationColors.confirmed
          : verificationColors.exception,
    }
  }
  if (stage === 'HR' && request.approvalHistory?.['Department Head']?.outcome === 'Rejected') {
    return { label: 'Skipped', color: 'default' }
  }
  if (request.status === 'Approved' || request.status === 'Rejected') {
    return { label: 'Decision details unavailable', color: 'default' }
  }
  if (stage === 'Department Head' && request.status === 'Pending HR') {
    return { label: approvalStatusLabel('Approved'), color: verificationColors.confirmed }
  }
  if (stage === 'HR' && request.status === 'Pending Department Head') {
    return {
      label: approvalStatusLabel('Pending Department Head'),
      color: verificationColors.pending,
    }
  }
  return { label: approvalStatusLabel(request.status), color: verificationColors.pending }
}

export function ApprovalHistory({
  request,
}: {
  request: Pick<PassRequest, 'status' | 'approvalHistory'>
}) {
  return (
    <section className="rounded-lg border border-slate-200 p-4">
      <h3 className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-wide text-teal-800 uppercase">
        <AuditOutlined aria-hidden /> Approval history
      </h3>
      <Timeline
        items={approvalStages.map(({ key, label }) => {
          const decision = request.approvalHistory?.[key]
          const stageStatus = getStageStatus(request, key)
          return {
            key,
            color: stageStatus.color === 'default' ? 'gray' : stageStatus.color,
            content: (
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-sm font-semibold text-slate-900">{label}</h4>
                  <Tag color={stageStatus.color} className="m-0">
                    {stageStatus.label}
                  </Tag>
                </div>
                {decision ? (
                  <>
                    <p className="text-sm text-slate-700">
                      {decision.outcome} by <strong>{decision.reviewer.name}</strong>
                    </p>
                    <p className="text-xs text-slate-600">
                      {decision.reviewer.employeeId} · {decision.reviewer.department}
                    </p>
                    <time className="block text-xs text-slate-600" dateTime={decision.decidedAt}>
                      {formatRecordDateTime(decision.decidedAt)}
                    </time>
                    {decision.reason && (
                      <p className="text-sm wrap-anywhere text-slate-700">{decision.reason}</p>
                    )}
                  </>
                ) : (
                  <p className="text-xs text-slate-600">No reviewer or decision time recorded.</p>
                )}
              </div>
            ),
          }
        })}
      />
    </section>
  )
}
