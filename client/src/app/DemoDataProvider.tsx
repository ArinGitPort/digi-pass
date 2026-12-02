import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  demoReviewers,
  demoSecurityReviewer,
  engineeringDemoIdentity,
  sampleRequests,
} from '../data/preview-data'
import type {
  ApprovalDecision,
  ApprovalStage,
  ApprovalTicket,
  ItemChecks,
  PassRequest,
  PassRequestDraft,
} from '../types/pass'
import { DemoDataContext } from './demo-data-context'
import {
  canEditPreviewItemChecks,
  canSignOffPreviewPass,
  getUnreturnedPreviewItems,
} from './demo-item-checks'

function pendingStage(status: PassRequest['status']): ApprovalStage | undefined {
  if (status === 'Pending Department Head') return 'Department Head'
  if (status === 'Pending HR') return 'HR'
}

function toApprovalTicket(request: PassRequest): ApprovalTicket {
  const { status, approvalHistory, ...details } = request
  const stage =
    pendingStage(status) ??
    (status === 'Approved' || approvalHistory?.HR ? 'HR' : 'Department Head')
  return {
    ...details,
    stage,
    disposition: status === 'Approved' || status === 'Rejected' ? status : 'For approval',
    rejectionReason: approvalHistory?.[stage]?.reason,
  }
}

export function DemoDataProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState(sampleRequests)

  const value = useMemo(() => {
    const recordDecision = (
      id: string,
      stage: ApprovalStage,
      outcome: ApprovalDecision['outcome'],
      reason?: string,
    ) => {
      const decision: ApprovalDecision = {
        outcome,
        reviewer: { ...demoReviewers[stage] },
        decidedAt: new Date().toISOString(),
        ...(reason ? { reason } : {}),
      }
      setRequests((current) =>
        current.map((request) => {
          if (request.id !== id || pendingStage(request.status) !== stage) return request
          return {
            ...request,
            status: outcome === 'Approved' && stage === 'Department Head' ? 'Pending HR' : outcome,
            approvalHistory: { ...request.approvalHistory, [stage]: decision },
          }
        }),
      )
    }

    return {
      identity: engineeringDemoIdentity,
      requests,
      approvalTickets: requests.map(toApprovalTicket),
      addRequest: (draft: PassRequestDraft) => {
        const request: PassRequest = {
          ...draft,
          id: `GP-DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
          submitted: new Date().toISOString(),
          status: 'Pending Department Head',
        }
        setRequests((current) => [request, ...current])
      },
      approveTicket: (id: string, stage: ApprovalStage) => recordDecision(id, stage, 'Approved'),
      rejectTicket: (id: string, stage: ApprovalStage, reason: string) => {
        const trimmed = reason.trim()
        if (trimmed) recordDecision(id, stage, 'Rejected', trimmed)
      },
      saveItemChecks: (id: string, checks: ItemChecks) => {
        setRequests((current) =>
          current.map((request) => {
            if (request.id !== id || !canEditPreviewItemChecks(request)) return request
            const hasMissingRemark = request.items.some(({ id: itemId }) => {
              const check = checks[itemId]
              return check?.status === 'Not found' && !check.remarks.trim()
            })
            if (hasMissingRemark) return request
            const itemChecks = Object.fromEntries(
              request.items.flatMap(({ id: itemId }) => {
                const check = checks[itemId]
                return check ? [[itemId, check] as const] : []
              }),
            )
            return { ...request, itemChecks }
          }),
        )
      },
      recordItemReturns: (id: string, dates: Record<string, string>) => {
        const now = Date.now()
        setRequests((current) =>
          current.map((request) => {
            if (request.id !== id) return request
            const entries = getUnreturnedPreviewItems(request).flatMap(({ id: itemId }) => {
              const returnedAt = dates[itemId]
              const timestamp = Date.parse(returnedAt ?? '')
              if (!Number.isFinite(timestamp) || timestamp > now) return []
              return [[itemId, { returnedAt, recordedBy: { ...demoSecurityReviewer } }]] as const
            })
            if (!entries.length) return request
            return {
              ...request,
              itemReturns: { ...request.itemReturns, ...Object.fromEntries(entries) },
            }
          }),
        )
      },
      signOffPass: (id: string) => {
        const securitySignOff = {
          reviewer: { ...demoSecurityReviewer },
          decidedAt: new Date().toISOString(),
        }
        setRequests((current) =>
          current.map((request) =>
            request.id === id && canSignOffPreviewPass(request)
              ? { ...request, securitySignOff }
              : request,
          ),
        )
      },
    }
  }, [requests])

  return <DemoDataContext.Provider value={value}>{children}</DemoDataContext.Provider>
}
