export const pageGroups = [
  {
    title: 'Main pages',
    pages: [
      { label: 'Home', to: '/' },
      { label: 'nAcademy Courses', to: '/courses' },
      { label: 'Course detail', to: '/courses/software-testing', sub: true },
      { label: 'Upcoming Batches', to: '/batches' },
      { label: 'Events', to: '/events' },
      { label: 'Meetup detail', to: '/event-nconnect', sub: true },
      { label: 'Workshop detail', to: '/event-ai-workshop', sub: true },
      { label: 'Special event', to: '/event-kannada-rajyotsva', sub: true },
      { label: 'Blog', to: '/blog' },
      { label: 'Article', to: '/blog-post', sub: true },
      { label: 'nStore', to: '/store' },
      { label: 'Resource detail', to: '/nstore-resource', sub: true },
      { label: 'nJobs', to: '/jobs' },
      { label: 'Job detail', to: '/njob-detail', sub: true },
      { label: 'Interview Insights', to: '/interview-insights' },
      { label: 'Question detail', to: '/interview-question', sub: true },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Company & info',
    pages: [
      { label: 'About / Why NammaQA', to: '/about' },
      { label: 'Trainers & Team', to: '/trainers' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Fees & refunds', to: '/fees' },
      { label: 'Testimonials', to: '/testimonials' },
      { label: 'Success Stories', to: '/success-stories' },
      { label: 'Gallery', to: '/gallery' },
      { label: 'NadeMundhe (community)', to: '/nademundhe' },
      { label: 'Bowizzy', to: '/bowizzy' },
      { label: 'Playgrounds', to: '/playgrounds' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms & Conditions', to: '/terms' },
    ],
  },
  {
    title: 'Account & auth',
    pages: [
      { label: 'Sign up', to: '/signup' },
      { label: 'Login', to: '/login' },
      { label: 'Forgot / reset password', to: '/forgot-password' },
      { label: 'Full auth journey', to: '/nammaqa-auth-journey' },
    ],
  },
]

export const notFoundContent = {
  eyebrow: '404 · Page not found',
  title: 'We can’t find that page.',
  action: 'Return home',
}
