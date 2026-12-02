import { FileTextOutlined } from '@ant-design/icons'
import { Button, Modal } from 'antd'
import { ApprovalHistory } from '../../components/common/ApprovalHistory'
import { PassIdentityPanel } from '../../components/common/PassIdentityPanel'
import { PassStatusTag } from '../../components/common/PassStatusTag'
import { RequestItemList } from '../../components/common/RequestItemList'
import type { PassRequest } from '../../types/pass'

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
          <PassIdentityPanel identity={request.requester} />
          <dl className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div>
              <dt className="text-xs font-medium text-slate-600">Submitted</dt>
              <dd className="mt-1 text-sm font-semibold">{request.submitted}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-600">Purpose</dt>
              <dd className="mt-1 text-sm font-semibold wrap-anywhere">{request.purpose}</dd>
            </div>
          </dl>
          <RequestItemList items={request.items} checks={request.itemChecks} />
          <ApprovalHistory request={request} />
        </div>
      )}
    </Modal>
  )
}
