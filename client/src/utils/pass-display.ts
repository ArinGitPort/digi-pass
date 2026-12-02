import { nonReturnableGatePass, returnableGatePass, vehicleRoutingSlip } from '../types/pass'
import type { ApprovalTicket, ItemCheck, PassRequest, PassStatus, PassType } from '../types/pass'

export const verificationColors = {
  confirmed: 'green',
  pending: 'gold',
  inProgress: 'blue',
  exception: 'red',
} as const

export const waitingForReturnLabel = 'Waiting for return'
export const waitingForItemCheckLabel = 'Waiting for item check'
export const markCompleteLabel = 'Mark as complete'

export function itemCheckLabel(status: ItemCheck['status']) {
  return status === 'Found' ? 'Taken out' : 'Not taken out'
}

const approvalStates = {
  'Pending Department Head': {
    text: 'Waiting for Department Head',
    color: verificationColors.pending,
  },
  'Pending HR': { text: 'Waiting for HR', color: verificationColors.pending },
  Approved: { text: 'Approved', color: verificationColors.confirmed },
  Rejected: { text: 'Rejected', color: verificationColors.exception },
} satisfies Record<PassStatus, { text: string; color: string }>

export function approvalStatusLabel(status: PassStatus, type?: PassType) {
  return status === 'Approved' && type === returnableGatePass
    ? 'Approved for exit'
    : approvalStates[status].text
}

export function requiresSecurityReview(type: PassType) {
  return type !== nonReturnableGatePass
}

export function getApprovalTicketStatus(ticket: ApprovalTicket): PassStatus {
  if (ticket.disposition !== 'For approval') return ticket.disposition
  return ticket.stage === 'Department Head' ? 'Pending Department Head' : 'Pending HR'
}

type VerificationRecord = Pick<
  PassRequest,
  'type' | 'items' | 'itemChecks' | 'itemReturns' | 'securitySignOff' | 'vehicleTrip'
>

export function getOutgoingItems(request: Pick<PassRequest, 'items' | 'itemChecks'>) {
  return request.items.filter(({ id }) => request.itemChecks?.[id]?.status === 'Found')
}

export function getActualFinalReturn(request: VerificationRecord) {
  if (request.type !== returnableGatePass) return undefined
  if (request.items.some(({ id }) => !request.itemChecks?.[id])) return undefined
  const outgoing = getOutgoingItems(request)
  const dates = outgoing.flatMap(({ id }) => {
    const date = request.itemReturns?.[id]?.returnedAt
    return date && Number.isFinite(Date.parse(date)) ? [date] : []
  })
  if (!dates.length || dates.length !== outgoing.length) return undefined
  return dates.reduce((latest, date) => (Date.parse(date) > Date.parse(latest) ? date : latest))
}

export function isLateReturn(actual: string, expected?: string) {
  return Boolean(expected && Date.parse(actual) > Date.parse(expected))
}

const readyToComplete = {
  text: 'Ready to complete',
  color: verificationColors.pending,
  readyForSignOff: true,
} as const

export function getVerificationProgress(request: VerificationRecord):
  | {
      text: string
      color: string
      readyForSignOff?: true
    }
  | undefined {
  if (!requiresSecurityReview(request.type)) return undefined

  if (request.securitySignOff) return { text: 'Completed', color: verificationColors.confirmed }

  if (request.type === vehicleRoutingSlip) {
    const trip = request.vehicleTrip
    if (trip?.clearance && trip.departure && trip.arrival) return readyToComplete
    if (trip?.departure || trip?.arrival)
      return { text: 'Trip in progress', color: verificationColors.inProgress }
    if (trip?.clearance) return { text: 'Waiting for departure', color: verificationColors.pending }
    return { text: 'Waiting for clearance', color: verificationColors.pending }
  }

  const checked = request.items.filter(({ id }) => Boolean(request.itemChecks?.[id])).length
  if (checked < request.items.length) {
    return checked
      ? { text: 'Checking items', color: verificationColors.inProgress }
      : { text: waitingForItemCheckLabel, color: verificationColors.pending }
  }

  const outgoing = getOutgoingItems(request)
  const returned = outgoing.filter(({ id }) =>
    Number.isFinite(Date.parse(request.itemReturns?.[id]?.returnedAt ?? '')),
  ).length
  if (returned < outgoing.length) {
    return returned
      ? { text: 'Return in progress', color: verificationColors.inProgress }
      : { text: waitingForReturnLabel, color: verificationColors.pending }
  }

  return readyToComplete
}

export function getPassStatusDisplay(request: VerificationRecord, status: PassStatus) {
  const verification = status === 'Approved' ? getVerificationProgress(request) : undefined
  return verification
    ? { primary: verification, approvalLabel: approvalStatusLabel(status, request.type) }
    : { primary: approvalStates[status] }
}
