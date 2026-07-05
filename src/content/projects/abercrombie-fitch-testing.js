export const abercrombieFitchTesting = {
  slug: 'abercrombie-fitch-testing',
  liveUrl: 'https://github.com/muhammadzaintariq319/Manual-Testing-Projects/tree/main/login-signup-page-testing',
  title: 'Abercrombie & Fitch',
  image: '/images/abercrombie.png',
  subtitle: 'Authentication Module QA',
  problemStatement: 'A live e-commerce platform\'s authentication module had untested edge cases across signup, login, forgot password, and reset password flows that could compromise user security and experience.',
  outcome: 'Identified critical security and usability defects — including password visibility issues, missing length validation, weak phone validation, and reset-flow flaws — across 120+ comprehensive test cases with full severity classification and reproducible steps.',
  outcomeMetric: '120+ test cases, critical defects found',
  role: 'QA Engineer',
  date: 'Feb – Mar 2026',
  categories: ['QA'],
  process: [
    'Analyzed the authentication module across four core flows: Signup, Login, Forgot Password, and Reset Password',
    'Designed 120+ manual test cases covering functional, boundary, negative, and security scenarios',
    'Executed tests on the live Abercrombie & Fitch platform, documenting each defect with severity levels and detailed reproduction steps',
    'Created comprehensive QA documentation with traceability from requirements to test cases to defects'
  ],
  keyDecisions: [
    'Focused on authentication because it is the highest-risk module for user trust and security in e-commerce',
    'Used severity-based classification (Critical/Major/Minor) to help the team prioritize fixes',
    'Documented full reproduction steps for every defect to ensure developers could replicate issues without back-and-forth'
  ],
  learnings: [
    'Edge cases in password validation are frequently overlooked, even on enterprise-scale platforms',
    'Structured QA documentation with severity levels dramatically improves developer-QA communication',
    'Testing authentication flows end-to-end reveals integration issues that unit tests miss'
  ],
  tools: ['Manual Testing', 'Test Case Design', 'Bug Reporting', 'Functional Testing', 'Security Testing'],
  heroColor: '#06B6D4'
};
