export type PassType = 'Gate Pass' | 'Vehicle Pass' | 'Return Pass'

export type PassStatus = 'Pending Department Head' | 'Pending HR' | 'Approved' | 'Rejected'

export type ApprovalStage = 'Department Head' | 'HR'

export type ApprovalDecision = {
  outcome: 'Approved' | 'Rejected'
  reviewer: string
  decidedAt: string
  reason?: string
}

export type PassItem = {
  id: string
  description: string
  quantity: number
}

export type DemoIdentity = {
  name: string
  employeeId: string
  department: string
}

export type VehicleDetails = {
  make: string
  model: string
  plateNumber: string
}

export type PassRequest = {
  id: string
  type: PassType
  submitted: string
  status: PassStatus
  approvalHistory?: Partial<Record<ApprovalStage, ApprovalDecision>>
  requester: DemoIdentity
  exitAt: string
  returnAt?: string
  destination: string
  purpose: string
  items: PassItem[]
  vehicle?: VehicleDetails
}

export type PassRequestDraft = Omit<PassRequest, 'id' | 'submitted' | 'status' | 'approvalHistory'>

export type ApprovalDisposition = 'For approval' | 'Approved' | 'Rejected'

export type ApprovalTicket = Omit<PassRequest, 'status' | 'approvalHistory'> & {
  stage: ApprovalStage
  disposition: ApprovalDisposition
  rejectionReason?: string
}
