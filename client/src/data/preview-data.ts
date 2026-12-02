import type { ApprovalStage, DemoIdentity, PassRequest } from '../types/pass'

export const demoReviewers: Record<ApprovalStage, DemoIdentity> = {
  'Department Head': { name: 'Lena Santos', employeeId: 'ENG-DEMO-010', department: 'Engineering' },
  HR: { name: 'Adrian Lim', employeeId: 'HR-DEMO-001', department: 'Human Resources' },
}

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
    type: 'Gate Pass (Returnable)',
    submitted: 'Nov 30, 2026',
    status: 'Pending Department Head',
    requester: sampleRequesterA,
    exitAt: '2026-12-04T08:30:00+08:00',
    returnAt: '2026-12-04T16:30:00+08:00',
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
        reviewer: demoReviewers['Department Head'],
        decidedAt: '2026-11-28T10:15:00+08:00',
      },
    },
    requester: sampleRequesterB,
    exitAt: '2026-12-05T09:00:00+08:00',
    destination: 'Main office',
    purpose: 'Scheduled work visit',
    items: [{ id: 'ITEM-DEMO-002', description: 'Diagnostic kit', quantity: 1 }],
    vehicle: { make: 'Demo', model: 'Fleet vehicle', plateNumber: 'DEMO-002' },
  },
  {
    id: 'GP-DEMO-0136',
    type: 'Gate Pass (Non-returnable)',
    submitted: 'Nov 26, 2026',
    status: 'Approved',
    approvalHistory: {
      'Department Head': {
        outcome: 'Approved',
        reviewer: demoReviewers['Department Head'],
        decidedAt: '2026-11-26T11:20:00+08:00',
      },
      HR: {
        outcome: 'Approved',
        reviewer: demoReviewers.HR,
        decidedAt: '2026-11-27T09:40:00+08:00',
      },
    },
    requester: sampleRequesterA,
    exitAt: '2026-12-06T08:00:00+08:00',
    destination: 'Main office',
    purpose: 'Scheduled work visit',
    items: [
      { id: 'ITEM-DEMO-003', description: 'Equipment case', quantity: 1 },
      { id: 'ITEM-DEMO-004', description: 'Tool set', quantity: 2 },
      { id: 'ITEM-DEMO-005', description: 'Safety harness', quantity: 1 },
    ],
  },
]
