import { Card, Descriptions, Tag, Typography } from 'antd'
import type { DemoIdentity } from '../../types/pass'

const { Text } = Typography

export function DemoIdentityPanel({ identity }: { identity: DemoIdentity }) {
  return (
    <Card
      size="small"
      className="mb-5 border-teal-200 bg-teal-50"
      classNames={{
        header: 'border-b-teal-100',
        title: 'text-sm font-semibold text-teal-900',
      }}
      title={
        <span className="flex flex-wrap items-center gap-2">
          Requester identity{' '}
          <Tag className="text-xs font-medium" color="cyan">
            Demo
          </Tag>
        </span>
      }
    >
      <Descriptions
        size="small"
        column={{ xs: 1, sm: 2, md: 3 }}
        classNames={{
          label: 'text-xs text-slate-600',
          content: 'text-xs font-medium text-slate-900',
        }}
        items={[
          { key: 'name', label: 'Name', children: identity.name },
          { key: 'employeeId', label: 'Employee ID', children: identity.employeeId },
          { key: 'department', label: 'Department', children: identity.department },
        ]}
      />
      <Text className="mt-2 block text-xs text-slate-600">
        Preview identity only. Authentication and verified attribution are not connected.
      </Text>
    </Card>
  )
}
