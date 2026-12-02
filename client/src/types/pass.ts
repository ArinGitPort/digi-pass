export const returnableGatePass = 'Gate Pass — Returnable Items'
export const nonReturnableGatePass = 'Gate Pass — Non-Returnable Items'
export const vehicleRoutingSlip = 'Vehicle Routing Slip'
export const passTypes = [nonReturnableGatePass, returnableGatePass, vehicleRoutingSlip] as const

export type PassType = (typeof passTypes)[number]

export type PassStatus = 'Pending Department Head' | 'Pending HR' | 'Approved' | 'Rejected'

export type ApprovalStage = 'Department Head' | 'HR'

export type ApprovalDecision = {
  outcome: 'Approved' | 'Rejected'
  reviewer: DemoIdentity
  decidedAt: string
  reason?: string
}

export type PassItem = {
  id: string
  description: string
  quantity: number
  serialNumber?: string
}

export type ItemCheck = { status: 'Found' } | { status: 'Not found'; remarks: string }
export type ItemChecks = Partial<Record<string, ItemCheck>>
export type ItemReturns = Partial<
  Record<string, { returnedAt: string; remarks?: string; recordedBy?: DemoIdentity }>
>

export type DemoIdentity = {
  name: string
  employeeId: string
  department: string
}

export type VehicleDetails = {
  driverName?: string
  make: string
  model: string
  plateNumber: string
}

export type VehicleTrip = {
  clearance?: { reviewer: DemoIdentity; decidedAt: string; remarks?: string }
  departure?: { at: string; odometerKm: number }
  arrival?: { at: string; odometerKm: number }
}

export type PassRequest = {
  id: string
  type: PassType
  submitted: string
  status: PassStatus
  approvalHistory?: Partial<Record<ApprovalStage, ApprovalDecision>>
  itemChecks?: ItemChecks
  itemReturns?: ItemReturns
  securitySignOff?: { reviewer: DemoIdentity; decidedAt: string }
  requester: DemoIdentity
  responsiblePerson?: string
  exitAt: string
  returnAt?: string
  destination: string
  purpose: string
  items: PassItem[]
  vehicle?: VehicleDetails
  vehicleTrip?: VehicleTrip
}

export type PassRequestDraft = Omit<
  PassRequest,
  | 'id'
  | 'submitted'
  | 'status'
  | 'approvalHistory'
  | 'itemChecks'
  | 'itemReturns'
  | 'securitySignOff'
  | 'vehicleTrip'
>

export type ApprovalDisposition = 'For approval' | 'Approved' | 'Rejected'

export type ApprovalTicket = Omit<PassRequest, 'status' | 'approvalHistory'> & {
  stage: ApprovalStage
  disposition: ApprovalDisposition
  rejectionReason?: string
}
