/**
 * REPLACEABLE DATA ADAPTER (UI Review Mode)
 * ---------------------------------------------------------------------------
 * Does NOT connect to Firebase or claim production /api/* endpoints are live.
 * When the original InteractUp backend schemas and Firebase config are
 * provided, replace only the implementations inside this module.
 *
 * Verified endpoint names observed in https://interactup.in/app.js:
 * - /api/public-data                  (schema UNVERIFIED)
 * - /api/portal-data                  (schema UNVERIFIED)
 * - /api/member-action                (schema UNVERIFIED)
 * - /api/admin-save                   (schema UNVERIFIED)
 * - /api/admin-set-member-password    (schema UNVERIFIED)
 * - Firestore collection: interactup_config (rules/shape UNVERIFIED)
 */

import {
  CAMPUS_BENEFITS,
  ECOSYSTEM_STATS,
  EXTERNAL_LINKS,
  HERO_CONTENT,
  HOME_FAQS,
  HOME_INITIATIVES,
  LIVE_PROJECT_TRACKS,
  MOCK_META,
  WORK_PROMISE_PATHWAYS,
} from '@/data/mockPublicData'

export async function loadPublicHomeData() {
  return {
    meta: MOCK_META,
    hero: HERO_CONTENT,
    stats: ECOSYSTEM_STATS,
    workPromise: WORK_PROMISE_PATHWAYS,
    liveProjects: LIVE_PROJECT_TRACKS,
    initiatives: HOME_INITIATIVES,
    campusBenefits: CAMPUS_BENEFITS,
    faqs: HOME_FAQS,
    links: EXTERNAL_LINKS,
  }
}

export function getBackendConnectionStatus() {
  return {
    connected: false,
    mode: 'mock-ui-review',
    firebaseConfigured: false,
    verifiedEndpointNames: [
      '/api/public-data',
      '/api/portal-data',
      '/api/member-action',
      '/api/admin-save',
      '/api/admin-set-member-password',
    ],
  }
}
