export type ProjectVisualVariant = 'sigma' | 'edumentor' | 'student' | 'entity' | 'custom';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  /**
   * Optional thumbnail image URL or path (e.g. "/images/my-project.png").
   * When omitted or empty, a bespoke architectural preview card is rendered automatically.
   */
  image?: string;
  visualVariant?: ProjectVisualVariant;
  /**
   * Link to the project's GitHub repository.
   * Leave undefined/empty until a dedicated repository URL is ready (the card will link to your GitHub profile).
   */
  githubUrl?: string;
  /**
   * Optional live demo URL. The Live Demo button appears automatically when provided.
   */
  liveDemoUrl?: string;
}

/**
 * ADDING FUTURE PROJECTS:
 * Simply append a new object to the `projects` array below with its title,
 * subtitle, description, technologies, optional image, githubUrl, and liveDemoUrl.
 * No layout or component changes are required.
 */
export const projects: ProjectItem[] = [
  {
    id: 'sigma',
    title: 'S.I.G.M.A.',
    subtitle: 'Smart Integrated Governance for Mining Assets',
    description:
      'A centralized software platform designed to bring structured governance, operational visibility, and streamlined asset tracking to mining operations—helping organize complex asset records into a unified, accountable workflow.',
    technologies: ['Python', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    visualVariant: 'sigma',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'edumentor-ai',
    title: 'EduMentor AI',
    subtitle: 'AI-Powered Student Mentoring Assistant',
    description:
      'An intelligent mentoring assistant created to support students through guided study assistance, clear concept breakdowns, and accessible academic guidance powered by modern AI tools.',
    technologies: ['Python', 'AI Tools', 'HTML', 'CSS', 'JavaScript'],
    visualVariant: 'edumentor',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    subtitle: 'Python-Based Student Management Application',
    description:
      'A structured Python application built to manage student information reliably—supporting organized record creation, updates, lookups, and clean data administration.',
    technologies: ['Python', 'MySQL'],
    visualVariant: 'student',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'amazon-business-entity-resolution',
    title: 'Amazon Business Entity Resolution',
    subtitle: 'Python-Based Business Matching Project',
    description:
      'A Python-based entity matching project focused on analyzing business attributes and identifying potentially equivalent business entities across datasets to improve record consistency.',
    technologies: ['Python', 'Data Matching', 'Automation'],
    visualVariant: 'entity',
    githubUrl: '',
    liveDemoUrl: '',
  },
];
