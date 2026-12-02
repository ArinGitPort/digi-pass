import { useState } from 'react'
import { App as AntApp, Empty, Flex, Form, Input, Tag, Typography } from 'antd'
import { ConfirmModal } from '../../components/common/ConfirmModal'
import { PageHeading } from '../../components/common/PageHeading'
import { SearchFilterBar } from '../../components/common/SearchFilterBar'
import { useDemoData } from '../../app/demo-data-context'
import type { ApprovalTicket, PassStatus } from '../../types/pass'
import { ApprovalTicketCard } from './ApprovalTicketCard'
import { ApprovalReviewDetails } from './ApprovalReviewDetails'
import { RequestDetailsModal } from '../requests/RequestDetailsModal'
import { pageContainerClasses, passTicketGridClasses } from '../../styles/uiClasses'
import {
  approvalStatusLabel,
  getApprovalTicketStatus,
  getPassStatusDisplay,
  requiresSecurityReview,
} from '../../utils/pass-display'
import { formatRecordDateTime } from '../../utils/record-dates'

const { Text } = Typography
const { TextArea } = Input
type ApprovalFilter = 'For approval' | PassStatus
const approvalStatuses: ApprovalFilter[] = [
  'For approval',
  'Pending Department Head',
  'Pending HR',
  'Approved',
  'Rejected',
]
const statusOptions = approvalStatuses.map((status) => ({
  label: status === 'For approval' ? 'Waiting for approval' : approvalStatusLabel(status),
  value: status,
}))

type ReviewAction = { kind: 'approve' | 'reject'; ticket: ApprovalTicket }

export function ApprovalsPage() {
  const { message } = AntApp.useApp()
  const { requests, approvalTickets, approveTicket, rejectTicket } = useDemoData()
  const [reviewAction, setReviewAction] = useState<ReviewAction | null>(null)
  const [detailsId, setDetailsId] = useState<string | null>(null)
  const reviewRequest = requests.find((request) => request.id === reviewAction?.ticket.id)
  const detailsRequest = requests.find((request) => request.id === detailsId) ?? null
  const [rejectionForm] = Form.useForm<{ reason: string }>()
  const isRejecting = reviewAction?.kind === 'reject'
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<ApprovalFilter>()
  const searchTerm = query.trim().toLowerCase()
  const visibleTickets = approvalTickets.filter((ticket) => {
    const ticketStatus = getApprovalTicketStatus(ticket)
    if (status && ticket.disposition !== status && ticketStatus !== status) return false
    const { primary, approvalLabel } = getPassStatusDisplay(ticket, ticketStatus)
    return [
      ticket.id,
      ticket.type,
      ticket.requester.name,
      ticket.requester.employeeId,
      ticket.requester.department,
      ticket.destination,
      ticket.purpose,
      ticket.stage,
      primary.text,
      approvalLabel ?? '',
      formatRecordDateTime(ticket.submitted),
      formatRecordDateTime(ticket.exitAt),
    ].some((field) => field.toLowerCase().includes(searchTerm))
  })
  const pendingCount = visibleTickets.filter(
    (ticket) => ticket.disposition === 'For approval',
  ).length

  const confirmApproval = () => {
    if (reviewAction?.kind !== 'approve') return
    const { ticket } = reviewAction
    approveTicket(ticket.id, ticket.stage)
    message.success(
      ticket.stage === 'Department Head'
        ? 'Demo ticket advanced to HR review.'
        : requiresSecurityReview(ticket.type)
          ? 'HR approval recorded. The pass is now in Pass verification.'
          : 'HR approval recorded. The pass is approved.',
    )
    setReviewAction(null)
  }

  const confirmRejection = ({ reason }: { reason: string }) => {
    if (reviewAction?.kind !== 'reject') return
    rejectTicket(reviewAction.ticket.id, reviewAction.ticket.stage, reason)
    message.success('Demo ticket marked rejected.')
    setReviewAction(null)
  }

  return (
    <div className={pageContainerClasses}>
      <PageHeading
        eyebrow="REVIEW WORKSPACE"
        title="Approvals"
        description="Review pass requests in the Department Head then HR sequence."
        action={<Tag color="purple">Approver preview</Tag>}
      />

      <section className="mt-5" aria-label="Approval queue">
        <div className="max-w-[730px]">
          <SearchFilterBar<ApprovalFilter>
            searchLabel="Search approval tickets"
            query={query}
            onQueryChange={setQuery}
            filterLabel="Approval status"
            filterPlaceholder="All approval statuses"
            filterOptions={statusOptions}
            filterValue={status}
            onFilterChange={setStatus}
          />
        </div>
        <Flex className="mt-5 mb-3" align="center" justify="space-between" gap={8} wrap>
          <Text strong>Approval queue</Text>
          <Text type="secondary">{pendingCount} waiting for approval</Text>
        </Flex>

        {visibleTickets.length > 0 ? (
          <div className={passTicketGridClasses}>
            {visibleTickets.map((ticket) => (
              <ApprovalTicketCard
                key={ticket.id}
                ticket={ticket}
                onApprove={(ticket) => setReviewAction({ kind: 'approve', ticket })}
                onReject={(ticket) => setReviewAction({ kind: 'reject', ticket })}
                onViewDetails={(ticket) => setDetailsId(ticket.id)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-[10px] border border-[#e8edef] bg-white px-5 py-[50px]">
            <Empty
              description={
                searchTerm || status
                  ? 'No tickets match your search or filter.'
                  : 'No demo approval tickets'
              }
            />
          </div>
        )}
      </section>

      <ConfirmModal
        title={isRejecting ? 'Confirm rejection' : 'Confirm approval'}
        open={reviewAction !== null}
        confirmText={isRejecting ? 'Reject request' : 'Confirm approval'}
        danger={isRejecting}
        width="min(640px, calc(100vw - 24px))"
        onCancel={() => setReviewAction(null)}
        onConfirm={isRejecting ? () => rejectionForm.submit() : confirmApproval}
      >
        {reviewAction && reviewRequest && (
          <div className="space-y-3">
            <ApprovalReviewDetails request={reviewRequest} stage={reviewAction.ticket.stage} />
            {isRejecting ? (
              <Form
                form={rejectionForm}
                layout="vertical"
                clearOnDestroy
                onFinish={confirmRejection}
              >
                <Form.Item
                  name="reason"
                  label="Rejection reason"
                  rules={[
                    { required: true, whitespace: true, message: 'Enter a rejection reason.' },
                  ]}
                >
                  <TextArea
                    placeholder="Explain why this request is being rejected"
                    rows={4}
                    maxLength={500}
                    showCount
                  />
                </Form.Item>
              </Form>
            ) : (
              <p>
                {reviewAction.ticket.stage === 'Department Head'
                  ? 'This request will move to HR for final review.'
                  : requiresSecurityReview(reviewRequest.type)
                    ? 'HR approval sends this pass to Pass verification.'
                    : 'HR approval is the final step for this pass.'}
              </p>
            )}
          </div>
        )}
      </ConfirmModal>
      <RequestDetailsModal request={detailsRequest} onClose={() => setDetailsId(null)} />
    </div>
  )
}
