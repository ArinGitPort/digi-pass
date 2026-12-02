import type { ApprovalStage, DemoIdentity, PassRequest } from '../types/pass'
import { nonReturnableGatePass, returnableGatePass, vehicleRoutingSlip } from '../types/pass'

export const demoReviewers: Record<ApprovalStage, DemoIdentity> = {
  'Department Head': { name: 'Lena Santos', employeeId: 'ENG-DEMO-010', department: 'Engineering' },
  HR: { name: 'Adrian Lim', employeeId: 'HR-DEMO-001', department: 'Human Resources' },
}

export const engineeringDemoIdentity: DemoIdentity = {
  name: 'Engineering Demo Account',
  employeeId: 'ENG-DEMO-001',
  department: 'Engineering',
}

export const demoSecurityReviewer: DemoIdentity = {
  name: 'Ramon Cruz',
  employeeId: 'SEC-DEMO-001',
  department: 'Security',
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
    type: returnableGatePass,
    submitted: '2026-11-30',
    status: 'Pending Department Head',
    requester: sampleRequesterA,
    responsiblePerson: sampleRequesterA.name,
    exitAt: '2026-12-04T08:30:00+08:00',
    returnAt: '2026-12-04T16:30:00+08:00',
    destination: 'Engineering stores',
    purpose: 'Collect approved equipment',
    items: [
      {
        id: 'ITEM-DEMO-001',
        description: 'Equipment sample',
        quantity: 1,
        serialNumber: 'SN-DEMO-010',
      },
    ],
  },
  {
    id: 'GP-DEMO-0137',
    type: vehicleRoutingSlip,
    submitted: '2026-11-28',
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
    items: [],
    vehicle: {
      driverName: 'Marco Tan',
      make: 'Demo',
      model: 'Fleet vehicle',
      plateNumber: 'DEMO-002',
    },
  },
  {
    id: 'GP-DEMO-0136',
    type: nonReturnableGatePass,
    submitted: '2026-11-26',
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
    responsiblePerson: sampleRequesterA.name,
    destination: 'Main office',
    purpose: 'Scheduled work visit',
    items: [
      { id: 'ITEM-DEMO-003', description: 'Equipment case', quantity: 1 },
      { id: 'ITEM-DEMO-004', description: 'Tool set', quantity: 2 },
      { id: 'ITEM-DEMO-005', description: 'Safety harness', quantity: 1 },
    ],
  },
  {
    id: 'GP-DEMO-0135',
    type: returnableGatePass,
    submitted: '2026-11-25',
    status: 'Approved',
    approvalHistory: {
      'Department Head': {
        outcome: 'Approved',
        reviewer: demoReviewers['Department Head'],
        decidedAt: '2026-11-25T10:30:00+08:00',
      },
      HR: {
        outcome: 'Approved',
        reviewer: demoReviewers.HR,
        decidedAt: '2026-11-26T09:15:00+08:00',
      },
    },
    requester: sampleRequesterA,
    responsiblePerson: sampleRequesterA.name,
    exitAt: '2026-12-01T08:00:00+08:00',
    returnAt: '2026-12-01T14:00:00+08:00',
    destination: 'Calibration facility',
    purpose: 'External equipment calibration',
    items: [
      {
        id: 'ITEM-DEMO-006',
        description: 'Digital multimeter',
        quantity: 1,
        serialNumber: 'SN-DEMO-020',
      },
      {
        id: 'ITEM-DEMO-007',
        description: 'Pressure gauge',
        quantity: 1,
        serialNumber: 'SN-DEMO-021',
      },
      { id: 'ITEM-DEMO-008', description: 'Spare adapter', quantity: 1 },
    ],
    itemChecks: {
      'ITEM-DEMO-006': { status: 'Found' },
      'ITEM-DEMO-007': { status: 'Found' },
      'ITEM-DEMO-008': { status: 'Not found', remarks: 'Spare adapter remained in Engineering.' },
    },
    itemReturns: {
      'ITEM-DEMO-006': {
        returnedAt: '2026-12-01T15:15:00+08:00',
        recordedBy: demoSecurityReviewer,
      },
    },
  },
  {
    id: 'GP-DEMO-0134',
    type: vehicleRoutingSlip,
    submitted: '2026-11-24',
    status: 'Approved',
    approvalHistory: {
      'Department Head': {
        outcome: 'Approved',
        reviewer: demoReviewers['Department Head'],
        decidedAt: '2026-11-24T11:30:00+08:00',
      },
      HR: {
        outcome: 'Approved',
        reviewer: demoReviewers.HR,
        decidedAt: '2026-11-25T09:15:00+08:00',
      },
    },
    requester: sampleRequesterB,
    exitAt: '2026-12-01T08:30:00+08:00',
    destination: 'Main office',
    purpose: 'Interoffice delivery',
    items: [],
    vehicle: {
      driverName: 'Marco Tan',
      make: 'Demo',
      model: 'Fleet vehicle',
      plateNumber: 'DEMO-002',
    },
    vehicleTrip: {
      clearance: {
        reviewer: demoSecurityReviewer,
        decidedAt: '2026-12-01T08:25:00+08:00',
        remarks: 'Vehicle and routing slip verified.',
      },
      departure: { at: '2026-12-01T08:35:00+08:00', odometerKm: 24310 },
      arrival: { at: '2026-12-01T11:20:00+08:00', odometerKm: 24348 },
    },
  },
]
