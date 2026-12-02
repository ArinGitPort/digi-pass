import { useId } from 'react'
import { CheckOutlined, CloseOutlined } from '@ant-design/icons'
import { Button, Form, Input, Modal, Segmented, Tag } from 'antd'
import { PassIdentityPanel } from '../../components/common/PassIdentityPanel'
import { RequestItemList } from '../../components/common/RequestItemList'
import { approvalStatusLabel, itemCheckLabel, verificationColors } from '../../utils/pass-display'
import type { ItemCheck, ItemChecks, PassRequest } from '../../types/pass'

type DraftCheck = { status: 'Unchecked' | ItemCheck['status']; remarks?: string }
type CheckFormValues = { checks: Record<string, DraftCheck> }

const maxRemarksLength = 500

const checkOptions = [
  { label: 'Unchecked', value: 'Unchecked' },
  {
    label: itemCheckLabel('Found'),
    value: 'Found',
    icon: <CheckOutlined aria-hidden className="text-green-700" />,
  },
  {
    label: itemCheckLabel('Not found'),
    value: 'Not found',
    icon: <CloseOutlined aria-hidden className="text-red-700" />,
  },
] as const

function ItemCheckForm({
  request,
  formId,
  onSave,
}: {
  request: PassRequest
  formId: string
  onSave: (checks: ItemChecks) => void
}) {
  const [form] = Form.useForm<CheckFormValues>()
  const draftChecks = Form.useWatch('checks', form)
  const initialChecks: CheckFormValues['checks'] = Object.fromEntries(
    request.items.map(({ id }) => [id, request.itemChecks?.[id] ?? { status: 'Unchecked' }]),
  )
  const checkedCount = request.items.filter(({ id }) => {
    const status = draftChecks?.[id]?.status ?? initialChecks[id].status
    return status !== 'Unchecked'
  }).length

  const submitChecks = ({ checks }: CheckFormValues) => {
    const saved: ItemChecks = {}
    for (const { id } of request.items) {
      const check = checks[id]
      if (check?.status === 'Found') saved[id] = { status: 'Found' }
      if (check?.status === 'Not found') {
        saved[id] = { status: 'Not found', remarks: check.remarks?.trim() ?? '' }
      }
    }
    onSave(saved)
  }

  return (
    <Form<CheckFormValues>
      id={formId}
      form={form}
      layout="vertical"
      initialValues={{ checks: initialChecks }}
      scrollToFirstError={{ focus: true }}
      onFinish={submitChecks}
    >
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2.5 sm:px-4">
          <h3 className="text-card-title font-semibold text-slate-900">Items on the pass</h3>
          <p
            className="text-record-meta font-medium text-slate-600"
            aria-live="polite"
            aria-atomic="true"
          >
            {checkedCount} of {request.items.length} checked
          </p>
        </div>
        <ul className="divide-y divide-slate-200">
          {request.items.map((item) => {
            const check = draftChecks?.[item.id] ?? initialChecks[item.id]
            const isMissing = check.status === 'Not found'

            return (
              <li key={item.id} className={`px-3 py-3 sm:px-4 ${isMissing ? 'bg-red-50/50' : ''}`}>
                <div className="flex flex-col gap-2 min-[540px]:flex-row min-[540px]:items-center min-[540px]:justify-between">
                  <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                    <h4 className="min-w-0 text-record font-semibold wrap-anywhere text-slate-900">
                      {item.description}
                    </h4>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-caption font-medium whitespace-nowrap text-slate-700">
                      × {item.quantity}
                    </span>
                    {isMissing && (
                      <Tag color={verificationColors.exception} className="m-0">
                        {itemCheckLabel('Not found')}
                      </Tag>
                    )}
                  </div>

                  <Form.Item
                    name={['checks', item.id, 'status']}
                    className="mb-0 w-full shrink-0 min-[540px]:w-72"
                  >
                    <Segmented
                      block
                      size="small"
                      aria-label={`Check result for ${item.description}`}
                      options={[...checkOptions]}
                      className="bg-slate-100"
                      classNames={{
                        label:
                          'px-1 py-1.5 text-xs leading-4 wrap-anywhere whitespace-normal text-clip',
                      }}
                    />
                  </Form.Item>
                </div>

                {item.serialNumber && (
                  <p className="mt-1 text-record-meta wrap-anywhere text-slate-600">
                    Serial number: {item.serialNumber}
                  </p>
                )}
                {isMissing && (
                  <Form.Item
                    name={['checks', item.id, 'remarks']}
                    label={<span className="font-medium">Verification remarks</span>}
                    className="mt-3 mb-0"
                    extra={
                      <span className="block pt-1 text-right text-caption tabular-nums text-slate-600">
                        {check.remarks?.length ?? 0} / {maxRemarksLength}
                      </span>
                    }
                    rules={[
                      {
                        required: true,
                        whitespace: true,
                        message: 'Enter a remark for this item.',
                      },
                    ]}
                  >
                    <Input.TextArea
                      placeholder="Explain why this item was not taken out"
                      autoSize={{ minRows: 2, maxRows: 4 }}
                      maxLength={maxRemarksLength}
                    />
                  </Form.Item>
                )}
              </li>
            )
          })}
        </ul>
      </section>
    </Form>
  )
}

export function ItemVerificationModal({
  request,
  onClose,
  onSave,
}: {
  request: PassRequest | null
  onClose: () => void
  onSave: (requestId: string, checks: ItemChecks) => void
}) {
  const formId = useId()
  const hasItems = Boolean(request?.items.length)

  return (
    <Modal
      title="Check pass items"
      open={request !== null}
      onCancel={onClose}
      centered
      width="min(600px, calc(100vw - 24px))"
      destroyOnHidden
      footer={
        <div className="flex flex-wrap justify-end gap-2">
          <Button onClick={onClose}>{hasItems ? 'Cancel' : 'Close'}</Button>
          {hasItems && (
            <Button type="primary" htmlType="submit" form={formId}>
              Save checks
            </Button>
          )}
        </div>
      }
    >
      {request && (
        <div className="space-y-4">
          <div className="rounded-lg border border-teal-200 bg-teal-50 p-3 text-teal-950">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-card-title font-semibold">{request.type}</h2>
              <Tag className="m-0">{approvalStatusLabel(request.status, request.type)}</Tag>
            </div>
            <p className="mt-1 text-record-meta">{request.id}</p>
          </div>
          <PassIdentityPanel identity={request.requester} />
          {hasItems ? (
            <>
              <p className="text-record-meta text-slate-600">
                Record which items were taken out. Add a remark for items not taken out.
              </p>
              <ItemCheckForm
                key={request.id}
                request={request}
                formId={formId}
                onSave={(checks) => onSave(request.id, checks)}
              />
            </>
          ) : (
            <RequestItemList items={request.items} />
          )}
        </div>
      )}
    </Modal>
  )
}
