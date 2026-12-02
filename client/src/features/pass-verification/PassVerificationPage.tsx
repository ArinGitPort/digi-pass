import { useState } from 'react'
import { App as AntApp, Button, Card, Empty, Tag } from 'antd'
import { AuditOutlined, CheckOutlined, EyeOutlined, RollbackOutlined } from '@ant-design/icons'
import { useDemoData } from '../../app/demo-data-context'
import {
  canEditPreviewItemChecks,
  canSignOffPreviewPass,
  getUnreturnedPreviewItems,
  isInPreviewSecurityQueue,
} from '../../app/demo-item-checks'
import { ConfirmModal } from '../../components/common/ConfirmModal'
import { PageHeading } from '../../components/common/PageHeading'
import { PassTicketCard } from '../../components/common/PassTicketCard'
import { demoSecurityReviewer } from '../../data/preview-data'
import {
  pageContainerClasses,
  passTicketGridClasses,
  recordMetadataClasses,
} from '../../styles/uiClasses'
import type { ItemChecks } from '../../types/pass'
import {
  getPassStatusDisplay,
  markCompleteLabel,
  verificationColors,
} from '../../utils/pass-display'
import { RequestDetailsModal } from '../requests/RequestDetailsModal'
import { ItemVerificationModal } from './ItemVerificationModal'
import { ReturnItemsModal } from './ReturnItemsModal'

type VerificationAction = 'items' | 'returns' | 'complete' | 'details'

export function PassVerificationPage() {
  const { message } = AntApp.useApp()
  const { requests, saveItemChecks, recordItemReturns, signOffPass } = useDemoData()
  const [selection, setSelection] = useState<{ id: string; action: VerificationAction } | null>(
    null,
  )
  const securityRequests = requests.filter(isInPreviewSecurityQueue)
  const selectedRequest = securityRequests.find((request) => request.id === selection?.id) ?? null
  const closeModal = () => setSelection(null)

  const handleSave = (requestId: string, checks: ItemChecks) => {
    saveItemChecks(requestId, checks)
    closeModal()
    message.success('Item checks saved in the demo.')
  }

  const handleReturns = (requestId: string, dates: Record<string, string>) => {
    recordItemReturns(requestId, dates)
    closeModal()
    message.success('Item returns recorded in the demo.')
  }

  const handleComplete = () => {
    if (!selectedRequest || !canSignOffPreviewPass(selectedRequest)) return
    signOffPass(selectedRequest.id)
    closeModal()
    message.success('Pass marked as complete in the demo.')
  }

  return (
    <div className={pageContainerClasses}>
      <PageHeading
        eyebrow="VERIFICATION WORKSPACE"
        title="Pass verification"
        description="Check returnable items, record returns, and complete passes and vehicle trips."
        action={<Tag color="purple">Verification preview</Tag>}
      />
      {securityRequests.length ? (
        <div className={passTicketGridClasses}>
          {securityRequests.map((request) => {
            const { primary, approvalLabel } = getPassStatusDisplay(request, request.status)
            const total = request.items.length
            const checked = request.items.filter(({ id }) => request.itemChecks?.[id]).length
            const notTakenOut = request.items.filter(
              ({ id }) => request.itemChecks?.[id]?.status === 'Not found',
            ).length
            const canEditItems = total > 0 && canEditPreviewItemChecks(request)
            const canRecordReturns = getUnreturnedPreviewItems(request).length > 0
            const canComplete = canSignOffPreviewPass(request)
            const showItemAction = (action: VerificationAction) =>
              setSelection({ id: request.id, action })

            return (
              <PassTicketCard
                key={request.id}
                ticket={request}
                ribbon={primary}
                stageLabel={approvalLabel}
                footer={
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {total > 0 && (
                        <span className={recordMetadataClasses}>
                          {checked} of {total} items checked
                        </span>
                      )}
                      {notTakenOut > 0 && (
                        <Tag color={verificationColors.exception} className="m-0">
                          {notTakenOut} not taken out
                        </Tag>
                      )}
                    </div>
                    <div className="ms-auto flex flex-wrap justify-end gap-2 [&_.ant-btn]:text-xs">
                      <Button
                        size="small"
                        icon={<EyeOutlined aria-hidden />}
                        onClick={() => showItemAction('details')}
                      >
                        View details
                      </Button>
                      {canEditItems && (
                        <Button
                          size="small"
                          type={canRecordReturns || canComplete ? 'default' : 'primary'}
                          icon={<AuditOutlined aria-hidden />}
                          onClick={() => showItemAction('items')}
                        >
                          {checked === total ? 'Review items' : 'Check items'}
                        </Button>
                      )}
                      {canRecordReturns && (
                        <Button
                          size="small"
                          type="primary"
                          icon={<RollbackOutlined aria-hidden />}
                          onClick={() => showItemAction('returns')}
                        >
                          Record returns
                        </Button>
                      )}
                      {canComplete && (
                        <Button
                          size="small"
                          type="primary"
                          icon={<CheckOutlined aria-hidden />}
                          onClick={() => showItemAction('complete')}
                        >
                          {markCompleteLabel}
                        </Button>
                      )}
                    </div>
                  </div>
                }
              />
            )
          })}
        </div>
      ) : (
        <Card className="max-w-[900px]">
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="No returnable passes or vehicle routing slips for Security yet."
          />
        </Card>
      )}
      <ItemVerificationModal
        request={selection?.action === 'items' ? selectedRequest : null}
        onClose={closeModal}
        onSave={handleSave}
      />
      <ReturnItemsModal
        request={selection?.action === 'returns' ? selectedRequest : null}
        onClose={closeModal}
        onSave={handleReturns}
      />
      <RequestDetailsModal
        request={selection?.action === 'details' ? selectedRequest : null}
        onClose={closeModal}
      />
      <ConfirmModal
        title="Complete pass"
        open={selection?.action === 'complete' && selectedRequest !== null}
        confirmText={markCompleteLabel}
        onConfirm={handleComplete}
        onCancel={closeModal}
      >
        <p className="text-slate-700">
          You’re completing <strong>{selectedRequest?.id}</strong> as{' '}
          <strong>{demoSecurityReviewer.name}</strong> ({demoSecurityReviewer.employeeId},{' '}
          {demoSecurityReviewer.department}). The pass will show who completed it and when.
        </p>
      </ConfirmModal>
    </div>
  )
}
