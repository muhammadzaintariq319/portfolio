export const cultivest = {
  slug: 'cultivest',
  liveUrl: 'https://github.com/muhammadzaintariq319/Cultivest.git',
  figmaUrl: 'https://www.figma.com/design/XZIe3PZaAKnuHuWrODF9W0/Untitled?node-id=0-1&t=5pFrKd3p0CdR9SIO-1',
  title: 'Cultivest',
  image: '/images/cultivest.png',
  subtitle: 'Smart Farming Marketplace',
  problemStatement: 'Farmers and buyers needed a mobile marketplace that worked offline in areas with unreliable connectivity, with role-based access for different user types and location-aware features.',
  outcome: 'Built a full Flutter/Dart mobile application with role-based authentication, offline-first SQLite storage, GPS services, and Provider state management — applying HCI principles throughout the design process.',
  outcomeMetric: 'Full-stack Flutter app, offline-first',
  role: 'Flutter Developer & UI Designer',
  date: 'May – Jun 2025',
  categories: ['Dev', 'UI/UX'],
  process: [
    'Designed the information architecture and user flows for a multi-role marketplace (farmers, buyers, admins)',
    'Built the application in Flutter/Dart with SQLite for offline-first data persistence',
    'Implemented role-based authentication and GPS services for location-aware features',
    'Applied HCI (Human-Computer Interaction) principles to ensure usability across different literacy levels'
  ],
  keyDecisions: [
    'Chose Flutter for cross-platform reach with a single codebase — essential for a farming audience split across Android devices',
    'Used SQLite for offline storage because connectivity is unreliable in rural farming areas',
    'Provider for state management — lightweight, sufficient for the app\'s complexity, and easier for team handoff'
  ],
  learnings: [
    'Designing for offline-first changes every architectural decision — from data sync to error handling to UI feedback',
    'HCI principles are not academic — applying them directly improved usability for users with varying technical literacy',
    'Role-based auth adds significant complexity; planning the permission matrix early prevents scope creep later'
  ],
  tools: ['Flutter', 'Dart', 'SQLite', 'Provider', 'GPS Services', 'Figma'],
  heroColor: '#F59E0B'
};
