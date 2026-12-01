import { useState } from 'react'
import { App as AntApp, Button, Col, Row } from 'antd'
import {
  CarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  PlusOutlined,
} from '@ant-design/icons'
import { useDemoData } from '../../app/demo-data-context'
import { MetricCard } from '../../components/common/MetricCard'
import { PageHeading } from '../../components/common/PageHeading'
import type { PassRequestDraft } from '../../types/pass'
import { NewRequestModal } from '../requests/NewRequestModal'
import { RequestActivityCard } from './RequestActivityCard'
import { RecentRequestsCard } from './RecentRequestsCard'
import { pageContainerClasses } from '../../styles/uiClasses'

export function DashboardPage() {
  const { message } = AntApp.useApp()
  const { identity, requests, addRequest } = useDemoData()
  const [requestModalOpen, setRequestModalOpen] = useState(false)
  const awaitingReview = requests.filter(
    (request) => request.status === 'Pending Department Head' || request.status === 'Pending HR',
  ).length
  const approved = requests.filter((request) => request.status === 'Approved').length
  const vehiclePasses = requests.filter((request) => request.type === 'Vehicle Pass').length

  const handleSubmit = (draft: PassRequestDraft) => {
    addRequest(draft)
    setRequestModalOpen(false)
    message.success('Demo request added to My Requests.')
  }

  return (
    <div className={pageContainerClasses}>
      <PageHeading
        eyebrow="WORKSPACE OVERVIEW"
        title="Dashboard"
        description="A clear view of your pass requests and approvals."
        action={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            onClick={() => setRequestModalOpen(true)}
          >
            New request
          </Button>
        }
      />

      <div className="mb-[15px] flex min-h-[35px] items-center gap-2 rounded-[7px] border border-[#e3ebed] bg-[#f9fbfb] px-3 text-[10px] text-[#768992] max-[600px]:items-start max-[600px]:py-[9px] max-[600px]:leading-[1.5]">
        <span className="size-[6px] flex-none rounded-full bg-[#7aabb0] max-[600px]:mt-1" />
        UI preview | illustrative sample data | not connected to a live system
      </div>

      <Row gutter={[16, 16]} className="mb-4">
        <Col xs={24} sm={12} xl={6}>
          <MetricCard
            title="My requests"
            value={requests.length}
            icon={<FileTextOutlined />}
            tone="teal"
            caption="Requests submitted"
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <MetricCard
            title="Awaiting review"
            value={awaitingReview}
            icon={<ClockCircleOutlined />}
            tone="amber"
            caption="In the approval process"
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <MetricCard
            title="Approved"
            value={approved}
            icon={<CheckCircleOutlined />}
            tone="green"
            caption="Across this sample"
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <MetricCard
            title="Vehicle passes"
            value={vehiclePasses}
            icon={<CarOutlined />}
            tone="slate"
            caption="Included in sample requests"
          />
        </Col>
      </Row>

      <Row gutter={[16, 16]} align="stretch" className="flex-1">
        <Col xs={24} xl={16}>
          <RecentRequestsCard requests={requests.slice(0, 5)} />
        </Col>
        <Col xs={24} xl={8}>
          <RequestActivityCard requests={requests} />
        </Col>
      </Row>

      <NewRequestModal
        open={requestModalOpen}
        identity={identity}
        onCancel={() => setRequestModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
