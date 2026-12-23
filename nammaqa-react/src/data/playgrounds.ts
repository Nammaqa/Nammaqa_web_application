export const playgroundPageContent = {
  eyebrow: 'Abyasa Playgrounds',
  title: 'Playgrounds',
  description: 'Hands-on sandboxes to practice — no setup, just code and learn.',
}

export const playgrounds = [
  { title: 'HTML Playground', detail: 'Build and preview HTML live', format: 'HTML', sample: '<main>\n  <h1>Hello, NammaQA!</h1>\n  <p>Start building your page here.</p>\n</main>' },
  { title: 'CSS Playground', detail: 'Experiment with styles instantly', format: 'CSS', sample: '/* Try a new style */\n.card {\n  border-radius: 16px;\n  padding: 24px;\n  color: #001848;\n}' },
  { title: 'JavaScript Playground', detail: 'Run JS in the browser', format: 'JS', sample: 'const greeting = "Hello, NammaQA!";\nconsole.log(greeting);' },
  { title: 'SQL Playground', detail: 'Practice queries on sample data', format: 'SQL', sample: 'SELECT learner_name, course\nFROM learners\nWHERE status = \'active\';' },
  { title: 'API Playground', detail: 'Test endpoints and responses', format: 'API', sample: 'GET /api/courses\nAccept: application/json' },
  { title: 'QA Test Case Lab', detail: 'Write and manage test cases', format: 'QA', sample: 'ID: TC-001\nTitle: Verify sign-in\nPrecondition: Account exists\nSteps: Enter mobile number, verify OTP\nExpected: Dashboard opens' },
]
