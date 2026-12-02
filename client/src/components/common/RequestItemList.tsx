import { InboxOutlined } from '@ant-design/icons'
import { Tag } from 'antd'
import type { ItemChecks, PassItem } from '../../types/pass'

export function RequestItemList({ items, checks }: { items: PassItem[]; checks?: ItemChecks }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-3">
      <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-teal-800 uppercase">
        <InboxOutlined aria-hidden /> Items on the pass
      </h3>
      {items.length ? (
        <ul className="mt-2 divide-y divide-slate-100">
          {items.map((item) => {
            const check = checks?.[item.id]
            return (
              <li key={item.id} className="py-2 last:pb-0">
                <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-1">
                  <span className="min-w-0 text-record wrap-anywhere text-slate-900">
                    {item.description}
                    <span className="ms-2 whitespace-nowrap text-record-meta text-slate-600">
                      × {item.quantity}
                    </span>
                  </span>
                  {check && (
                    <Tag color={check.status === 'Found' ? 'green' : 'red'} className="m-0">
                      {check.status}
                    </Tag>
                  )}
                </div>
                {check?.status === 'Not found' && (
                  <p className="mt-1 text-record-meta wrap-anywhere text-slate-600">
                    Verification remarks: {check.remarks}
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
