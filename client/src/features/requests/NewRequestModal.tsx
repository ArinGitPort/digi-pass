import { useId } from 'react'
import {
  Button,
  Checkbox,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
  Typography,
} from 'antd'
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons'
import type { Dayjs } from 'dayjs'
import { DemoIdentityPanel } from '../../components/common/DemoIdentityPanel'
import type {
  DemoIdentity,
  PassItem,
  PassRequestDraft,
  PassType,
  VehicleDetails,
} from '../../types/pass'

const { Text } = Typography

type RequestFormValues = {
  type: PassType
  exitAt: Dayjs
  returnAt?: Dayjs
  destination: string
  purpose: string
  items?: PassItem[]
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

export function NewRequestModal({ open, identity, onCancel, onSubmit }: NewRequestModalProps) {
  const [form] = Form.useForm<RequestFormValues>()
  const formId = useId()
  const selectedType = Form.useWatch('type', form) ?? 'Gate Pass'

  const handleFinish = (values: RequestFormValues) => {
    const vehicle: VehicleDetails | undefined =
      selectedType === 'Vehicle Pass'
        ? {
            make: values.vehicleMake?.trim() ?? '',
            model: values.vehicleModel?.trim() ?? '',
            plateNumber: values.plateNumber?.trim() ?? '',
          }
        : undefined

    const draft: PassRequestDraft = {
      type: values.type,
      requester: identity,
      exitAt: values.exitAt.toISOString(),
      ...(values.type === 'Return Pass' && values.returnAt
        ? { returnAt: values.returnAt.toISOString() }
        : {}),
      destination: values.destination.trim(),
      purpose: values.purpose.trim(),
      items: (values.items ?? [])
        .filter((item) => item.description.trim())
        .map((item) => ({
          ...item,
          id: crypto.randomUUID(),
          description: item.description.trim(),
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
          <Button type="primary" htmlType="submit" form={formId} className="font-semibold">
            Submit request
          </Button>
        </div>
      }
      width="min(800px, calc(100vw - 24px))"
      centered
      destroyOnHidden
      classNames={{
        container: 'flex max-h-[calc(100dvh-24px)] flex-col overflow-hidden p-0',
        header: 'm-0 shrink-0 border-b border-slate-200 px-4 py-3 pe-12 sm:px-6 sm:py-4 sm:pe-12',
        title: 'text-lg font-semibold text-slate-900',
        body: 'min-h-0 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6',
        footer: 'm-0 shrink-0 border-t border-slate-200 bg-slate-50 px-4 py-3 sm:px-6',
      }}
    >
      <Text className="mb-4 block text-sm text-slate-600">
        Choose a pass type, then complete the required fields.
      </Text>
      <Form<RequestFormValues>
        id={formId}
        form={form}
        layout="vertical"
        className="[&_.ant-form-item-label>label]:font-medium [&_.ant-form-item-label>label]:text-slate-700"
        initialValues={{ type: 'Gate Pass', items: [] }}
        clearOnDestroy
        scrollToFirstError={{ focus: true }}
        onFinish={handleFinish}
      >
        <DemoIdentityPanel identity={identity} />

        <div className="grid sm:grid-cols-2 sm:gap-x-4">
          <Form.Item label="Pass type" name="type" rules={[{ required: true }]}>
            <Select
              options={[
                { label: 'Gate Pass', value: 'Gate Pass' },
                { label: 'Vehicle Pass', value: 'Vehicle Pass' },
                { label: 'Return Pass', value: 'Return Pass' },
              ]}
            />
          </Form.Item>
          <Form.Item
            label="Planned exit date and time"
            name="exitAt"
            rules={[{ required: true, message: 'Select the planned exit date and time.' }]}
          >
            <DatePicker showTime className="w-full" format="MMM D, YYYY h:mm A" />
          </Form.Item>
        </div>

        {selectedType === 'Return Pass' && (
          <Form.Item
            label="Expected return date and time"
            name="returnAt"
            dependencies={['exitAt']}
            rules={[
              { required: true, message: 'Select the expected return date and time.' },
              ({ getFieldValue }) => ({
                validator(_, value: Dayjs | undefined) {
                  const exitAt = getFieldValue('exitAt') as Dayjs | undefined
                  if (!value || !exitAt || value.isAfter(exitAt)) return Promise.resolve()
                  return Promise.reject(
                    new Error('Expected return must be after the planned exit.'),
                  )
                },
              }),
            ]}
          >
            <DatePicker showTime className="w-full" format="MMM D, YYYY h:mm A" />
          </Form.Item>
        )}

        {selectedType === 'Vehicle Pass' && (
          <section
            aria-label="Vehicle details"
            className="mb-5 rounded-lg border border-slate-200 bg-slate-50 px-3 pt-3 sm:px-4"
          >
            <Text className="mb-3 block text-sm font-semibold text-slate-900">Vehicle details</Text>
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

        <Form.Item label="Items to bring (optional)">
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
                        rules={[
                          { required: true, whitespace: true, message: 'Describe this item.' },
                        ]}
                      >
                        <Input placeholder={`Item ${index + 1} description`} maxLength={160} />
                      </Form.Item>
                    </div>
                    <div className="min-w-0 [&_.ant-input-number]:w-full">
                      <Form.Item
                        name={[field.name, 'quantity']}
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
                  </div>
                ))}
                <Button
                  className="mt-0.5 font-medium"
                  color="primary"
                  variant="dashed"
                  icon={<PlusOutlined />}
                  onClick={() => add({ quantity: 1 })}
                >
                  Add item
                </Button>
              </div>
            )}
          </Form.List>
        </Form.Item>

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
      </Form>
    </Modal>
  )
}
