import type { ApprovalTicket, DemoIdentity, PassRequest } from '../types/pass'

export const engineeringDemoIdentity: DemoIdentity = {
  name: 'Engineering Demo Account',
  employeeId: 'ENG-DEMO-001',
  department: 'Engineering',
}

const sampleRequesterA: DemoIdentity = {
  name: 'Engineering Demo Requester A',
  employeeId: 'ENG-DEMO-002',
  department: 'Engineering',
}

const sampleRequesterB: DemoIdentity = {
  name: 'Engineering Demo Requester B',
  employeeId: 'ENG-DEMO-003',
  department: 'Engineering',
}

export const sampleRequests: PassRequest[] = [
  {
    id: 'GP-DEMO-0138',
    type: 'Gate Pass',
    submitted: 'Nov 30, 2026',
    status: 'Pending Department Head',
    requester: sampleRequesterA,
    exitAt: '2026-12-04T08:30:00+08:00',
    destination: 'Engineering stores',
    purpose: 'Collect approved equipment',
    items: [{ id: 'ITEM-DEMO-001', description: 'Equipment sample', quantity: 1 }],
  },
  {
    id: 'GP-DEMO-0137',
    type: 'Vehicle Pass',
    submitted: 'Nov 28, 2026',
    status: 'Pending HR',
    approvalHistory: {
      'Department Head': {
        outcome: 'Approved',
        reviewer: 'Lena Santos',
        decidedAt: '2026-11-28T10:15:00+08:00',
      },
    },
    requester: sampleRequesterB,
    exitAt: '2026-12-05T09:00:00+08:00',
    destination: 'Main office',
    purpose: 'Scheduled work visit',
    items: [],
    vehicle: { make: 'Demo', model: 'Fleet vehicle', plateNumber: 'DEMO-002' },
  },
  {
    id: 'GP-DEMO-0136',
    type: 'Return Pass',
    submitted: 'Nov 26, 2026',
    status: 'Approved',
    approvalHistory: {
      'Department Head': {
        outcome: 'Approved',
        reviewer: 'Lena Santos',
        decidedAt: '2026-11-26T11:20:00+08:00',
      },
      HR: {
        outcome: 'Approved',
        reviewer: 'Adrian Lim',
        decidedAt: '2026-11-27T09:40:00+08:00',
      },
    },
    requester: sampleRequesterA,
    exitAt: '2026-12-06T08:00:00+08:00',
    returnAt: '2026-12-06T16:30:00+08:00',
    destination: 'Main office',
    purpose: 'Scheduled work visit',
    items: [],
  },
]

export const sampleApprovalTickets: ApprovalTicket[] = [
  {
    id: 'AP-DEMO-001',
    type: 'Gate Pass',
    submitted: 'Nov 30, 2026',
    stage: 'Department Head',
    disposition: 'For approval',
    requester: sampleRequesterA,
    exitAt: '2026-12-04T08:30:00+08:00',
    destination: 'Engineering stores',
    purpose: 'Collect approved equipment',
    items: [{ id: 'ITEM-DEMO-002', description: 'Equipment sample', quantity: 1 }],
  },
  {
    id: 'AP-DEMO-002',
    type: 'Vehicle Pass',
    submitted: 'Nov 29, 2026',
    stage: 'HR',
    disposition: 'For approval',
    requester: sampleRequesterB,
    exitAt: '2026-12-05T09:00:00+08:00',
    destination: 'Main office',
    purpose: 'Scheduled work visit',
    items: [],
    vehicle: { make: 'Demo', model: 'Fleet vehicle', plateNumber: 'DEMO-002' },
  },
]
