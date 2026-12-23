import { brandMetrics, blogPosts } from './contentPages.ts'

const homeArticlePreviews = blogPosts
  .filter((post) => 'homePreview' in post && post.homePreview !== undefined)
  .map(({ homePreview, title }) => ({ ...homePreview, title }))
  .sort((first, second) => first.order - second.order)

export const homeContent = {
  hero: {
    eyebrow: 'Namma Quality Assistance',
    title: ['Transform your skills into a', 'career you love'],
    lede: 'Hands-on training, expert mentors and 100% placement assistance across testing, development, AI/ML, DevOps, design and more.',
    actions: [
      { label: 'Browse courses', to: '/courses', style: 'gold', arrow: true },
      { label: 'Enroll now', to: '/contact', style: 'line' },
    ],
    stats: [
      brandMetrics.hiringPartners,
      brandMetrics.placementAssistance,
      brandMetrics.branches,
    ],
    chips: [
      { title: 'Job-ready', detail: 'Practice-first learning', icon: 'check', color: 'gold' },
      { title: 'Mentor-led', detail: 'Real project support', icon: 'shield', color: 'red' },
    ],
  },
  partners: [
    'TestVagrant', 'BugRaptors', 'OneCard', 'Torry Harris', 'Kaleidofin',
    'Pristyn Care', 'SoluteLabs', 'Josh Software', 'Cashfree', 'Perfios',
    'Setu', 'Ailoitte', 'Zuci Systems', 'Thinksys', 'Signzy', 'DocsApp',
  ],
  partnersLabel: 'Our learners now build at',
  labels: {
    viewCourses: 'View courses',
    ongoingBatches: 'Ongoing batches',
    upcomingBatches: 'Upcoming batches',
    enrollNow: 'Enroll now',
    articlePublisher: 'NammaQA',
  },
  why: {
    eyebrow: 'Why NammaQA',
    title: 'Learn what matters. Build what counts.',
    description: 'Learning meets real-world practice — no fluff, just impact. Every path is backed by tools, mentors and a community that fuels your growth.',
    cards: [
      { icon: 'checkCircle', title: 'Practice-first learning', text: 'Dive into real tasks and tools, not just theory.', color: 'gold', accent: '#e0a828', checkColor: '#001848' },
      { icon: 'users', title: 'Guided projects & mentors', text: 'Learn actively with expert help at every step.', color: 'red', accent: '#c00000', checkColor: '#fff' },
      { icon: 'target', title: 'Job-focused skills', text: 'Every lesson brings you closer to your dream role.', color: 'navy', accent: '#001848', checkColor: '#fff' },
      { icon: 'fileText', title: 'Resume & interview support', text: 'Get career-ready and walk in confident.', color: 'gold', accent: '#e0a828', checkColor: '#001848' },
    ],
  },
  domains: {
    eyebrow: 'Our areas of expertise',
    title: 'Pick the path that fits your goal',
    description: 'Eight job-focused domains, each taught through live projects, real tools and expert mentorship.',
    items: [
      { icon: 'bug', title: 'Software Testing', text: 'Master manual, automation, API and mobile testing with industry-focused courses.', color: 'red' },
      { icon: 'code', title: 'Development', text: 'Python, JavaScript, Dart and their frameworks through live full-stack projects.', color: 'navy' },
      { icon: 'palette', title: 'UI / UX Design', text: 'User research, wireframing, Figma and prototyping for intuitive interfaces.', color: 'gold' },
      { icon: 'chart', title: 'Data Analytics', text: 'Excel, SQL, Python, Power BI and data storytelling on real business problems.', color: 'navy' },
      { icon: 'server', title: 'DevOps', text: 'Linux, Docker, Kubernetes, AWS, Jenkins and Terraform to deploy and scale.', color: 'red' },
      { icon: 'brain', title: 'AI / ML', text: 'Prompt engineering, ML, computer vision, NLP and deep learning with projects.', color: 'gold' },
      { icon: 'shield', title: 'Cybersecurity', text: 'Fundamentals, threat detection and hands-on Linux, SQL and Python.', color: 'navy' },
      { icon: 'megaphone', title: 'Digital Marketing', text: 'SEO, social media, Google Ads and analytics through live campaigns.', color: 'red' },
    ],
  },
  batches: {
    eyebrow: 'Enroll now',
    title: 'Ongoing & upcoming batches',
    description: 'Online and offline cohorts, kept small so every learner gets attention.',
    ongoing: [
      { title: 'Professional Advanced: Automation with Python', mode: 'offline', duration: '2.5 months', rating: '4.0' },
      { title: 'Professional Advanced: Mobile Automation (Java Selenium)', mode: 'online', duration: '3 months', rating: '4.0' },
      { title: 'Professional Starter: Software Testing (Java)', mode: 'offline', duration: '5 months', rating: '4.0' },
    ],
    upcoming: [
      { title: 'Professional Starter: Software Testing (Python)', mode: 'online', duration: '5 months', rating: '4.0' },
      { title: 'Professional Advanced: Automation with Java', mode: 'offline', duration: '2.5 months', rating: '4.0' },
      { title: 'Professional Advanced: Mobile Automation (No Java)', mode: 'offline', duration: '3 months', rating: '4.0' },
    ],
  },
  community: {
    eyebrow: 'NadeMundhe',
    title: 'Connect, learn, collaborate, grow',
    description: 'An interactive community for tech aspirants and professionals — meetups, mentorship and peer learning that help you learn faster, connect deeper and stay current with the industry.',
    action: 'Explore NadeMundhe',
  },
  stories: {
    eyebrow: 'Namma success stories',
    title: 'Mentorship that turns into offers',
    description: 'Real notes from learners who trained here and landed roles across the industry.',
    items: [
      { quote: 'Your notes, online classes and real-time projects helped me build strong skills and confidence. Because of your mentorship I cleared my interview. Truly grateful.', name: 'Triveni Babu', role: 'Trainee', color: 'gold' },
      { quote: 'Your teaching made complex topics easy and boosted my confidence. The practical sessions and project experience prepared me for real-world challenges.', name: 'Sri Priya', role: 'SDET, Slice', color: 'red' },
      { quote: 'The learning materials, live sessions and hands-on projects helped me grow technically and personally. Your encouragement gave me confidence in interviews.', name: 'Shareya', role: 'Software Engineer, RedBus', color: 'navy' },
    ],
  },
  articles: {
    eyebrow: 'Namma Article',
    title: 'Explore. Learn. Stay ahead.',
    description: 'Guides and insights from NammaQA across testing, development and emerging tech.',
    items: homeArticlePreviews,
  },
  newsletter: {
    title: 'Start your journey with NammaQA',
    description: 'Get batch dates, new courses and career tips in your inbox. Your details are never shared.',
    placeholder: 'Your email address',
    submit: 'Subscribe',
    success: 'Thanks for subscribing. This demo form is not connected to an email service.',
  },
}
