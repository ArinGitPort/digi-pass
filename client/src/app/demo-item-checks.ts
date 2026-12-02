import { returnableGatePass } from '../types/pass'
import type { PassRequest } from '../types/pass'
import {
  getOutgoingItems,
  getVerificationProgress,
  requiresSecurityReview,
} from '../utils/pass-display'

export function isInPreviewSecurityQueue(request: PassRequest) {
  return request.status === 'Approved' && requiresSecurityReview(request.type)
}

export function canEditPreviewItemChecks(request: PassRequest) {
  return (
    request.status === 'Approved' &&
    !request.securitySignOff &&
    request.type === returnableGatePass &&
    !Object.values(request.itemReturns ?? {}).some(Boolean)
  )
}

export function getUnreturnedPreviewItems(request: PassRequest) {
  if (
    request.status !== 'Approved' ||
    request.type !== returnableGatePass ||
    request.securitySignOff ||
    request.items.some(({ id }) => !request.itemChecks?.[id])
  )
    return []

  return getOutgoingItems(request).filter(({ id }) => !request.itemReturns?.[id])
}

export function canSignOffPreviewPass(request: PassRequest) {
  return (
    isInPreviewSecurityQueue(request) && getVerificationProgress(request)?.readyForSignOff === true
  )
}
