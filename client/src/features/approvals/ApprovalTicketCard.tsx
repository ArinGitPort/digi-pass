import { CheckOutlined, CloseOutlined, EyeOutlined } from '@ant-design/icons'
import { Button, Flex, Typography } from 'antd'
import { PassTicketCard } from '../../components/common/PassTicketCard'
import type { ApprovalDisposition, ApprovalTicket } from '../../types/pass'

const { Text } = Typography
const ribbonColors: Record<ApprovalDisposition, string> = {
  'For approval': 'orange',
  Approved: 'green',
  Rejected: 'red',
}

type ApprovalTicketCardProps = {
  ticket: ApprovalTicket
  onApprove: (ticket: ApprovalTicket) => void
  onReject: (ticket: ApprovalTicket) => void
  onViewDetails: (ticket: ApprovalTicket) => void
}

export function ApprovalTicketCard({
  ticket,
  onApprove,
  onReject,
  onViewDetails,
}: ApprovalTicketCardProps) {
  return (
    <PassTicketCard
      ticket={ticket}
      ribbon={{ text: ticket.disposition, color: ribbonColors[ticket.disposition] }}
      stageLabel={`${ticket.stage} review`}
      notice={
        ticket.disposition === 'Rejected' &&
        ticket.rejectionReason && (
          <div className="mb-3 flex flex-col gap-1 rounded-[7px] bg-[#fff5f4] px-3 py-[10px] text-[11px] text-[#874b48]">
            <Text strong>Rejection reason</Text>
            <Text>{ticket.rejectionReason}</Text>
          </div>
        )
      }
      footer={
        ticket.disposition === 'For approval' ? (
          <Flex
            justify="flex-end"
            gap={8}
            wrap
            className="[&>.ant-btn]:text-xs [&>.ant-btn]:font-medium"
          >
            <Button size="small" danger icon={<CloseOutlined />} onClick={() => onReject(ticket)}>
              Reject
            </Button>
            <Button
              size="small"
              type="primary"
              icon={<CheckOutlined />}
              onClick={() => onApprove(ticket)}
            >
              Approve
            </Button>
          </Flex>
        ) : (
          <Flex justify="flex-end">
            <Button size="small" icon={<EyeOutlined />} onClick={() => onViewDetails(ticket)}>
              View approval history
            </Button>
          </Flex>
        )
      }
    />
  )
}
