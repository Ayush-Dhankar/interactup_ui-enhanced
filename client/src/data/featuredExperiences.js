import thumbnails from '@/data/galleryThumbnails.json'

/**
 * Curated real InteractUp highlights for the Home Lounge SwipeDeck.
 * All titles, copy, and local photographs come directly from the official
 * InteractUp event archive (public/assets/gallery/).
 */
export const FEATURED_EXPERIENCES = [
  {
    id: 'bain_talk',
    name: 'Leader Talk: VP, Bain & Company',
    badge: 'Leader Talk',
    meta: 'Case interview frameworks, casing essentials, and operations mastery from a top-tier consulting leader.',
    tags: ['Consulting', 'Strategy', 'Archive'],
    coverUrl: '/assets/gallery/bain_talk.png',
    srcSet: thumbnails['/assets/gallery/bain_talk.png'],
    fallbackGradient:
      'radial-gradient(120% 90% at 22% 14%, rgba(34, 211, 238, 0.35) 0%, rgba(29, 78, 216, 0.65) 55%, rgba(8, 14, 33, 0.96) 100%)',
    targetView: 'gallery',
  },
  {
    id: 'speaking_battle_intense',
    name: 'Intense Speaking Battle',
    badge: 'Debate',
    meta: 'High-energy impromptu debating tournament designed to help students eliminate speaking anxiety.',
    tags: ['Impromptu', 'Stage Fear'],
    coverUrl: '/assets/gallery/speaking_battle_intense.png',
    srcSet: thumbnails['/assets/gallery/speaking_battle_intense.png'],
    fallbackGradient:
      'radial-gradient(120% 90% at 78% 18%, rgba(167, 139, 250, 0.4) 0%, rgba(109, 40, 217, 0.68) 55%, rgba(8, 14, 33, 0.96) 100%)',
    targetView: 'booth',
  },
  {
    id: 'meetup_bangalore',
    name: 'Professional Meetup Bangalore',
    badge: 'City Hub',
    meta: 'Offline city networking mixer bringing students and professionals from every stream together in Bangalore.',
    tags: ['Bengaluru', 'Networking'],
    coverUrl: '/assets/gallery/meetup_bangalore.png',
    srcSet: thumbnails['/assets/gallery/meetup_bangalore.png'],
    fallbackGradient:
      'radial-gradient(120% 90% at 25% 18%, rgba(96, 165, 250, 0.38) 0%, rgba(8, 145, 178, 0.62) 56%, rgba(8, 14, 33, 0.96) 100%)',
    targetView: 'gallery',
  },
  {
    id: 'startup_scaleup',
    name: 'StartUp to ScaleUp: Satya Mehta',
    badge: 'Builders',
    meta: 'Founding operations checklists, minimum viable products, and pitch frameworks for early-stage builders.',
    tags: ['Startups', 'Pitching'],
    coverUrl: '/assets/gallery/startup_scaleup.png',
    srcSet: thumbnails['/assets/gallery/startup_scaleup.png'],
    fallbackGradient:
      'radial-gradient(120% 90% at 72% 16%, rgba(34, 211, 238, 0.34) 0%, rgba(29, 78, 216, 0.6) 54%, rgba(8, 14, 33, 0.96) 100%)',
    targetView: 'startup',
  },
  {
    id: 'volvo_talk',
    name: 'Leader Talk: HR Lead, Volvo India',
    badge: 'Career',
    meta: 'Deep dive into recruitment psychology, resume casing reviews, and corporate communication value.',
    tags: ['Careers', 'HR Insights'],
    coverUrl: '/assets/gallery/volvo_talk.png',
    srcSet: thumbnails['/assets/gallery/volvo_talk.png'],
    fallbackGradient:
      'radial-gradient(120% 90% at 30% 18%, rgba(167, 139, 250, 0.36) 0%, rgba(29, 78, 216, 0.62) 55%, rgba(8, 14, 33, 0.96) 100%)',
    targetView: 'gallery',
  },
  {
    id: 'orators_arena',
    name: "The Orator's Arena Tournament",
    badge: 'Flagship',
    meta: 'Public speaking battles structured with dynamic topics and peer-evaluated scoring feedback.',
    tags: ['Debates', 'Peer Feedback'],
    coverUrl: '/assets/gallery/orators_arena.png',
    srcSet: thumbnails['/assets/gallery/orators_arena.png'],
    fallbackGradient:
      'radial-gradient(120% 90% at 76% 14%, rgba(96, 165, 250, 0.42) 0%, rgba(109, 40, 217, 0.62) 52%, rgba(8, 14, 33, 0.96) 100%)',
    targetView: 'matchmaker',
  },
]

export default FEATURED_EXPERIENCES
