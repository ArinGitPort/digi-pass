import { createContext, useContext } from 'react'
import type {
  ApprovalStage,
  ApprovalTicket,
  ItemChecks,
  PassRequest,
  PassRequestDraft,
} from '../types/pass'
import type { engineeringDemoIdentity } from '../data/preview-data'

export type DemoDataContextValue = {
  identity: typeof engineeringDemoIdentity
  requests: PassRequest[]
  approvalTickets: ApprovalTicket[]
  addRequest: (draft: PassRequestDraft) => void
  approveTicket: (ticketId: string, stage: ApprovalStage) => void
  rejectTicket: (ticketId: string, stage: ApprovalStage, reason: string) => void
  saveItemChecks: (requestId: string, checks: ItemChecks) => void
  recordItemReturns: (requestId: string, dates: Record<string, string>) => void
  signOffPass: (requestId: string) => void
}

export const DemoDataContext = createContext<DemoDataContextValue | null>(null)

export function useDemoData() {
  const context = useContext(DemoDataContext)
  if (!context) throw new Error('useDemoData must be used within DemoDataProvider')
  return context
}
