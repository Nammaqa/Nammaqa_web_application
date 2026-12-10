import { brandMetrics } from './contentPages.js'
import { homeContent } from './home.js'

export const aboutContent = {
  hero: {
    current: 'About',
    eyebrow: 'About us',
    lede: 'From aspiration to expertise — hands-on training, mentorship and placements since day one.',
    title: 'Building the next generation of quality leaders',
  },
  sections: {
    whoTitle: 'Who we are',
    whoDescription: [
      { text: 'NammaQA — ' },
      { text: 'Namma Quality Assistance', strong: true },
      { text: ' — is a Bengaluru & Mysuru based training academy that bridges the gap between academic learning and what the industry actually expects. We train learners in testing, development, AI/ML, DevOps, data and design through live, mentor-led batches with real projects and end-to-end placement assistance.' },
    ],
    valuesTitle: 'Why NammaQA',
    values: homeContent.why.cards.slice(0, 3),
    metricsTitle: 'By the numbers',
    metrics: [
      brandMetrics.hiringPartners,
      brandMetrics.learnersTrained,
      brandMetrics.placementAssistance,
    ],
    groupTitle: 'Our group companies',
    groupDescription: 'NammaQA is proudly part of the Wizzybox group, alongside Diginudi. Together we build products, train talent and connect learners with careers.',
    action: 'Talk to our team',
  },
}
