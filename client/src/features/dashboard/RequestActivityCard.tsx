import { useState } from 'react'
import { Card, Empty, Progress, Switch } from 'antd'
import { PassStatusTag } from '../../components/common/PassStatusTag'
import { dataCardClasses } from '../../styles/uiClasses'
import type { PassRequest, PassStatus, PassType } from '../../types/pass'

const requestStatuses: PassStatus[] = [
  'Pending Department Head',
  'Pending HR',
  'Approved',
  'Rejected',
]
const passTypes: PassType[] = ['Gate Pass', 'Vehicle Pass', 'Return Pass']

function RequestBreakdown({
  title,
  rows,
  total,
}: {
  title: string
  rows: { label: string; count: number }[]
  total: number
}) {
  return (
    <section className="space-y-2">
      <h3 className="text-xs font-semibold text-slate-900">{title}</h3>
      {rows.map(({ label, count }) => (
        <div key={label}>
          <div className="flex justify-between gap-2 text-xs text-slate-600">
            <span>{label}</span>
            <span className="font-medium text-slate-900">{count}</span>
          </div>
          <Progress
            percent={Math.round((count / total) * 100)}
            status="normal"
            showInfo={false}
            size="small"
            aria-label={`${label}: ${count} of ${total} requests`}
          />
        </div>
      ))}
    </section>
  )
}

function RequestAnalyticsBreakdowns({ requests }: { requests: PassRequest[] }) {
  return (
    <div className="space-y-4 px-4 py-3 sm:px-5">
      <RequestBreakdown
        title="Requests by status"
        rows={requestStatuses.map((status) => ({
          label: status,
          count: requests.filter((request) => request.status === status).length,
        }))}
        total={requests.length}
      />
      <RequestBreakdown
        title="Requests by pass type"
        rows={passTypes.map((type) => ({
          label: type,
          count: requests.filter((request) => request.type === type).length,
        }))}
        total={requests.length}
      />
    </div>
  )
}

export function RequestActivityCard({ requests }: { requests: PassRequest[] }) {
  const [showAnalytics, setShowAnalytics] = useState(false)

  return (
    <Card
      className={dataCardClasses}
      title={<h2 className="text-sm font-semibold text-slate-900">Request activity</h2>}
      extra={
        <label className="flex items-center gap-2 text-xs font-medium text-slate-600">
          Analytics
          <Switch size="small" checked={showAnalytics} onChange={setShowAnalytics} />
        </label>
      }
    >
      {requests.length === 0 ? (
        <Empty
          className="px-4 py-6"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No requests yet"
        />
      ) : showAnalytics ? (
        <RequestAnalyticsBreakdowns requests={requests} />
      ) : (
        <ul aria-label="Latest requests" aria-live="polite" className="divide-y divide-slate-100">
          {requests.slice(0, 4).map((request) => (
            <li
              key={request.id}
              className="flex flex-wrap items-start justify-between gap-2 px-4 py-3 sm:px-5"
            >
              <div className="min-w-0 space-y-1">
                <p className="text-xs font-semibold text-slate-900">
                  {request.type} · {request.id}
                </p>
                <p className="text-xs text-slate-600">{request.requester.name}</p>
                <p className="text-xs text-slate-500">{request.submitted}</p>
              </div>
              <PassStatusTag status={request.status} />
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
