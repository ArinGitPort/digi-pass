import { PlusOutlined } from '@ant-design/icons'
import { Button, Tooltip } from 'antd'

export function AddActionButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Tooltip title={label} trigger={['hover', 'focus']}>
      <Button
        aria-label={label}
        htmlType="button"
        color="primary"
        variant="solid"
        shape="circle"
        size="large"
        className="size-11 shrink-0 p-0"
        icon={<PlusOutlined aria-hidden />}
        onClick={onClick}
      />
    </Tooltip>
  )
}
