import { useState } from 'react'
import { IdcardOutlined } from '@ant-design/icons'
import { Card, Table, Tag } from 'antd'
import type { TableColumnsType } from 'antd'
import { PageHeading } from '../../components/common/PageHeading'
import { ListPagination } from '../../components/common/ListPagination'
import { SearchFilterBar } from '../../components/common/SearchFilterBar'
import { TableResultCount } from '../../components/common/TableResultCount'
import { ViewDetailsButton } from '../../components/common/ViewDetailsButton'
import { useListPagination } from '../../hooks/useListPagination'
import {
  cardTitleClasses,
  dataCardClasses,
  pageContainerClasses,
  passTableClasses,
  recordMetadataClasses,
  tableIconClasses,
} from '../../styles/uiClasses'
import { formatRecordDate, formatRecordDateTime } from '../../utils/record-dates'
import { sampleVisitorPasses } from './visitor-preview-data'
import type { VisitorPass, VisitStatus } from './visitor-preview-data'
import { VisitorPassDetailsModal } from './VisitorPassDetailsModal'
import { VisitStatusTag } from './VisitStatusTag'

const visitStatuses: VisitStatus[] = ['Scheduled', 'Checked in', 'Checked out']
const statusOptions = visitStatuses.map((status) => ({ label: status, value: status }))

const columns: TableColumnsType<VisitorPass> = [
  {
    title: 'VISITOR',
    key: 'visitor',
    render: (_, visitor) => (
      <div className="flex items-center gap-[9px]">
        <span className={tableIconClasses}>
          <IdcardOutlined aria-hidden />
        </span>
        <div className="whitespace-normal">
          <div className="font-semibold text-slate-900">{visitor.name}</div>
          <div className={`${recordMetadataClasses} mt-0.5`}>
            {visitor.visitorId} · {visitor.organization}
          </div>
        </div>
      </div>
    ),
  },
  {
    title: 'PASS ID',
    dataIndex: 'passId',
    render: (passId: string) => (
      <span className="text-record-meta font-semibold text-teal-900">{passId}</span>
    ),
  },
  {
    title: 'PURPOSE OF VISIT',
    dataIndex: 'purpose',
    render: (purpose: string, visit) => (
      <div className="whitespace-normal">
        <div className="font-medium text-slate-900">{purpose}</div>
        <div className={`${recordMetadataClasses} mt-0.5`}>Host: {visit.host}</div>
      </div>
    ),
  },
  {
    title: 'VISIT DATE',
    dataIndex: 'visitDate',
    render: (date: string) => (
      <span className={recordMetadataClasses}>{formatRecordDate(date)}</span>
    ),
  },
  {
    title: 'CHECK-IN',
    dataIndex: 'checkIn',
    render: (time?: string) => (time ? formatRecordDateTime(time) : '—'),
  },
  {
    title: 'CHECK-OUT',
    dataIndex: 'checkOut',
    render: (time?: string) => (time ? formatRecordDateTime(time) : '—'),
  },
  {
    title: 'STATUS',
    dataIndex: 'status',
    render: (status: VisitStatus) => <VisitStatusTag status={status} />,
  },
]

export function VisitorPassesPage() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<VisitStatus>()
  const [selectedVisit, setSelectedVisit] = useState<VisitorPass | null>(null)
  const closeDetails = () => setSelectedVisit(null)
  const searchTerm = query.trim().toLowerCase()
  const visibleVisits = sampleVisitorPasses.filter(
    (visit) =>
      (!status || visit.status === status) &&
      [
        visit.passId,
        visit.visitorId,
        visit.name,
        visit.organization,
        visit.purpose,
        visit.host,
        formatRecordDate(visit.visitDate),
      ].some((field) => field.toLowerCase().includes(searchTerm)),
  )
  const { pageItems, pagination, resetPage } = useListPagination(visibleVisits)

  return (
    <div className={pageContainerClasses}>
      <PageHeading
        title="Visitor passes"
        description="Look up visitor registrations and check-in activity."
        action={<Tag color="cyan">Sample data</Tag>}
      />
      <div className="max-w-[730px]">
        <SearchFilterBar<VisitStatus>
          searchLabel="Search visitors"
          query={query}
          onQueryChange={(value) => {
            setQuery(value)
            resetPage()
          }}
          filterLabel="Visit status"
          filterPlaceholder="All statuses"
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
        title={<h2 className={cardTitleClasses}>Visitor registration log</h2>}
        extra={
          <TableResultCount
            matching={visibleVisits.length}
            total={sampleVisitorPasses.length}
            label="visits"
          />
        }
      >
        <Table<VisitorPass>
          className={passTableClasses}
          rowKey="passId"
          columns={[
            ...columns,
            {
              title: 'ACTION',
              key: 'actions',
              width: 80,
              fixed: 'right',
              align: 'center',
              render: (_, visit) => (
                <ViewDetailsButton
                  label={`View details for ${visit.name}, pass ${visit.passId}`}
                  onClick={() => setSelectedVisit(visit)}
                />
              ),
            },
          ]}
          dataSource={pageItems}
          pagination={false}
          scroll={{ x: 840 }}
          size="middle"
          locale={{ emptyText: 'No visits match your search or filter.' }}
        />
        <ListPagination {...pagination} />
      </Card>

      <VisitorPassDetailsModal visit={selectedVisit} onClose={closeDetails} />
    </div>
  )
}
