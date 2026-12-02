import { useId } from 'react'
import { App as AntApp, Button, ConfigProvider, DatePicker, Form, Modal, TimePicker } from 'antd'
import type { KeyboardEvent } from 'react'
import type { Dayjs } from 'dayjs'
import { getUnreturnedPreviewItems } from '../../app/demo-item-checks'
import type { PassRequest } from '../../types/pass'
import {
  formatRecordDateTime,
  recordDateInputFormat,
  recordTimeInputFormat,
  toSingaporeTimestamp,
} from '../../utils/record-dates'

type ReturnForm = { returnedAt: Record<string, { date?: Dayjs; time?: Dayjs }> }

const pickerPopupAlign = { overflow: { shiftX: true, adjustY: 1 } }

function confirmPickerInput(event: KeyboardEvent<HTMLElement>) {
  if (event.key === 'Enter') event.preventDefault()
}

export function ReturnItemsModal({
  request,
  onClose,
  onSave,
}: {
  request: PassRequest | null
  onClose: () => void
  onSave: (requestId: string, dates: Record<string, string>) => void
}) {
  const formId = useId()
  const { message } = AntApp.useApp()
  const items = request ? getUnreturnedPreviewItems(request) : []

  function submit({ returnedAt }: ReturnForm) {
    if (!request) return
    const dates = Object.fromEntries(
      items.flatMap(({ id }) => {
        const { date, time } = returnedAt?.[id] ?? {}
        return date && time ? [[id, toSingaporeTimestamp(date, time)]] : []
      }),
    )
    if (!Object.keys(dates).length) {
      message.warning('Enter the actual return date and time for at least one item.')
      return
    }
    onSave(request.id, dates)
  }

  return (
    <Modal
      title="Record item returns"
      open={request !== null}
      onCancel={onClose}
      centered
      width="min(600px, calc(100vw - 24px))"
      destroyOnHidden
      footer={[
        <Button key="cancel" onClick={onClose}>
          Cancel
        </Button>,
        <Button key="save" type="primary" htmlType="submit" form={formId}>
          Save returns
        </Button>,
      ]}
    >
      {request && (
        <Form<ReturnForm> id={formId} layout="vertical" onFinish={submit} className="space-y-3">
          <div className="rounded-lg border border-teal-200 bg-teal-50 p-3 text-teal-950">
            <p className="text-card-title font-semibold">{request.id}</p>
            {request.returnAt && (
              <p className="mt-1 text-record-meta">
                Expected return: {formatRecordDateTime(request.returnAt)}
              </p>
            )}
          </div>
          <p className="text-record-meta text-slate-600">
            Enter when each line was returned in full, in Singapore time. Leave outstanding items
            blank.
          </p>
          {items.map((item) => {
            const dateField = ['returnedAt', item.id, 'date']
            const timeField = ['returnedAt', item.id, 'time']

            return (
              <section key={item.id} className="rounded-lg border border-slate-200 p-3">
                <h3 className="text-card-title font-semibold text-slate-900">
                  {item.description} × {item.quantity}
                </h3>
                {item.serialNumber && (
                  <p className="mt-1 text-record-meta text-slate-600">
                    Serial number: {item.serialNumber}
                  </p>
                )}
                <div className="mt-2 grid items-start gap-2 min-[420px]:grid-cols-2">
                  <ConfigProvider theme={{ components: { DatePicker: { cellWidth: 32 } } }}>
                    <Form.Item
                      className="!mb-0"
                      name={dateField}
                      label="Actual return date"
                      dependencies={[timeField]}
                      rules={[
                        ({ getFieldValue }) => ({
                          validator: (_, date: Dayjs | undefined) =>
                            !date && getFieldValue(timeField)
                              ? Promise.reject(new Error('Enter the return date.'))
                              : Promise.resolve(),
                        }),
                      ]}
                    >
                      <DatePicker
                        className="w-full"
                        format={recordDateInputFormat}
                        popupAlign={pickerPopupAlign}
                        onKeyDown={confirmPickerInput}
                      />
                    </Form.Item>
                  </ConfigProvider>
                  <Form.Item
                    className="!mb-0"
                    name={timeField}
                    label="Actual return time"
                    dependencies={[dateField]}
                    rules={[
                      ({ getFieldValue }) => ({
                        validator: (_, time: Dayjs | undefined) => {
                          const date = getFieldValue(dateField) as Dayjs | undefined
                          if (date && !time)
                            return Promise.reject(new Error('Enter the return time.'))
                          if (
                            date &&
                            time &&
                            Date.parse(toSingaporeTimestamp(date, time)) > Date.now()
                          )
                            return Promise.reject(
                              new Error('Enter a time that has already occurred.'),
                            )
                          return Promise.resolve()
                        },
                      }),
                    ]}
                  >
                    <TimePicker
                      className="w-full"
                      use12Hours
                      format={recordTimeInputFormat}
                      showNow={false}
                      popupAlign={pickerPopupAlign}
                      onKeyDown={confirmPickerInput}
                    />
                  </Form.Item>
                </div>
              </section>
            )
          })}
        </Form>
      )}
    </Modal>
  )
}
