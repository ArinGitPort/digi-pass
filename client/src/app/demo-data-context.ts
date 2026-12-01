import { createContext, useContext } from 'react'
import type { ApprovalTicket, PassRequest, PassRequestDraft } from '../types/pass'
import type { engineeringDemoIdentity } from '../data/preview-data'

export type DemoDataContextValue = {
  identity: typeof engineeringDemoIdentity
  requests: PassRequest[]
  approvalTickets: ApprovalTicket[]
  addRequest: (draft: PassRequestDraft) => void
  approveTicket: (ticketId: string) => void
  rejectTicket: (ticketId: string, reason: string) => void
}

export const DemoDataContext = createContext<DemoDataContextValue | null>(null)

export function useDemoData() {
  const context = useContext(DemoDataContext)
  if (!context) throw new Error('useDemoData must be used within DemoDataProvider')
  return context
}
