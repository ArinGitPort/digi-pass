import { useId } from 'react'
import {
  Button,
  Checkbox,
  ConfigProvider,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
  Typography,
} from 'antd'
import type { DatePickerProps } from 'antd'
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons'
import type { Dayjs } from 'dayjs'
import { PassIdentityPanel } from '../../components/common/PassIdentityPanel'
import { passTypes, returnableGatePass, vehicleRoutingSlip } from '../../types/pass'
import type {
  DemoIdentity,
  PassItem,
  PassRequestDraft,
  PassType,
  VehicleDetails,
} from '../../types/pass'
import {
  recordDateTimeInputFormat,
  recordTimeInputFormat,
  toSingaporeTimestamp,
} from '../../utils/record-dates'

const { Text } = Typography
const passTypeOptions = passTypes.map((type) => ({ label: type, value: type }))

type RequestFormValues = {
  type: PassType
  exitAt: Dayjs
  returnAt?: Dayjs
  destination: string
  purpose: string
  responsiblePerson?: string
  items?: PassItem[]
  driverName?: string
  vehicleMake?: string
  vehicleModel?: string
  plateNumber?: string
  identityConfirmed?: boolean
}

type NewRequestModalProps = {
  open: boolean
  identity: DemoIdentity
  onCancel: () => void
  onSubmit: (draft: PassRequestDraft) => void
}

function RequestDateTimePicker(props: DatePickerProps) {
  return (
    <ConfigProvider theme={{ components: { DatePicker: { cellWidth: 32 } } }}>
      <DatePicker
        {...props}
        className="w-full"
        format={recordDateTimeInputFormat}
        showTime={{ format: recordTimeInputFormat, use12Hours: true }}
        showNow={false}
        popupAlign={{ overflow: { shiftX: true, adjustY: 1 } }}
        classNames={{
          popup: {
            root: 'max-[600px]:[&_.ant-picker-datetime-panel]:flex-col max-[600px]:[&_.ant-picker-time-panel_.ant-picker-content]:max-h-28',
          },
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter') event.preventDefault()
        }}
      />
    </ConfigProvider>
  )
}

export function NewRequestModal({ open, identity, onCancel, onSubmit }: NewRequestModalProps) {
  const [form] = Form.useForm<RequestFormValues>()
  const formId = useId()
  const selectedType = Form.useWatch('type', form)
  const isVehicle = selectedType === vehicleRoutingSlip
  const isReturnable = selectedType === returnableGatePass

  const handleFinish = (values: RequestFormValues) => {
    const vehicle: VehicleDetails | undefined =
      values.type === vehicleRoutingSlip
        ? {
            driverName: values.driverName?.trim(),
            make: values.vehicleMake?.trim() ?? '',
            model: values.vehicleModel?.trim() ?? '',
            plateNumber: values.plateNumber?.trim() ?? '',
          }
        : undefined

    const draft: PassRequestDraft = {
      type: values.type,
      requester: identity,
      exitAt: toSingaporeTimestamp(values.exitAt),
      ...(values.type === returnableGatePass && values.returnAt
        ? { returnAt: toSingaporeTimestamp(values.returnAt) }
        : {}),
      destination: values.destination.trim(),
      purpose: values.purpose.trim(),
      ...(!vehicle && { responsiblePerson: values.responsiblePerson?.trim() || identity.name }),
      items: (vehicle ? [] : (values.items ?? []))
        .filter((item) => item.description.trim())
        .map((item) => ({
          id: crypto.randomUUID(),
          description: item.description.trim(),
          quantity: item.quantity,
          ...(values.type === returnableGatePass && item.serialNumber?.trim()
            ? { serialNumber: item.serialNumber.trim() }
            : {}),
        })),
      ...(vehicle ? { vehicle } : {}),
    }

    onSubmit(draft)
    form.resetFields()
  }

  return (
    <Modal
      title="New pass request"
      open={open}
      onCancel={onCancel}
      footer={
        <div className="flex flex-wrap justify-end gap-2">
          <Button onClick={onCancel}>Cancel</Button>
          <Button
            type="primary"
            htmlType="submit"
            form={formId}
            disabled={!selectedType}
            className="font-semibold"
          >
            Submit request
          </Button>
        </div>
      }
      width="min(800px, calc(100vw - 24px))"
      centered
      destroyOnHidden
      classNames={{ title: 'text-lg font-semibold' }}
    >
      <Text className="mb-4 block text-sm text-slate-600">
        Choose a pass type, then complete the required fields.
      </Text>
      <Form<RequestFormValues>
        id={formId}
        form={form}
        layout="vertical"
        className="[&_.ant-form-item-label>label]:font-medium [&_.ant-form-item-label>label]:text-slate-700"
        initialValues={{ items: [], responsiblePerson: identity.name }}
        clearOnDestroy
        scrollToFirstError={{ focus: true }}
        onFinish={handleFinish}
      >
        <div className="mb-5">
          <PassIdentityPanel
            identity={identity}
            note="Identity verification is unavailable in this preview."
          />
        </div>

        <div className={selectedType ? 'grid sm:grid-cols-2 sm:gap-x-4' : 'max-w-sm'}>
          <Form.Item
            label="Pass type"
            name="type"
            rules={[{ required: true, message: 'Select a pass type.' }]}
            className={selectedType ? undefined : 'mb-0'}
          >
            <Select placeholder="Select a pass type" options={passTypeOptions} />
          </Form.Item>
          {selectedType && (
            <Form.Item
              label={isVehicle ? 'Planned departure (SGT)' : 'Planned exit (SGT)'}
              name="exitAt"
              rules={[
                {
                  required: true,
                  message: isVehicle
                    ? 'Select the planned departure date and time.'
                    : 'Select the planned exit date and time.',
                },
              ]}
            >
              <RequestDateTimePicker />
            </Form.Item>
          )}
        </div>

        {selectedType && (
          <>
            {!isVehicle && (
              <Form.Item
                label="Person responsible for the items"
                name="responsiblePerson"
                rules={[
                  {
                    required: true,
                    whitespace: true,
                    message: 'Enter the responsible person’s name.',
                  },
                ]}
              >
                <Input maxLength={120} />
              </Form.Item>
            )}

            {isReturnable && (
              <Form.Item
                label="Expected return (SGT)"
                name="returnAt"
                preserve={false}
                dependencies={['exitAt']}
                rules={[
                  { required: true, message: 'Select the expected return date and time.' },
                  ({ getFieldValue }) => ({
                    validator(_, value: Dayjs | undefined) {
                      const exitAt = getFieldValue('exitAt') as Dayjs | undefined
                      if (
                        !value ||
                        !exitAt ||
                        toSingaporeTimestamp(value) > toSingaporeTimestamp(exitAt)
                      )
                        return Promise.resolve()
                      return Promise.reject(
                        new Error('Expected return must be after the planned exit.'),
                      )
                    },
                  }),
                ]}
              >
                <RequestDateTimePicker />
              </Form.Item>
            )}

            {isVehicle && (
              <section
                aria-label="Vehicle details"
                className="mb-5 rounded-lg border border-slate-200 bg-slate-50 px-3 pt-3 sm:px-4"
              >
                <Text className="mb-3 block text-sm font-semibold text-slate-900">
                  Vehicle details
                </Text>
                <Form.Item
                  label="Driver’s name"
                  name="driverName"
                  rules={[
                    { required: true, whitespace: true, message: 'Enter the driver’s name.' },
                  ]}
                >
                  <Input maxLength={120} />
                </Form.Item>
                <div className="grid sm:grid-cols-3 sm:gap-x-4">
                  <Form.Item label="Make" name="vehicleMake" rules={[{ required: true }]}>
                    <Input placeholder="Vehicle make" />
                  </Form.Item>
                  <Form.Item label="Model" name="vehicleModel" rules={[{ required: true }]}>
                    <Input placeholder="Vehicle model" />
                  </Form.Item>
                  <Form.Item label="Plate number" name="plateNumber" rules={[{ required: true }]}>
                    <Input placeholder="Plate number" />
                  </Form.Item>
                </div>
              </section>
            )}

            <div className="grid sm:grid-cols-2 sm:gap-x-4">
              <Form.Item
                label="Destination"
                name="destination"
                rules={[{ required: true, whitespace: true, message: 'Enter a destination.' }]}
              >
                <Input placeholder="Where are you going?" maxLength={120} />
              </Form.Item>
              <Form.Item
                label="Purpose"
                name="purpose"
                rules={[
                  { required: true, whitespace: true, message: 'Enter the purpose of this pass.' },
                ]}
              >
                <Input placeholder="Reason for the pass" maxLength={200} />
              </Form.Item>
            </div>

            {!isVehicle && (
              <Form.Item label="Items on the pass (optional)">
                <Form.List name="items">
                  {(fields, { add, remove }) => (
                    <div>
                      {fields.map((field, index) => (
                        <div
                          className="grid w-full grid-cols-[minmax(0,1fr)_112px_38px] items-start gap-2.5 max-[600px]:grid-cols-[minmax(0,1fr)_84px_34px] max-[600px]:gap-1.5"
                          key={field.key}
                        >
                          <div className="min-w-0">
                            <Form.Item
                              name={[field.name, 'description']}
                              className={isReturnable ? 'mb-0' : undefined}
                              rules={[
                                {
                                  required: true,
                                  whitespace: true,
                                  message: 'Describe this item.',
                                },
                              ]}
                            >
                              <Input
                                placeholder={`Item ${index + 1} description`}
                                maxLength={160}
                              />
                            </Form.Item>
                          </div>
                          <div className="min-w-0 [&_.ant-input-number]:w-full">
                            <Form.Item
                              name={[field.name, 'quantity']}
                              className={isReturnable ? 'mb-0' : undefined}
                              rules={[{ required: true, message: 'Add a quantity.' }]}
                            >
                              <InputNumber min={1} aria-label={`Item ${index + 1} quantity`} />
                            </Form.Item>
                          </div>
                          <div className="[&_.ant-btn]:w-[38px] max-[600px]:[&_.ant-btn]:w-[34px]">
                            <Button
                              type="text"
                              danger
                              aria-label={`Remove item ${index + 1}`}
                              icon={<DeleteOutlined />}
                              onClick={() => remove(field.name)}
                            />
                          </div>
                          {isReturnable && (
                            <Form.Item
                              name={[field.name, 'serialNumber']}
                              preserve={false}
                              className="col-span-3 mb-4"
                            >
                              <Input
                                aria-label={`Serial number for item ${index + 1} (optional)`}
                                placeholder="Serial number (if applicable)"
                                maxLength={120}
                              />
                            </Form.Item>
                          )}
                        </div>
                      ))}
                      <Button
                        className="mt-0.5 font-medium"
                        color="primary"
                        variant="dashed"
                        icon={<PlusOutlined aria-hidden />}
                        onClick={() => add({ quantity: 1 })}
                      >
                        Add item
                      </Button>
                    </div>
                  )}
                </Form.List>
              </Form.Item>
            )}

            <Form.Item
              className="mb-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5"
              name="identityConfirmed"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, checked: boolean) =>
                    checked
                      ? Promise.resolve()
                      : Promise.reject(
                          new Error('Confirm the requester identity and request details.'),
                        ),
                },
              ]}
            >
              <Checkbox>
                I confirm the displayed requester identity and the details in this request.
              </Checkbox>
            </Form.Item>
          </>
        )}
      </Form>
    </Modal>
  )
}
