export const eventFilters = [
  'All events',
  'Meetups',
  'Workshops',
  'Special events',
]

export const eventsPageContent = {
  eyebrow: 'nConnect · Community',
  title: 'Meetups, workshops & special events',
  description: 'Learn faster, connect deeper and stay current. Join hands-on workshops, community meetups and celebrations across our Bengaluru and Mysuru branches — online and offline.',
  filterLabel: 'Filter events',
  viewDetails: 'View details & register',
}

export const eventDetailsPageContent = {
  audienceTitle: 'Who should attend',
  hostTitle: 'Hosted by',
  reserveSpot: 'Reserve your spot',
  form: {
    name: 'Full name',
    email: 'Email',
    phone: 'Phone / WhatsApp',
    attendee: 'Attending as',
    attendeeOptions: ['Student', 'Working professional', 'Career switcher', 'Other'],
    submit: 'Confirm registration',
    note: 'Free · limited seats. We\'ll email your confirmation and joining details.',
  },
  moreEyebrow: 'Don’t miss out',
  moreTitle: 'More upcoming events',
  moreAction: 'Browse all events',
}

export const events = [
  {
    slug: 'event-nconnect',
    day: '18',
    month: 'Apr',
    status: 'Upcoming',
    category: 'Meetups',
    theme: 'meetup',
    accent: '#001848',
    format: 'Meetup · Hybrid',
    title: 'nConnect — NammaQA Community Meetup',
    location: 'Bengaluru + Online',
  },
  {
    slug: 'event-ai-workshop',
    day: '30',
    month: 'Aug',
    status: 'Upcoming',
    category: 'Workshops',
    theme: 'workshop',
    accent: '#c00000',
    format: 'Workshop · Hybrid',
    title: 'AI Engineering & AI Testing Workshop',
    location: 'Bengaluru + Online',
  },
  {
    slug: 'event-kannada-rajyotsva',
    day: '01',
    month: 'Nov',
    status: 'Upcoming',
    category: 'Special events',
    theme: 'special',
    accent: '#a9781a',
    format: 'Special Event · Hybrid',
    title: 'Celebrate Kannada Rajyotsava with NammaQA',
    location: 'Bengaluru & Mysuru',
  },
  {
    slug: 'testing-community-meet',
    day: '24',
    month: 'May',
    status: 'Upcoming',
    category: 'Meetups',
    theme: 'meetup',
    accent: '#001848',
    format: 'Meetup · Online',
    title: 'Testing Community Meet — Careers in QA',
    location: 'Google Meet',
  },
  {
    slug: 'automation-bootcamp',
    day: '12',
    month: 'Jul',
    status: 'Completed',
    category: 'Workshops',
    theme: 'workshop',
    accent: '#c00000',
    format: 'Workshop · Offline',
    title: 'Automation Bootcamp: Selenium in a Day',
    location: 'Naagarabhaavi, Bengaluru',
  },
  {
    slug: 'career-day-placement-drive',
    day: '15',
    month: 'Mar',
    status: 'Completed',
    category: 'Special events',
    theme: 'special',
    accent: '#a9781a',
    format: 'Special Event · Offline',
    title: 'Namma Career Day & Placement Drive',
    location: 'Bengaluru',
  },
]

export const eventDetails = {
  'event-nconnect': {
    eyebrow: 'Community Meetup',
    title: 'nConnect — NammaQA Community Meetup',
    lede:
      'Our flagship community meetup — network with testers, developers and hiring partners, learn from hands-on talks, and grow your career.',
    date: 'Sat, 18 April 2026',
    time: '10:00 AM – 1:00 PM',
    mode: 'Hybrid',
    entry: 'Free',
    aboutTitle: 'About this meetup',
    about: [
      'nConnect is NammaQA’s flagship community gathering, bringing together tech aspirants, testers, developers and mentors under one roof. Expect practical talks, live demos and plenty of open networking.',
      'Whether you’re just entering the tech space or leveling up, nConnect helps you learn faster, connect deeper and stay updated with real industry practices.',
    ],
    agendaTitle: 'What’s on the agenda',
    agendaIntro: 'A half-day of learning, building and connecting.',
    agenda: [
      {
        title: 'Registration & networking',
        description: 'Grab a badge, meet the community and settle in.',
      },
      {
        title: 'Keynote: Careers in QA & the AI shift',
        description: 'Where the industry is heading and how to position yourself.',
      },
      {
        title: 'Hands-on: build a mini test framework',
        description: 'A guided, laptop-open session you can follow along with.',
      },
      {
        title: 'Panel: hiring managers Q&A',
        description: 'Ask real hiring partners what they look for.',
      },
      {
        title: 'Open networking & closing',
        description: 'Connect with peers, mentors and recruiters.',
      },
    ],
    audience: [
      {
        title: 'Students & recent graduates',
        description: 'Meet mentors and understand what the industry expects.',
      },
      {
        title: 'Working professionals',
        description: 'Network with peers and hiring partners.',
      },
    ],
    host: 'NammaQA Community',
    hostDescription: 'NadeMundhe · learner and mentor network',
    registrationLabel: 'Community meetup',
    venue: 'NammaQA, Naagarabhaavi, Bengaluru + Online',
  },
  'event-ai-workshop': {
    eyebrow: 'Hands-on Workshop',
    title: 'AI Engineering & AI Testing Workshop',
    lede:
      'A hands-on day on validating intelligent systems and using AI to accelerate automation — from model behaviour to AI-assisted testing.',
    date: 'Sat, 30 August 2026',
    time: '10:00 AM – 4:00 PM',
    mode: 'Hybrid',
    entry: 'Free',
    aboutTitle: 'About this workshop',
    about: [
      'This workshop bridges AI engineering and AI testing. You’ll learn how to validate machine-learning models, chatbots and recommendation engines for accuracy, reliability and fairness — and how AI can speed up your automation.',
      'It’s practical and laptop-open: you’ll test an AI-powered feature end to end and see AI-assisted automation in action.',
    ],
    agendaTitle: 'Workshop agenda',
    agendaIntro: 'Practical modules with a build-along project.',
    agenda: [
      {
        title: 'Foundations of AI testing',
        description: 'How testing intelligent systems differs from traditional QA.',
      },
      {
        title: 'Validating models, data quality & bias',
        description: 'Evaluate predictions, edge cases and fairness.',
      },
      {
        title: 'Hands-on: test an LLM-powered feature',
        description: 'Write checks for an AI feature from scratch.',
      },
      {
        title: 'AI-assisted automation',
        description: 'Use AI-driven insights to accelerate test creation.',
      },
      {
        title: 'Q&A and next steps',
        description: 'Resources and a path to go deeper.',
      },
    ],
    audience: [
      {
        title: 'Testers & developers',
        description: 'Add AI testing skills to your toolkit.',
      },
      {
        title: 'Anyone curious about AI',
        description: 'Basic programming is enough to follow along.',
      },
    ],
    host: 'NammaQA Faculty',
    hostDescription: 'AI & automation mentors',
    registrationLabel: 'Hands-on workshop',
    venue: 'NammaQA, Naagarabhaavi, Bengaluru + Online',
  },
  'event-kannada-rajyotsva': {
    eyebrow: 'Special Event',
    title: 'Celebrate Kannada Rajyotsava with NammaQA',
    lede:
      'Namma Karnataka, namma habba! Join the NammaQA community to celebrate Karnataka Rajyotsava with culture, food, games and togetherness.',
    date: 'Sat, 1 November 2026',
    time: '11:00 AM – 4:00 PM',
    mode: 'Hybrid',
    entry: 'Free',
    aboutTitle: 'About this celebration',
    about: [
      'Every November, the NammaQA community comes together to celebrate Karnataka Rajyotsava — a joyful day of culture, connection and pride in Namma Karnataka.',
      'Expect cultural performances, community lunch, fun games and a warm space to meet fellow learners, mentors and alumni.',
    ],
    agendaTitle: 'What to expect',
    agendaIntro: 'A relaxed, festive day for the whole community.',
    agenda: [
      {
        title: 'Welcome & felicitation',
        description: 'Kick off the celebration together.',
      },
      {
        title: 'Cultural performances',
        description: 'Music, dance and community talent.',
      },
      {
        title: 'Community lunch',
        description: 'Share a meal, Namma style.',
      },
      {
        title: 'Games & activities',
        description: 'Fun for learners, mentors and families.',
      },
      {
        title: 'Closing & group photo',
        description: 'Wrap up with the whole community.',
      },
    ],
    audience: [
      {
        title: 'The whole community',
        description: 'Learners, alumni, mentors and their families.',
      },
      {
        title: 'Anyone curious about NammaQA',
        description: 'Come meet the team and the community.',
      },
    ],
    host: 'NammaQA Community',
    hostDescription: 'Bengaluru & Mysuru branches',
    registrationLabel: 'Special celebration',
    venue: 'NammaQA branches — Bengaluru & Mysuru',
  },
}
