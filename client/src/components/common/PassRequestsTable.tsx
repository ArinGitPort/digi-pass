import { Table } from 'antd'
import type { TableColumnsType } from 'antd'
import { CarOutlined, FileTextOutlined } from '@ant-design/icons'
import { PassStatusTag } from './PassStatusTag'
import { ViewDetailsButton } from './ViewDetailsButton'
import type { PassRequest } from '../../types/pass'
import { vehicleRoutingSlip } from '../../types/pass'
import { passTableClasses, recordMetadataClasses, tableIconClasses } from '../../styles/uiClasses'
import { formatRecordDateTime } from '../../utils/record-dates'

const columns: TableColumnsType<PassRequest> = [
  {
    title: 'REQUEST ID',
    dataIndex: 'id',
    key: 'id',
    render: (id: string) => (
      <span className="text-record-meta font-semibold text-teal-900">{id}</span>
    ),
  },
  {
    title: 'PASS TYPE',
    dataIndex: 'type',
    key: 'type',
    render: (type: PassRequest['type']) => (
      <span className="inline-flex items-center gap-[9px]">
        <span className={tableIconClasses}>
          {type === vehicleRoutingSlip ? <CarOutlined /> : <FileTextOutlined />}
        </span>
        <span className="font-medium text-slate-900">{type}</span>
      </span>
    ),
  },
  {
    title: 'SUBMITTED',
    dataIndex: 'submitted',
    key: 'submitted',
    render: (submitted: string) => (
      <span className={recordMetadataClasses}>{formatRecordDateTime(submitted)}</span>
    ),
  },
  {
    title: 'STATUS',
    dataIndex: 'status',
    key: 'status',
    render: (_, request) => <PassStatusTag request={request} />,
  },
]

export function PassRequestsTable({
  requests,
  emptyText,
  onViewDetails,
}: {
  requests: PassRequest[]
  emptyText?: string
  onViewDetails?: (request: PassRequest) => void
}) {
  const tableColumns: TableColumnsType<PassRequest> = onViewDetails
    ? [
        ...columns,
        {
          title: 'ACTION',
          key: 'actions',
          width: 80,
          align: 'center',
          fixed: 'right',
          render: (_, request) => (
            <ViewDetailsButton
              label={`View details for request ${request.id}`}
              onClick={() => onViewDetails(request)}
            />
          ),
        },
      ]
    : columns

  return (
    <Table<PassRequest>
      className={passTableClasses}
      columns={tableColumns}
      dataSource={requests}
      rowKey="id"
      pagination={false}
      locale={emptyText ? { emptyText } : undefined}
      scroll={{ x: onViewDetails ? 660 : 580 }}
      size="middle"
    />
  )
}
