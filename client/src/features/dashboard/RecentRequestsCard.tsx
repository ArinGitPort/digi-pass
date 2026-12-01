import { Card, Typography } from 'antd'
import { Link } from 'react-router-dom'
import { PassRequestsTable } from '../../components/common/PassRequestsTable'
import type { PassRequest } from '../../types/pass'
import { dataCardClasses } from '../../styles/uiClasses'

const { Text, Title } = Typography

export function RecentRequestsCard({ requests }: { requests: PassRequest[] }) {
  return (
    <Card
      className={dataCardClasses}
      title={
        <div>
          <Title level={4} className="!mb-[3px] !text-[13px] !font-bold !text-[#2d4552]">
            Recent requests
          </Title>
          <Text type="secondary" className="!text-[10px] !font-normal !text-[#8a989f]">
            A quick look at your latest activity
          </Text>
        </div>
      }
      extra={
        <Link className="text-[11px] font-semibold text-[#247a8a]" to="/requests">
          View all
        </Link>
      }
    >
      <PassRequestsTable requests={requests} />
    </Card>
  )
}
