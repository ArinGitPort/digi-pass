import { useState } from 'react'
import { App as AntApp, Button, Empty, Flex, Form, Input, Modal, Tag, Typography } from 'antd'
import { PageHeading } from '../../components/common/PageHeading'
import { SearchFilterBar } from '../../components/common/SearchFilterBar'
import { useDemoData } from '../../app/demo-data-context'
import type { ApprovalDisposition, ApprovalTicket } from '../../types/pass'
import { ApprovalTicketCard } from './ApprovalTicketCard'
import { pageContainerClasses } from '../../styles/uiClasses'

const { Text } = Typography
const { TextArea } = Input
const approvalStatuses: ApprovalDisposition[] = ['For approval', 'Approved', 'Rejected']
const statusOptions = approvalStatuses.map((status) => ({ label: status, value: status }))

export function ApprovalsPage() {
  const { message } = AntApp.useApp()
  const { approvalTickets, approveTicket, rejectTicket } = useDemoData()
  const [ticketToApprove, setTicketToApprove] = useState<ApprovalTicket | null>(null)
  const [ticketToReject, setTicketToReject] = useState<ApprovalTicket | null>(null)
  const [rejectionReason, setRejectionReason] = useState('')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<ApprovalDisposition>()
  const searchTerm = query.trim().toLowerCase()
  const visibleTickets = approvalTickets.filter(
    (ticket) =>
      (!status || ticket.disposition === status) &&
      [
        ticket.id,
        ticket.type,
        ticket.requester.name,
        ticket.requester.employeeId,
        ticket.requester.department,
        ticket.destination,
        ticket.purpose,
        ticket.stage,
        ticket.disposition,
      ].some((field) => field.toLowerCase().includes(searchTerm)),
  )
  const pendingCount = visibleTickets.filter(
    (ticket) => ticket.disposition === 'For approval',
  ).length

  const confirmApproval = () => {
    if (!ticketToApprove) return
    approveTicket(ticketToApprove.id)
    message.success(
      ticketToApprove.stage === 'Department Head'
        ? 'Demo ticket advanced to HR review.'
        : 'Demo ticket marked approved.',
    )
    setTicketToApprove(null)
  }

  const confirmRejection = () => {
    const reason = rejectionReason.trim()
    if (!ticketToReject || !reason) {
      message.error('Enter a rejection reason to continue.')
      return
    }
    rejectTicket(ticketToReject.id, reason)
    message.success('Demo ticket marked rejected.')
    setTicketToReject(null)
    setRejectionReason('')
  }

  const startRejection = (ticket: ApprovalTicket) => {
    setRejectionReason('')
    setTicketToReject(ticket)
  }

  return (
    <div className={pageContainerClasses}>
      <PageHeading
        eyebrow="REVIEW WORKSPACE"
        title="Approvals"
        description="Review pass requests in the Department Head then HR sequence."
        action={<Tag color="purple">Approver preview</Tag>}
      />

      <section className="mt-5 max-w-[357px] md:max-w-[730px]" aria-label="Approval queue">
        <SearchFilterBar<ApprovalDisposition>
          searchLabel="Search approval tickets"
          query={query}
          onQueryChange={setQuery}
          filterLabel="Approval status"
          filterPlaceholder="All statuses"
          filterOptions={statusOptions}
          filterValue={status}
          onFilterChange={setStatus}
        />
        <Flex className="mt-5 mb-3" align="center" justify="space-between" gap={8} wrap>
          <Text strong>Approval queue</Text>
          <Text type="secondary">{pendingCount} awaiting review</Text>
        </Flex>

        {visibleTickets.length > 0 ? (
          <div className="grid items-start gap-4 md:grid-cols-2">
            {visibleTickets.map((ticket) => (
              <ApprovalTicketCard
                key={ticket.id}
                ticket={ticket}
                onApprove={setTicketToApprove}
                onReject={startRejection}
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

      <Modal
        title="Confirm approval"
        open={Boolean(ticketToApprove)}
        onCancel={() => setTicketToApprove(null)}
        footer={[
          <Button key="cancel" onClick={() => setTicketToApprove(null)}>
            Cancel
          </Button>,
          <Button key="confirm" type="primary" onClick={confirmApproval}>
            Confirm approval
          </Button>,
        ]}
      >
        <p>
          {ticketToApprove?.stage === 'Department Head'
            ? 'This demo action advances the ticket to HR review.'
            : 'This demo action marks the ticket approved.'}
        </p>
        <Text type="secondary">No real approval or audit record will be created.</Text>
      </Modal>

      <Modal
        title="Reject request"
        open={Boolean(ticketToReject)}
        onCancel={() => setTicketToReject(null)}
        footer={[
          <Button key="cancel" onClick={() => setTicketToReject(null)}>
            Cancel
          </Button>,
          <Button key="reject" danger type="primary" onClick={confirmRejection}>
            Reject request
          </Button>,
        ]}
      >
        <Form layout="vertical">
          <Form.Item label="Rejection reason" required>
            <TextArea
              value={rejectionReason}
              onChange={(event) => setRejectionReason(event.target.value)}
              placeholder="Explain why this demo request is being rejected"
              rows={4}
              maxLength={500}
              showCount
            />
          </Form.Item>
        </Form>
        <Text type="secondary">This reason is kept only in local preview state.</Text>
      </Modal>
    </div>
  )
}
