import { InfoCircleOutlined, TeamOutlined, UserOutlined } from '@ant-design/icons'
import { Card, Tag } from 'antd'
import { recordMetadataClasses } from '../../styles/uiClasses'
import type { DemoIdentity } from '../../types/pass'

export function PassIdentityPanel({ identity, note }: { identity: DemoIdentity; note?: string }) {
  return (
    <Card size="small" className="min-w-0 border-slate-200" classNames={{ body: 'p-3 sm:p-4' }}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-teal-50 text-lg text-teal-800">
            <UserOutlined aria-hidden />
          </span>
          <div className="min-w-0">
            <p className={recordMetadataClasses}>Requester identity</p>
            <h3 className="mt-0.5 text-base leading-snug font-semibold wrap-anywhere text-slate-900">
              {identity.name}
            </h3>
          </div>
        </div>
        <Tag color="cyan" className="m-0 text-caption font-medium">
          Demo identity
        </Tag>
      </div>

      <dl className="mt-3 grid gap-3 rounded-lg bg-slate-50 px-3 py-2.5 min-[420px]:grid-cols-2">
        <div className="min-w-0">
          <dt className={recordMetadataClasses}>Employee ID</dt>
          <dd className="mt-0.5 text-record font-medium wrap-anywhere text-slate-900">
            {identity.employeeId}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className={recordMetadataClasses}>Department</dt>
          <dd className="mt-0.5 flex items-start gap-1.5 text-record font-semibold wrap-anywhere text-teal-900">
            <TeamOutlined aria-hidden className="mt-0.5 shrink-0" />
            <span>{identity.department}</span>
          </dd>
        </div>
      </dl>

      {note && (
        <p className={`${recordMetadataClasses} mt-3 flex items-start gap-2`}>
          <InfoCircleOutlined aria-hidden className="mt-0.5 shrink-0 text-teal-700" />
          <span>{note}</span>
        </p>
      )}
    </Card>
  )
}
