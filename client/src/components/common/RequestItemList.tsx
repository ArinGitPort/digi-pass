import { InboxOutlined } from '@ant-design/icons'
import { Tag } from 'antd'
import type { ItemChecks, ItemReturns, PassItem } from '../../types/pass'
import {
  isLateReturn,
  itemCheckLabel,
  verificationColors,
  waitingForItemCheckLabel,
  waitingForReturnLabel,
} from '../../utils/pass-display'
import { formatRecordDateTime } from '../../utils/record-dates'

export function RequestItemList({
  items,
  checks,
  returnTracking,
  expectedReturnAt,
}: {
  items: PassItem[]
  checks?: ItemChecks
  returnTracking?: ItemReturns
  expectedReturnAt?: string
}) {
  const outstanding = returnTracking
    ? items.filter(({ id }) => checks?.[id]?.status === 'Found' && !returnTracking[id]).length
    : 0
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-3">
      <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-teal-800 uppercase">
        <InboxOutlined aria-hidden /> Items on the pass
      </h3>
      {outstanding > 0 && (
        <p className="mt-2 text-record-meta text-slate-600">
          {outstanding} {outstanding === 1 ? 'item line' : 'item lines'} waiting for return
        </p>
      )}
      {items.length ? (
        <ul className="mt-2 divide-y divide-slate-100">
          {items.map((item) => {
            const check = returnTracking ? checks?.[item.id] : undefined
            const returned = returnTracking?.[item.id]
            const returnedLate = returned && isLateReturn(returned.returnedAt, expectedReturnAt)
            return (
              <li key={item.id} className="py-2 last:pb-0">
                <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-1">
                  <span className="min-w-0 text-record wrap-anywhere text-slate-900">
                    {item.description}
                    <span className="ms-2 whitespace-nowrap text-record-meta text-slate-600">
                      × {item.quantity}
                    </span>
                  </span>
                  {returnTracking && (
                    <div className="flex flex-wrap gap-1">
                      <Tag
                        color={
                          check?.status === 'Found'
                            ? verificationColors.confirmed
                            : check?.status === 'Not found'
                              ? verificationColors.exception
                              : verificationColors.pending
                        }
                        className="m-0"
                      >
                        {check ? itemCheckLabel(check.status) : waitingForItemCheckLabel}
                      </Tag>
                      {check?.status === 'Found' && (
                        <Tag
                          color={
                            returnedLate
                              ? verificationColors.exception
                              : returned
                                ? verificationColors.confirmed
                                : verificationColors.pending
                          }
                          className="m-0"
                        >
                          {returnedLate
                            ? 'Returned late'
                            : returned
                              ? 'Returned'
                              : waitingForReturnLabel}
                        </Tag>
                      )}
                    </div>
                  )}
                </div>
                {item.serialNumber && (
                  <p className="mt-1 text-record-meta wrap-anywhere text-slate-600">
                    Serial number: {item.serialNumber}
                  </p>
                )}
                {check?.status === 'Not found' && (
                  <p className="mt-1 text-record-meta wrap-anywhere text-slate-600">
                    Verification remarks: {check.remarks}
                  </p>
                )}
                {returned && check?.status === 'Found' && (
                  <p className="mt-1 text-record-meta wrap-anywhere text-slate-600">
                    Actual return: {formatRecordDateTime(returned.returnedAt)}
                    {returned.recordedBy && ` · Recorded by ${returned.recordedBy.name}`}
                    {returned.remarks && ` · ${returned.remarks}`}
                  </p>
                )}
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="mt-2 text-record-meta text-slate-600">No items listed on this pass.</p>
      )}
    </section>
  )
}
