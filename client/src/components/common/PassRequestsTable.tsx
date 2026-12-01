import { Space, Table, Typography } from 'antd'
import type { TableColumnsType } from 'antd'
import { CarOutlined, FileTextOutlined } from '@ant-design/icons'
import { PassStatusTag } from './PassStatusTag'
import type { PassRequest } from '../../types/pass'
import { passTableClasses } from '../../styles/uiClasses'

const { Text } = Typography

const columns: TableColumnsType<PassRequest> = [
  {
    title: 'REQUEST ID',
    dataIndex: 'id',
    key: 'id',
    render: (id: string) => (
      <Text strong className="text-[10px] font-semibold text-[#315363]">
        {id}
      </Text>
    ),
  },
  {
    title: 'PASS TYPE',
    dataIndex: 'type',
    key: 'type',
    render: (type: PassRequest['type']) => (
      <Space size={9}>
        <span className="grid size-[26px] place-items-center rounded-[7px] bg-[#eff5f6] text-[12px] text-[#52828a]">
          {type === 'Vehicle Pass' ? <CarOutlined /> : <FileTextOutlined />}
        </span>
        <Text>{type}</Text>
      </Space>
    ),
  },
  { title: 'SUBMITTED', dataIndex: 'submitted', key: 'submitted' },
  {
    title: 'STATUS',
    dataIndex: 'status',
    key: 'status',
    render: (status: PassRequest['status']) => <PassStatusTag status={status} />,
  },
]

export function PassRequestsTable({
  requests,
  emptyText,
}: {
  requests: PassRequest[]
  emptyText?: string
}) {
  return (
    <Table<PassRequest>
      className={passTableClasses}
      columns={columns}
      dataSource={requests}
      rowKey="id"
      pagination={false}
      locale={emptyText ? { emptyText } : undefined}
      scroll={{ x: 580 }}
      size="middle"
    />
  )
}
