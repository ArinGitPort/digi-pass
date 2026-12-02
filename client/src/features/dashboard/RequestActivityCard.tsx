import { Card, Empty } from 'antd'
import { PassStatusTag } from '../../components/common/PassStatusTag'
import { cardTitleClasses, dataCardClasses, recordMetadataClasses } from '../../styles/uiClasses'
import type { PassRequest } from '../../types/pass'
import { formatRecordDateTime } from '../../utils/record-dates'

export function RequestActivityCard({ requests }: { requests: PassRequest[] }) {
  return (
    <Card
      className={`${dataCardClasses} h-full`}
      title={<h2 className={cardTitleClasses}>Request activity</h2>}
    >
      {requests.length === 0 ? (
        <Empty
          className="px-4 py-6"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No requests yet"
        />
      ) : (
        <ul aria-label="Latest requests" aria-live="polite" className="divide-y divide-slate-100">
          {requests.slice(0, 4).map((request) => (
            <li
              key={request.id}
              className="flex flex-wrap items-start justify-between gap-2 px-4 py-3 sm:px-5"
            >
              <div className="min-w-0 space-y-1">
                <p className="text-record font-medium text-slate-900">
                  {request.type} · {request.id}
                </p>
                <p className={recordMetadataClasses}>{request.requester.name}</p>
                <p className={recordMetadataClasses}>{formatRecordDateTime(request.submitted)}</p>
              </div>
              <PassStatusTag request={request} />
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
