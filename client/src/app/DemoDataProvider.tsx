import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  engineeringDemoIdentity,
  sampleApprovalTickets,
  sampleRequests,
} from '../data/preview-data'
import type { PassRequest, PassRequestDraft } from '../types/pass'
import { DemoDataContext } from './demo-data-context'

export function DemoDataProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState(sampleRequests)
  const [approvalTickets, setApprovalTickets] = useState(sampleApprovalTickets)

  const value = useMemo(
    () => ({
      identity: engineeringDemoIdentity,
      requests,
      approvalTickets,
      addRequest: (draft: PassRequestDraft) => {
        const request: PassRequest = {
          ...draft,
          id: `GP-DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
          submitted: new Date().toLocaleString(),
          status: 'Pending Department Head',
        }
        setRequests((current) => [request, ...current])
      },
      approveTicket: (ticketId: string) => {
        setApprovalTickets((current) =>
          current.map((ticket) => {
            if (ticket.id !== ticketId || ticket.disposition !== 'For approval') return ticket
            if (ticket.stage === 'Department Head') return { ...ticket, stage: 'HR' }
            return { ...ticket, disposition: 'Approved' }
          }),
        )
      },
      rejectTicket: (ticketId: string, reason: string) => {
        setApprovalTickets((current) =>
          current.map((ticket) =>
            ticket.id === ticketId && ticket.disposition === 'For approval'
              ? { ...ticket, disposition: 'Rejected', rejectionReason: reason }
              : ticket,
          ),
        )
      },
    }),
    [approvalTickets, requests],
  )

  return <DemoDataContext.Provider value={value}>{children}</DemoDataContext.Provider>
}
