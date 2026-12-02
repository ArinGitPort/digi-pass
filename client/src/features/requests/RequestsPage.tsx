import { useState } from 'react'
import { App as AntApp, Card } from 'antd'
import { AddActionButton } from '../../components/common/AddActionButton'
import { PageHeading } from '../../components/common/PageHeading'
import { ListPagination } from '../../components/common/ListPagination'
import { PassRequestsTable } from '../../components/common/PassRequestsTable'
import { SearchFilterBar } from '../../components/common/SearchFilterBar'
import { TableResultCount } from '../../components/common/TableResultCount'
import { useDemoData } from '../../app/demo-data-context'
import { useListPagination } from '../../hooks/useListPagination'
import { NewRequestModal } from './NewRequestModal'
import { RequestDetailsModal } from './RequestDetailsModal'
import type { PassRequest, PassRequestDraft, PassStatus } from '../../types/pass'
import { cardTitleClasses, dataCardClasses, pageContainerClasses } from '../../styles/uiClasses'
import { approvalStatusLabel, getPassStatusDisplay } from '../../utils/pass-display'
import { formatRecordDateTime } from '../../utils/record-dates'

const requestStatuses: PassStatus[] = [
  'Pending Department Head',
  'Pending HR',
  'Approved',
  'Rejected',
]
const statusOptions = requestStatuses.map((status) => ({
  label: approvalStatusLabel(status),
  value: status,
}))

export function RequestsPage() {
  const { message } = AntApp.useApp()
  const { identity, requests, addRequest } = useDemoData()
  const [requestModalOpen, setRequestModalOpen] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<PassRequest | null>(null)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<PassStatus>()
  const searchTerm = query.trim().toLowerCase()
  const visibleRequests = requests.filter((request) => {
    if (status && request.status !== status) return false
    const { primary, approvalLabel } = getPassStatusDisplay(request, request.status)
    return [
      request.id,
      request.type,
      request.submitted,
      formatRecordDateTime(request.submitted),
      primary.text,
      approvalLabel ?? '',
      request.destination,
      request.purpose,
    ].some((field) => field.toLowerCase().includes(searchTerm))
  })
  const { pageItems, pagination, resetPage } = useListPagination(visibleRequests)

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
        action={<AddActionButton label="New request" onClick={() => setRequestModalOpen(true)} />}
      />

      <div className="max-w-[730px]">
        <SearchFilterBar<PassStatus>
          searchLabel="Search requests"
          query={query}
          onQueryChange={(value) => {
            setQuery(value)
            resetPage()
          }}
          filterLabel="Approval status"
          filterPlaceholder="All approval statuses"
          filterOptions={statusOptions}
          filterValue={status}
          onFilterChange={(value) => {
            setStatus(value)
            resetPage()
          }}
        />
      </div>

      <Card
        className={`${dataCardClasses} mt-[18px]`}
        title={<h2 className={cardTitleClasses}>Request history</h2>}
        extra={
          <TableResultCount
            matching={visibleRequests.length}
            total={requests.length}
            label="requests"
          />
        }
      >
        <PassRequestsTable
          requests={pageItems}
          onViewDetails={setSelectedRequest}
          emptyText={searchTerm || status ? 'No requests match your search or filter.' : undefined}
        />
        <ListPagination {...pagination} />
      </Card>

      <RequestDetailsModal request={selectedRequest} onClose={() => setSelectedRequest(null)} />

      <NewRequestModal
        open={requestModalOpen}
        identity={identity}
        onCancel={() => setRequestModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
