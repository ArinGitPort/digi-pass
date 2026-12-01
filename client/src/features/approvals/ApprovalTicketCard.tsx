import { Badge, Button, Card, Descriptions, Flex, Space, Tag, Typography } from 'antd'
import {
  CalendarOutlined,
  CarOutlined,
  CheckOutlined,
  ClockCircleOutlined,
  CloseOutlined,
  EnvironmentOutlined,
  FileTextOutlined,
  IdcardOutlined,
  InboxOutlined,
  RollbackOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons'
import dayjs from 'dayjs'
import type { ReactNode } from 'react'
import type { ApprovalTicket, ApprovalDisposition } from '../../types/pass'

const { Text, Title } = Typography

const ribbonColors: Record<ApprovalDisposition, string> = {
  'For approval': 'orange',
  Approved: 'green',
  Rejected: 'red',
}

const detailLabel = (icon: ReactNode, text: string) => (
  <span className="inline-flex items-center gap-[5px] whitespace-nowrap">
    {icon}
    {text}
  </span>
)

type ApprovalTicketCardProps = {
  ticket: ApprovalTicket
  onApprove: (ticket: ApprovalTicket) => void
  onReject: (ticket: ApprovalTicket) => void
}

export function ApprovalTicketCard({ ticket, onApprove, onReject }: ApprovalTicketCardProps) {
  const isPending = ticket.disposition === 'For approval'

  return (
    <Badge.Ribbon
      text={ticket.disposition}
      color={ribbonColors[ticket.disposition]}
      classNames={{ indicator: 'text-xs leading-[22px] font-semibold' }}
    >
      <Card className="w-full border border-[#e5ebee] shadow-[0_3px_12px_rgb(24_54_68_/_3%)] [&_.ant-card-body]:flex [&_.ant-card-body]:flex-col [&_.ant-card-body]:px-[17px] [&_.ant-card-body]:pt-[15px] [&_.ant-card-body]:pb-[13px] max-[600px]:[&_.ant-card-body]:px-3">
        <div className="mb-2">
          <Text className="text-[8px] font-bold tracking-[0.9px] text-[#84959e]">
            REQUEST TICKET
          </Text>
          <Title level={4} className="!mt-0.5 !mb-0 !text-[14px] !text-[#294554]">
            {ticket.id}
          </Title>
        </div>

        <Flex
          align="center"
          gap={8}
          wrap
          className="mb-2 [&_.ant-tag]:me-0 [&_.ant-tag]:rounded-[5px] [&_.ant-tag]:text-[10px]"
        >
          <Tag color="cyan">{ticket.type}</Tag>
          <Tag>{ticket.stage} review</Tag>
        </Flex>

        <Descriptions
          className="rounded-lg bg-[#f8fafb] px-[10px] py-2 [&_.ant-descriptions-row>th]:pb-[5px] [&_.ant-descriptions-row>td]:pb-[5px] [&_.ant-descriptions-item-label]:text-[10px] [&_.ant-descriptions-item-label]:text-[#1677ff] [&_.ant-descriptions-item-content]:text-[11px] [&_.ant-descriptions-item-content]:text-[#344d59]"
          size="small"
          column={1}
          items={[
            {
              key: 'requester',
              label: detailLabel(<UserOutlined />, 'Requester'),
              children: ticket.requester.name,
            },
            {
              key: 'employeeId',
              label: detailLabel(<IdcardOutlined />, 'Employee ID'),
              children: ticket.requester.employeeId,
            },
            {
              key: 'department',
              label: detailLabel(<TeamOutlined />, 'Department'),
              children: ticket.requester.department,
            },
            {
              key: 'exitAt',
              label: detailLabel(<CalendarOutlined />, 'Planned exit'),
              children: dayjs(ticket.exitAt).format('MMM D, YYYY, h:mm A'),
            },
            ...(ticket.returnAt
              ? [
                  {
                    key: 'returnAt',
                    label: detailLabel(<RollbackOutlined />, 'Expected return'),
                    children: dayjs(ticket.returnAt).format('MMM D, YYYY, h:mm A'),
                  },
                ]
              : []),
            {
              key: 'destination',
              label: detailLabel(<EnvironmentOutlined />, 'Destination'),
              children: ticket.destination,
            },
            {
              key: 'purpose',
              label: detailLabel(<FileTextOutlined />, 'Purpose'),
              children: ticket.purpose,
            },
            ...(ticket.vehicle
              ? [
                  {
                    key: 'vehicle',
                    label: detailLabel(<CarOutlined />, 'Vehicle'),
                    children: `${ticket.vehicle.make} ${ticket.vehicle.model} (${ticket.vehicle.plateNumber})`,
                  },
                ]
              : []),
            {
              key: 'submitted',
              label: detailLabel(<ClockCircleOutlined />, 'Submitted'),
              children: ticket.submitted,
            },
          ]}
        />

        <div className="flex flex-wrap items-baseline gap-x-[18px] gap-y-2 px-0.5 py-2 text-[11px] text-[#4a5f69]">
          <Text strong>
            <InboxOutlined className="me-[5px] !text-[11px] !text-[#1677ff]" /> Items
          </Text>
          {ticket.items.length > 0 ? (
            <ul className="m-0 flex flex-wrap gap-x-[22px] gap-y-[7px] ps-4">
              {ticket.items.map((item) => (
                <li key={item.id}>
                  {item.description} <Text type="secondary">x {item.quantity}</Text>
                </li>
              ))}
            </ul>
          ) : (
            <Text type="secondary">No items listed</Text>
          )}
        </div>

        {ticket.disposition === 'Rejected' && ticket.rejectionReason && (
          <div className="mb-3 flex flex-col gap-1 rounded-[7px] bg-[#fff5f4] px-3 py-[10px] text-[11px] text-[#874b48]">
            <Text strong>Rejection reason</Text>
            <Text>{ticket.rejectionReason}</Text>
          </div>
        )}

        {isPending && (
          <Flex
            justify="flex-end"
            gap={8}
            wrap
            className="mt-auto border-t border-[#edf0f2] pt-[9px] [&>.ant-btn]:text-xs [&>.ant-btn]:font-medium"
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
        )}
        {!isPending && (
          <Space className="block border-t border-[#edf0f2] pt-3 text-[10px]">
            <Text type="secondary">
              This demo ticket has been {ticket.disposition.toLowerCase()}.
            </Text>
          </Space>
        )}
      </Card>
    </Badge.Ribbon>
  )
}
