import { AuditOutlined } from '@ant-design/icons'
import { Descriptions, Tag } from 'antd'
import { ApprovalHistory } from '../../components/common/ApprovalHistory'
import { RequestItemList } from '../../components/common/RequestItemList'
import { PassIdentityPanel } from '../../components/common/PassIdentityPanel'
import { demoReviewers } from '../../data/preview-data'
import type { ApprovalStage, PassRequest } from '../../types/pass'

const scheduleFormatter = new Intl.DateTimeFormat('en-SG', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Singapore',
})

export function ApprovalReviewDetails({
  request,
  stage,
}: {
  request: PassRequest
  stage: ApprovalStage
}) {
  const reviewer = demoReviewers[stage]
  return (
    <>
      <section className="rounded-lg border border-teal-200 bg-teal-50 p-3">
        <h2 className="text-card-title font-semibold text-teal-950">{request.type}</h2>
        <p className="mt-1 text-record-meta text-teal-900">{request.id}</p>
      </section>
      <PassIdentityPanel identity={request.requester} />

      <Descriptions
        size="small"
        column={{ xs: 1, sm: 2 }}
        layout="vertical"
        className="rounded-lg border border-slate-200 bg-slate-50 p-3"
        items={[
          { key: 'destination', label: 'Destination', children: request.destination },
          {
            key: 'exit',
            label: 'Planned exit (SGT)',
            children: scheduleFormatter.format(new Date(request.exitAt)),
          },
          ...(request.returnAt
            ? [
                {
                  key: 'return',
                  label: 'Expected return (SGT)',
                  children: scheduleFormatter.format(new Date(request.returnAt)),
                },
              ]
            : []),
          ...(request.vehicle
            ? [
                {
                  key: 'vehicle',
                  label: 'Vehicle',
                  children: `${request.vehicle.make} ${request.vehicle.model} · ${request.vehicle.plateNumber}`,
                },
              ]
            : []),
          { key: 'submitted', label: 'Submitted', children: request.submitted },
          { key: 'purpose', label: 'Purpose', children: request.purpose, span: 'filled' },
        ]}
      />

      <RequestItemList items={request.items} checks={request.itemChecks} />
      <ApprovalHistory request={request} />

      <section className="flex items-start gap-3 rounded-md border border-sky-200 border-s-4 border-s-sky-600 bg-sky-50 px-3 py-3">
        <AuditOutlined aria-hidden className="mt-0.5 shrink-0 text-base text-sky-800" />
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-card-title font-semibold text-sky-950">Decision recorded as</h3>
            <Tag color="blue" className="m-0">
              {stage}
            </Tag>
          </div>
          <p className="text-record wrap-anywhere text-slate-800">
            <strong className="font-semibold">{reviewer.name}</strong> · {reviewer.employeeId} ·{' '}
            {reviewer.department}
          </p>
          <p className="text-record-meta text-slate-600">
            Confirming saves the reviewer and decision time for this demo session.
          </p>
        </div>
      </section>
    </>
  )
}
