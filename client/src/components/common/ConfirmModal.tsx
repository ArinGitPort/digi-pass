import { Modal } from 'antd'
import type { ReactNode } from 'react'

type ConfirmModalProps = {
  title: ReactNode
  open: boolean
  confirmText: string
  danger?: boolean
  onConfirm: () => void
  onCancel: () => void
  children: ReactNode
}

export function ConfirmModal({
  title,
  open,
  confirmText,
  danger,
  onConfirm,
  onCancel,
  children,
}: ConfirmModalProps) {
  return (
    <Modal
      title={title}
      open={open}
      onCancel={onCancel}
      onOk={onConfirm}
      okText={confirmText}
      okButtonProps={{ danger }}
      width="min(480px, calc(100vw - 24px))"
      centered
      destroyOnHidden
    >
      {children}
    </Modal>
  )
}
