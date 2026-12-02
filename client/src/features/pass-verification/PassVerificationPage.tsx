import { useState } from 'react'
import { App as AntApp, Button, Card, Empty, Tag } from 'antd'
import { AuditOutlined } from '@ant-design/icons'
import { useDemoData } from '../../app/demo-data-context'
import { PageHeading } from '../../components/common/PageHeading'
import { PassTicketCard } from '../../components/common/PassTicketCard'
import {
  pageContainerClasses,
  passTicketGridClasses,
  recordMetadataClasses,
} from '../../styles/uiClasses'
import type { ItemChecks, PassRequest } from '../../types/pass'
import { ItemVerificationModal } from './ItemVerificationModal'

function verificationSummary(request: PassRequest) {
  const total = request.items.length
  const checked = request.items.filter((item) => request.itemChecks?.[item.id]).length
  const missing = request.items.filter(
    (item) => request.itemChecks?.[item.id]?.status === 'Not found',
  ).length
  const complete = total > 0 && checked === total

  if (!total) return { checked, missing, complete, text: 'No items listed', color: '#475569' }
  if (!checked) return { checked, missing, complete, text: 'For verification', color: 'orange' }
  if (!complete) return { checked, missing, complete, text: 'In verification', color: 'blue' }
  if (missing) return { checked, missing, complete, text: 'Items missing', color: 'red' }
  return { checked, missing, complete, text: 'Verified', color: 'green' }
}

export function PassVerificationPage() {
  const { message } = AntApp.useApp()
  const { requests, saveItemChecks } = useDemoData()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const approvedRequests = requests.filter((request) => request.status === 'Approved')
  const selectedRequest = approvedRequests.find((request) => request.id === selectedId) ?? null

  const handleSave = (requestId: string, checks: ItemChecks) => {
    saveItemChecks(requestId, checks)
    setSelectedId(null)
    message.success('Item verification saved in the demo.')
  }

  return (
    <div className={pageContainerClasses}>
      <PageHeading
        eyebrow="VERIFICATION WORKSPACE"
        title="Pass verification"
        description="Verify items on passes approved by the Department Head and HR."
        action={<Tag color="purple">Verification preview</Tag>}
      />
      {approvedRequests.length ? (
        <div className={passTicketGridClasses}>
          {approvedRequests.map((request) => {
            const { checked, missing, complete, text, color } = verificationSummary(request)
            const hasItems = request.items.length > 0
            return (
              <PassTicketCard
                key={request.id}
                ticket={request}
                ribbon={{ text, color }}
                stageLabel="Department Head and HR approved"
                footer={
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {hasItems && (
                        <span className={recordMetadataClasses}>
                          {checked} of {request.items.length} items checked
                        </span>
                      )}
                      {missing > 0 && (
                        <Tag color="red" className="m-0">
                          {missing} not found
                        </Tag>
                      )}
                    </div>
                    <Button
                      size="small"
                      type="primary"
                      icon={<AuditOutlined />}
                      className="ms-auto text-xs font-medium"
                      onClick={() => setSelectedId(request.id)}
                    >
                      {!hasItems ? 'View items' : complete ? 'Review items' : 'Verify items'}
                    </Button>
                  </div>
                }
              />
            )
          })}
        </div>
      ) : (
        <Card className="max-w-[900px]">
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No fully approved passes yet." />
        </Card>
      )}
      <ItemVerificationModal
        request={selectedRequest}
        onClose={() => setSelectedId(null)}
        onSave={handleSave}
      />
    </div>
  )
}
