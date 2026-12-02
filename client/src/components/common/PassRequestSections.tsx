import { AuditOutlined, CarOutlined, FileTextOutlined } from '@ant-design/icons'
import { Descriptions, Tag } from 'antd'
import { returnableGatePass, vehicleRoutingSlip } from '../../types/pass'
import type { PassRequest } from '../../types/pass'
import {
  getActualFinalReturn,
  getVerificationProgress,
  isLateReturn,
  verificationColors,
} from '../../utils/pass-display'
import { formatRecordDateTime } from '../../utils/record-dates'
import { RequestItemList } from './RequestItemList'

const odometerFormatter = new Intl.NumberFormat('en-SG')

function OdometerReading({ km }: { km: number | undefined }) {
  if (km === undefined) return <span className="text-slate-600">Not recorded</span>

  return (
    <span className="font-semibold tabular-nums text-teal-950">
      {odometerFormatter.format(km)} km
    </span>
  )
}

function VehicleTripDetails({ request }: { request: PassRequest }) {
  const trip = request.vehicleTrip
  const clearance = trip?.clearance
  const awaitingApproval =
    request.status === 'Pending Department Head' || request.status === 'Pending HR'

  return (
    <section className="space-y-3 rounded-lg border border-slate-200 p-3">
      <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-teal-800 uppercase">
        <CarOutlined aria-hidden /> Vehicle trip record
      </h3>
      <Descriptions
        size="small"
        layout="vertical"
        column={{ xs: 1, sm: 2 }}
        items={[
          {
            key: 'clearance',
            label: 'Security clearance',
            span: 'filled',
            children: clearance ? (
              <div className="space-y-1">
                <Tag color={verificationColors.confirmed} className="m-0">
                  Cleared for departure
                </Tag>
                <p className="font-medium">
                  {clearance.reviewer.name} · {clearance.reviewer.employeeId} ·{' '}
                  {clearance.reviewer.department}
                </p>
                <p className="text-record-meta text-slate-600">
                  {formatRecordDateTime(clearance.decidedAt)}
                </p>
                {clearance.remarks && <p className="wrap-anywhere">{clearance.remarks}</p>}
              </div>
            ) : (
              <span className="text-slate-600">
                {awaitingApproval ? 'Waiting for approval' : 'Not recorded'}
              </span>
            ),
          },
          {
            key: 'departure',
            label: 'Actual departure time',
            children: trip?.departure ? formatRecordDateTime(trip.departure.at) : 'Not recorded',
          },
          {
            key: 'arrival',
            label: 'Actual arrival time',
            children: trip?.arrival ? formatRecordDateTime(trip.arrival.at) : 'Not recorded',
          },
          {
            key: 'departure-odometer',
            label: 'Departure odometer',
            children: <OdometerReading km={trip?.departure?.odometerKm} />,
          },
          {
            key: 'arrival-odometer',
            label: 'Arrival odometer',
            children: <OdometerReading km={trip?.arrival?.odometerKm} />,
          },
        ]}
      />
    </section>
  )
}

export function PassRequestSections({ request }: { request: PassRequest }) {
  const isVehicle = request.type === vehicleRoutingSlip
  const vehicle = request.vehicle
  const actualFinalReturn = getActualFinalReturn(request)
  const verification = request.status === 'Approved' ? getVerificationProgress(request) : null
  const signOff = request.securitySignOff
  return (
    <>
      <section className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
        <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-teal-800 uppercase">
          <FileTextOutlined aria-hidden />{' '}
          {isVehicle ? 'Routing slip details' : 'Gate pass details'}
        </h3>
        <Descriptions
          size="small"
          column={{ xs: 1, sm: 2 }}
          layout="vertical"
          items={[
            ...(isVehicle
              ? [
                  {
                    key: 'driver',
                    label: 'Driver',
                    children: vehicle?.driverName || 'Not recorded',
                  },
                  {
                    key: 'vehicle',
                    label: 'Vehicle',
                    children: vehicle ? `${vehicle.make} ${vehicle.model}` : 'Not recorded',
                  },
                  {
                    key: 'plate',
                    label: 'Plate number',
                    children: vehicle?.plateNumber || 'Not recorded',
                  },
                ]
              : [
                  {
                    key: 'responsible',
                    label: 'Person responsible for the items',
                    children: request.responsiblePerson || 'Not recorded',
                  },
                ]),
            { key: 'destination', label: 'Destination', children: request.destination },
            {
              key: 'exit',
              label: isVehicle ? 'Planned departure' : 'Planned exit',
              children: formatRecordDateTime(request.exitAt),
            },
            ...(request.returnAt && request.type === returnableGatePass
              ? [
                  {
                    key: 'return',
                    label: 'Expected return',
                    children: formatRecordDateTime(request.returnAt),
                  },
                ]
              : []),
            ...(actualFinalReturn
              ? [
                  {
                    key: 'actual-final-return',
                    label: 'Actual final return',
                    children: (
                      <div className="flex flex-wrap items-center gap-2">
                        {formatRecordDateTime(actualFinalReturn)}
                        {isLateReturn(actualFinalReturn, request.returnAt) && (
                          <Tag color={verificationColors.exception} className="m-0">
                            Returned late
                          </Tag>
                        )}
                      </div>
                    ),
                  },
                ]
              : []),
            {
              key: 'submitted',
              label: 'Submitted',
              children: formatRecordDateTime(request.submitted),
            },
            { key: 'purpose', label: 'Purpose', children: request.purpose, span: 'filled' },
          ]}
        />
      </section>
      {isVehicle ? (
        <VehicleTripDetails request={request} />
      ) : (
        <RequestItemList
          items={request.items}
          checks={request.itemChecks}
          expectedReturnAt={request.returnAt}
          returnTracking={
            request.type === returnableGatePass && request.status === 'Approved'
              ? (request.itemReturns ?? {})
              : undefined
          }
        />
      )}
      {verification && (
        <section className="space-y-2 rounded-lg border border-slate-200 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-teal-800 uppercase">
              <AuditOutlined aria-hidden /> Security review
            </h3>
            <Tag color={verification.color} className="m-0">
              {verification.text}
            </Tag>
          </div>
          {signOff && (
            <>
              <p className="text-record font-semibold text-slate-900">
                Completed by {signOff.reviewer.name} · {signOff.reviewer.employeeId} ·{' '}
                {signOff.reviewer.department}
              </p>
              <p className="text-record-meta text-slate-600">
                {formatRecordDateTime(signOff.decidedAt)}
              </p>
            </>
          )}
        </section>
      )}
    </>
  )
}
