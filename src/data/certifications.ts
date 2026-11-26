export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  description: string;
  focusAreas: string[];
  /**
   * Optional link to your public badge or credential page.
   * When provided, a "View Credential" link renders on the card.
   */
  credentialUrl?: string;
}

/**
 * ADDING FUTURE CERTIFICATIONS:
 * Append a new object to the `certifications` array below.
 * Keep details strictly factual and verified.
 */
export const certifications: CertificationItem[] = [
  {
    id: 'google-ai-agents',
    title: 'Google AI Agents Course',
    issuer: 'Google',
    category: 'AI & Automation',
    description:
      'Completed coursework exploring the foundations of AI agents, structured reasoning workflows, tool use, and practical approaches to intelligent automation.',
    focusAreas: ['AI Agents', 'Tool Orchestration', 'Intelligent Automation'],
  },
  {
    id: 'google-developer-badges',
    title: 'Google Developer Badges',
    issuer: 'Google Developer Program',
    category: 'Developer Milestones',
    description:
      'Earned verified Google Developer badges reflecting hands-on learning across core software development concepts, modern tooling, and continuous technical exploration.',
    focusAreas: ['Developer Foundations', 'Hands-on Labs', 'Continuous Growth'],
  },
  {
    id: 'technical-coursework',
    title: 'Technical Courses & Engineering Foundations',
    issuer: 'B.Tech CSE & Self-Directed Study',
    category: 'Core Computer Science',
    description:
      'Ongoing technical coursework and structured practice spanning Python programming, C fundamentals, relational databases with MySQL, and full-stack web development.',
    focusAreas: ['Python & C', 'Web Technologies', 'MySQL & Git'],
  },
];
