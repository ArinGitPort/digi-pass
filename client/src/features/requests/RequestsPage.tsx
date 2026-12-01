import { useState } from 'react'
import { App as AntApp, Button, Card, Typography } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { PageHeading } from '../../components/common/PageHeading'
import { PassRequestsTable } from '../../components/common/PassRequestsTable'
import { SearchFilterBar } from '../../components/common/SearchFilterBar'
import { useDemoData } from '../../app/demo-data-context'
import { NewRequestModal } from './NewRequestModal'
import type { PassRequestDraft, PassStatus } from '../../types/pass'
import { dataCardClasses, pageContainerClasses } from '../../styles/uiClasses'

const { Text } = Typography
const requestStatuses: PassStatus[] = [
  'Pending Department Head',
  'Pending HR',
  'Approved',
  'Rejected',
]
const statusOptions = requestStatuses.map((status) => ({ label: status, value: status }))

export function RequestsPage() {
  const { message } = AntApp.useApp()
  const { identity, requests, addRequest } = useDemoData()
  const [requestModalOpen, setRequestModalOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<PassStatus>()
  const searchTerm = query.trim().toLowerCase()
  const visibleRequests = requests.filter(
    (request) =>
      (!status || request.status === status) &&
      [
        request.id,
        request.type,
        request.submitted,
        request.status,
        request.destination,
        request.purpose,
      ].some((field) => field.toLowerCase().includes(searchTerm)),
  )

  const handleSubmit = (draft: PassRequestDraft) => {
    addRequest(draft)
    setRequestModalOpen(false)
    message.success('Demo request added to My Requests.')
  }

  return (
    <div className={pageContainerClasses}>
      <PageHeading
        eyebrow="REQUEST WORKSPACE"
        title="My requests"
        description="Review the requests attributed to the Engineering demo account."
        action={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setRequestModalOpen(true)}>
            New request
          </Button>
        }
      />

      <div className="max-w-[730px]">
        <SearchFilterBar<PassStatus>
          searchLabel="Search requests"
          query={query}
          onQueryChange={setQuery}
          filterLabel="Request status"
          filterPlaceholder="All statuses"
          filterOptions={statusOptions}
          filterValue={status}
          onFilterChange={setStatus}
        />
      </div>

      <Card
        className={`${dataCardClasses} mt-[18px]`}
        title={
          <div>
            <Text strong className="!text-[13px] !font-bold !text-[#2d4552]">
              Request history
            </Text>
            <br />
            <Text type="secondary" className="!text-[10px] !font-normal !text-[#8a989f]">
              {visibleRequests.length} of {requests.length} requests
            </Text>
          </div>
        }
      >
        <PassRequestsTable
          requests={visibleRequests}
          emptyText={searchTerm || status ? 'No requests match your search or filter.' : undefined}
        />
      </Card>

      <NewRequestModal
        open={requestModalOpen}
        identity={identity}
        onCancel={() => setRequestModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
