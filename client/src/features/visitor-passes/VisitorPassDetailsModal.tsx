import {
  CalendarOutlined,
  ClockCircleOutlined,
  IdcardOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Button, Image, Modal } from 'antd'
import { VisitStatusTag } from './VisitStatusTag'
import { formatRecordDate, formatRecordDateTime } from '../../utils/record-dates'
import type { VisitorPass } from './visitor-preview-data'

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-medium text-slate-600">{label}</dt>
      <dd className="mt-1 text-sm font-semibold wrap-anywhere text-slate-900">{value}</dd>
    </div>
  )
}

export function VisitorPassDetailsModal({
  visit,
  onClose,
}: {
  visit: VisitorPass | null
  onClose: () => void
}) {
  return (
    <Modal
      title="Visitor pass details"
      open={visit !== null}
      onCancel={onClose}
      footer={<Button onClick={onClose}>Close</Button>}
      width="min(600px, calc(100vw - 24px))"
      centered
    >
      {visit && (
        <div className="space-y-3">
          <div className="rounded-xl border border-teal-200 bg-teal-50 p-4">
            <div className="flex min-w-0 items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-teal-100 text-lg text-teal-800">
                <UserOutlined aria-hidden />
              </span>
              <div className="min-w-0 wrap-anywhere">
                <h2 className="text-xl leading-tight font-semibold text-teal-950">{visit.name}</h2>
                <p className="mt-1 text-sm text-teal-800">{visit.organization}</p>
                <div className="mt-2">
                  <VisitStatusTag status={visit.status} prominent />
                </div>
              </div>
            </div>
          </div>

          <section className="rounded-lg border border-slate-200 bg-white p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-teal-800 uppercase">
              <CalendarOutlined aria-hidden /> Visit information
            </h3>
            <dl className="mt-3 grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <dt className="text-xs font-medium text-slate-600">Purpose of visit</dt>
                <dd className="mt-1 text-base font-semibold wrap-anywhere text-slate-900">
                  {visit.purpose}
                </dd>
              </div>
              <DetailField label="Host department" value={visit.host} />
              <DetailField label="Visit date" value={formatRecordDate(visit.visitDate)} />
            </dl>
          </section>

          <section className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-teal-800 uppercase">
              <IdcardOutlined aria-hidden /> Registration IDs
            </h3>
            <dl className="mt-3 grid grid-cols-2 gap-3">
              <DetailField label="Visitor ID" value={visit.visitorId} />
              <DetailField label="Pass ID" value={visit.passId} />
            </dl>
          </section>
          <section className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-teal-800 uppercase">
              <ClockCircleOutlined aria-hidden /> Attendance
            </h3>
            <dl className="mt-3 grid grid-cols-2 gap-3">
              <DetailField
                label="Check-in"
                value={visit.checkIn ? formatRecordDateTime(visit.checkIn) : 'Not checked in'}
              />
              <DetailField
                label="Check-out"
                value={visit.checkOut ? formatRecordDateTime(visit.checkOut) : 'Not checked out'}
              />
            </dl>
          </section>
          <section className="min-w-0 rounded-lg border border-slate-200 bg-white p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-teal-800 uppercase">
              <IdcardOutlined aria-hidden /> ID image
            </h3>
            <div className="mx-auto mt-3 grid aspect-[8/5] w-full max-w-80 place-items-center overflow-hidden rounded-lg border border-dashed border-teal-200 bg-teal-50/50">
              {visit.idImageUrl ? (
                <Image
                  src={visit.idImageUrl}
                  alt="Identification uploaded for this visit"
                  width="100%"
                  height="100%"
                  preview={false}
                  className="object-contain"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 p-3 text-center">
                  <span className="grid size-9 place-items-center rounded-lg bg-teal-100 text-lg text-teal-800">
                    <IdcardOutlined aria-hidden />
                  </span>
                  <p className="text-sm font-medium text-slate-700">No ID image uploaded</p>
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </Modal>
  )
}
