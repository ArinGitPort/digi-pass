import { Badge, Card, Descriptions, Flex, Tag, Typography } from 'antd'
import {
  CalendarOutlined,
  CarOutlined,
  ClockCircleOutlined,
  EnvironmentOutlined,
  FileTextOutlined,
  IdcardOutlined,
  RollbackOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons'
import type { ReactNode } from 'react'
import { RequestItemList } from './RequestItemList'
import type { PassRequest } from '../../types/pass'
import { returnableGatePass, vehicleRoutingSlip } from '../../types/pass'
import { getActualFinalReturn, isLateReturn, verificationColors } from '../../utils/pass-display'
import { formatRecordDateTime } from '../../utils/record-dates'

const { Text, Title } = Typography
const ribbonBackgrounds: Record<string, string> = {
  gold: '#925800',
  blue: '#0958d9',
  green: '#237804',
  red: '#a8071a',
}

const detailLabel = (icon: ReactNode, text: string) => (
  <span className="inline-flex items-center gap-[5px] whitespace-nowrap">
    {icon}
    {text}
  </span>
)

type PassTicketCardProps = {
  ticket: Omit<PassRequest, 'status' | 'approvalHistory'>
  ribbon: { text: string; color: string }
  stageLabel?: string
  notice?: ReactNode
  footer: ReactNode
}

export function PassTicketCard({
  ticket,
  ribbon,
  stageLabel,
  notice,
  footer,
}: PassTicketCardProps) {
  const isVehicle = ticket.type === vehicleRoutingSlip
  const actualFinalReturn = getActualFinalReturn(ticket)
  return (
    <Badge.Ribbon
      text={ribbon.text}
      color={ribbonBackgrounds[ribbon.color] ?? ribbon.color}
      classNames={{
        indicator: 'text-xs leading-[22px] font-semibold',
        content: 'text-white',
      }}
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
          <Tag color="geekblue" icon={<TeamOutlined />}>
            {ticket.requester.department}
          </Tag>
          {stageLabel && <Tag>{stageLabel}</Tag>}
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
              label: detailLabel(
                <CalendarOutlined />,
                isVehicle ? 'Planned departure' : 'Planned exit',
              ),
              children: formatRecordDateTime(ticket.exitAt),
            },
            ...(ticket.returnAt && ticket.type === returnableGatePass
              ? [
                  {
                    key: 'returnAt',
                    label: detailLabel(<RollbackOutlined />, 'Expected return'),
                    children: formatRecordDateTime(ticket.returnAt),
                  },
                ]
              : []),
            ...(actualFinalReturn
              ? [
                  {
                    key: 'actual-final-return',
                    label: detailLabel(<ClockCircleOutlined />, 'Actual final return'),
                    children: (
                      <span className="inline-flex flex-wrap items-center gap-1">
                        {formatRecordDateTime(actualFinalReturn)}
                        {isLateReturn(actualFinalReturn, ticket.returnAt) && (
                          <Tag color={verificationColors.exception} className="m-0 text-[10px]">
                            Returned late
                          </Tag>
                        )}
                      </span>
                    ),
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
            ...(isVehicle && ticket.vehicle
              ? [
                  ...(ticket.vehicle.driverName
                    ? [
                        {
                          key: 'driver',
                          label: detailLabel(<UserOutlined />, 'Driver'),
                          children: ticket.vehicle.driverName,
                        },
                      ]
                    : []),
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
              children: formatRecordDateTime(ticket.submitted),
            },
          ]}
        />

        {!isVehicle && (
          <div className="my-2">
            <RequestItemList
              items={ticket.items}
              checks={ticket.itemChecks}
              returnTracking={
                ticket.type === returnableGatePass && ticket.itemChecks
                  ? (ticket.itemReturns ?? {})
                  : undefined
              }
              expectedReturnAt={ticket.returnAt}
            />
          </div>
        )}

        {notice}
        <div className="mt-auto border-t border-[#edf0f2] pt-[9px]">{footer}</div>
      </Card>
    </Badge.Ribbon>
  )
}
