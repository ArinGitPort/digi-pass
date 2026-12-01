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
    visitDate: 'Dec 1, 2026',
    status: 'Scheduled',
  },
  {
    passId: 'VP-DEMO-105',
    visitorId: 'VIS-DEMO-023',
    name: 'Daniel Reyes',
    organization: 'Harborline Services',
    purpose: 'Network maintenance',
    host: 'IT',
    visitDate: 'Dec 1, 2026',
    checkIn: '10:15 AM',
    status: 'Checked in',
  },
  {
    passId: 'VP-DEMO-104',
    visitorId: 'VIS-DEMO-022',
    name: 'Nina Lim',
    organization: 'Juniper Supply',
    purpose: 'Deliver safety supplies',
    host: 'Facilities',
    visitDate: 'Dec 1, 2026',
    checkIn: '9:20 AM',
    checkOut: '9:55 AM',
    status: 'Checked out',
  },
  {
    passId: 'VP-DEMO-103',
    visitorId: 'VIS-DEMO-021',
    name: 'Amir Hassan',
    organization: 'Meridian Calibration',
    purpose: 'Calibrate lab instruments',
    host: 'Quality Assurance',
    visitDate: 'Nov 30, 2026',
    checkIn: '1:30 PM',
    checkOut: '3:05 PM',
    status: 'Checked out',
  },
  {
    passId: 'VP-DEMO-102',
    visitorId: 'VIS-DEMO-020',
    name: 'Sofia Cruz',
    organization: 'Birchfield Design',
    purpose: 'Project coordination meeting',
    host: 'Engineering',
    visitDate: 'Nov 30, 2026',
    checkIn: '10:00 AM',
    checkOut: '11:15 AM',
    status: 'Checked out',
  },
]
