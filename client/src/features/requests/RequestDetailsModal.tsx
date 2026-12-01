import { AuditOutlined, FileTextOutlined } from '@ant-design/icons'
import { Button, Modal, Tag, Timeline } from 'antd'
import { PassStatusTag } from '../../components/common/PassStatusTag'
import type { ApprovalStage, PassRequest } from '../../types/pass'

const approvalStages: { key: ApprovalStage; label: string }[] = [
  { key: 'Department Head', label: 'Department Head' },
  { key: 'HR', label: 'Human Resources (HR)' },
]

const decisionTimeFormatter = new Intl.DateTimeFormat('en-SG', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Singapore',
})

function getStageStatus(request: PassRequest, stage: ApprovalStage) {
  const decision = request.approvalHistory?.[stage]
  if (decision) {
    return { label: decision.outcome, color: decision.outcome === 'Approved' ? 'green' : 'red' }
  }
  if (stage === 'HR' && request.approvalHistory?.['Department Head']?.outcome === 'Rejected') {
    return { label: 'Skipped', color: 'default' }
  }
  if (request.status === 'Approved' || request.status === 'Rejected') {
    return { label: 'Decision details unavailable', color: 'default' }
  }
  if (stage === 'Department Head' && request.status === 'Pending HR') {
    return { label: 'Approved', color: 'green' }
  }
  if (stage === 'HR' && request.status === 'Pending Department Head') {
    return { label: 'Waiting for Department Head', color: 'default' }
  }
  return { label: 'Pending review', color: 'gold' }
}

export function RequestDetailsModal({
  request,
  onClose,
}: {
  request: PassRequest | null
  onClose: () => void
}) {
  return (
    <Modal
      title="Request details"
      open={request !== null}
      onCancel={onClose}
      footer={<Button onClick={onClose}>Close</Button>}
      width="min(600px, calc(100vw - 24px))"
      centered
    >
      {request && (
        <div className="space-y-4">
          <div className="flex flex-wrap justify-between gap-3 rounded-xl border border-teal-200 bg-teal-50 p-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-teal-100 text-lg text-teal-800">
                <FileTextOutlined aria-hidden />
              </span>
              <div>
                <h2 className="text-lg font-semibold text-teal-950">{request.type}</h2>
                <p className="text-xs text-teal-800">{request.id}</p>
              </div>
            </div>
            <div className="self-start">
              <PassStatusTag status={request.status} />
            </div>
          </div>
          <dl className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-slate-600">Requested by</dt>
              <dd className="mt-1 text-sm font-semibold">{request.requester.name}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-600">Submitted</dt>
              <dd className="mt-1 text-sm font-semibold">{request.submitted}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium text-slate-600">Purpose</dt>
              <dd className="mt-1 text-sm font-semibold wrap-anywhere">{request.purpose}</dd>
            </div>
          </dl>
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
                            {decision.outcome} by <strong>{decision.reviewer}</strong>
                          </p>
                          <time
                            className="block text-xs text-slate-600"
                            dateTime={decision.decidedAt}
                          >
                            {decisionTimeFormatter.format(new Date(decision.decidedAt))} (SGT)
                          </time>
                          {decision.reason && (
                            <p className="text-sm wrap-anywhere text-slate-700">
                              {decision.reason}
                            </p>
                          )}
                        </>
                      ) : (
                        <p className="text-xs text-slate-600">
                          No reviewer or decision time recorded.
                        </p>
                      )}
                    </div>
                  ),
                }
              })}
            />
          </section>
        </div>
      )}
    </Modal>
  )
}
