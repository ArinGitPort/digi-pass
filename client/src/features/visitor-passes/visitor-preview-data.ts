export type VisitStatus = 'Scheduled' | 'Checked in' | 'Checked out'

export type VisitorPass = {
  passId: string
  visitorId: string
  idImageUrl?: string
  name: string
  organization: string
  purpose: string
  host: string
  visitDate: string
  checkIn?: string
  checkOut?: string
  status: VisitStatus
}

export const sampleVisitorPasses: VisitorPass[] = [
  {
    passId: 'VP-DEMO-106',
    visitorId: 'VIS-DEMO-024',
    name: 'Maya Tan',
    organization: 'Alder Equipment',
    purpose: 'Equipment inspection',
    host: 'Engineering',
    visitDate: '2026-12-01',
    status: 'Scheduled',
  },
  {
    passId: 'VP-DEMO-105',
    visitorId: 'VIS-DEMO-023',
    name: 'Daniel Reyes',
    organization: 'Harborline Services',
    purpose: 'Network maintenance',
    host: 'IT',
    visitDate: '2026-12-01',
    checkIn: '2026-12-01T10:15:00+08:00',
    status: 'Checked in',
  },
  {
    passId: 'VP-DEMO-104',
    visitorId: 'VIS-DEMO-022',
    name: 'Nina Lim',
    organization: 'Juniper Supply',
    purpose: 'Deliver safety supplies',
    host: 'Facilities',
    visitDate: '2026-12-01',
    checkIn: '2026-12-01T09:20:00+08:00',
    checkOut: '2026-12-01T09:55:00+08:00',
    status: 'Checked out',
  },
  {
    passId: 'VP-DEMO-103',
    visitorId: 'VIS-DEMO-021',
    name: 'Amir Hassan',
    organization: 'Meridian Calibration',
    purpose: 'Calibrate lab instruments',
    host: 'Quality Assurance',
    visitDate: '2026-11-30',
    checkIn: '2026-11-30T13:30:00+08:00',
    checkOut: '2026-11-30T15:05:00+08:00',
    status: 'Checked out',
  },
  {
    passId: 'VP-DEMO-102',
    visitorId: 'VIS-DEMO-020',
    name: 'Sofia Cruz',
    organization: 'Birchfield Design',
    purpose: 'Project coordination meeting',
    host: 'Engineering',
    visitDate: '2026-11-30',
    checkIn: '2026-11-30T10:00:00+08:00',
    checkOut: '2026-11-30T11:15:00+08:00',
    status: 'Checked out',
  },
]
