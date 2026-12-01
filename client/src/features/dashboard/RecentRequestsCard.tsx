import { Card } from 'antd'
import { Link } from 'react-router-dom'
import { PassRequestsTable } from '../../components/common/PassRequestsTable'
import type { PassRequest } from '../../types/pass'
import { cardTitleClasses, dataCardClasses, recordMetadataClasses } from '../../styles/uiClasses'

export function RecentRequestsCard({ requests }: { requests: PassRequest[] }) {
  return (
    <Card
      className={`${dataCardClasses} h-full`}
      title={
        <div>
          <h2 className={cardTitleClasses}>Recent requests</h2>
          <p className={`${recordMetadataClasses} mt-1 font-normal`}>
            A quick look at your latest activity
          </p>
        </div>
      }
      extra={
        <Link className="text-record-meta font-semibold text-teal-800" to="/requests">
          View all
        </Link>
      }
    >
      <PassRequestsTable requests={requests} />
    </Card>
  )
}
