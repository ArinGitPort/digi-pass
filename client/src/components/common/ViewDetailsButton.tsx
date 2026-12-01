import { EyeOutlined } from '@ant-design/icons'
import { Button, Tooltip } from 'antd'

export function ViewDetailsButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Tooltip title="View details" trigger={['hover', 'focus']}>
      <Button
        type="text"
        icon={<EyeOutlined />}
        className="text-teal-700"
        aria-label={label}
        onClick={onClick}
      />
    </Tooltip>
  )
}
