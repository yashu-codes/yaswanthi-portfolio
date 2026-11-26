export interface SkillItem {
  name: string;
  iconKey:
    | 'python'
    | 'c'
    | 'html'
    | 'css'
    | 'javascript'
    | 'mysql'
    | 'git'
    | 'github'
    | 'vscode'
    | 'n8n'
    | 'ai';
  note: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  summary: string;
  items: SkillItem[];
}

export const profile = {
  name: 'Yaswanthi G.',
  shortName: 'Yaswanthi',
  initials: 'YG',
  education: 'B.Tech Computer Science and Engineering student',
  headline: 'Aspiring Full-Stack Developer | Python Programmer | Tech Enthusiast',
  /**
   * Place your photograph inside `public/images/profile.jpg` (or any path in `public/`)
   * and set `photoUrl: '/images/profile.jpg'`.
   * Leave empty (`''`) to show the editorial monogram portrait frame or upload a preview directly in the UI.
   */
  photoUrl: '',
  hero: {
    eyebrow: "HELLO, I'M YASWANTHI",
    heading: 'Turning Ideas Into Thoughtful Digital Experiences.',
    intro:
      "I'm a Computer Science Engineering student passionate about software development, problem-solving and building technology that makes a meaningful difference.",
    supporting:
      'Exploring Python, full-stack development and intelligent automation — one project at a time.',
  },
  about: {
    heading: 'A Little About My Journey',
    paragraphs: [
      "I'm a Computer Science Engineering student with a growing passion for software development and technology. I enjoy exploring programming concepts, transforming ideas into practical applications and continuously challenging myself to learn something new.",
      "From developing Python applications to experimenting with automation and AI-powered solutions, I'm focused on strengthening my technical foundation and creating meaningful projects.",
      'I believe in learning by building, improving through experimentation and turning curiosity into capability.',
    ],
    focusAreas: [
      {
        label: 'Academic Path',
        value: 'B.Tech in Computer Science & Engineering',
      },
      {
        label: 'Primary Craft',
        value: 'Python Programming & Full-Stack Web Development',
      },
      {
        label: 'Exploration',
        value: 'Intelligent Automation & AI-Powered Applications',
      },
      {
        label: 'Guiding Principle',
        value: 'Learning by building and thoughtful experimentation',
      },
    ],
  },
  contact: {
    heading: "Let's Build Something Meaningful.",
    supporting:
      "Have an interesting idea, collaboration opportunity or just want to connect? I'd love to hear from you.",
    email: 'yaswanthigollavilli@gmail.com',
    linkedin: 'https://www.linkedin.com/in/g-yashwanthi-1096653a4',
    github: 'https://github.com/yashu-codes',
  },
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    summary: 'Core algorithmic thinking, structured logic, and application development.',
    items: [
      { name: 'Python', iconKey: 'python', note: 'Scripting, data workflows & applications' },
      { name: 'C', iconKey: 'c', note: 'Foundational systems & procedural logic' },
    ],
  },
  {
    id: 'web',
    label: 'Web Development',
    summary: 'Crafting accessible interfaces and responsive browser experiences.',
    items: [
      { name: 'HTML', iconKey: 'html', note: 'Semantic document architecture' },
      { name: 'CSS', iconKey: 'css', note: 'Responsive layouts & visual styling' },
      { name: 'JavaScript', iconKey: 'javascript', note: 'Interactive client-side logic' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    summary: 'Structured relational modeling and reliable data retrieval.',
    items: [
      { name: 'MySQL', iconKey: 'mysql', note: 'Relational schemas & SQL queries' },
    ],
  },
  {
    id: 'tools',
    label: 'Developer Tools',
    summary: 'Version control, collaborative workflows, and daily editing environment.',
    items: [
      { name: 'Git', iconKey: 'git', note: 'Version control & branching' },
      { name: 'GitHub', iconKey: 'github', note: 'Code hosting & collaboration' },
      { name: 'VS Code', iconKey: 'vscode', note: 'Primary development environment' },
    ],
  },
  {
    id: 'automation',
    label: 'Automation & AI',
    summary: 'Connecting workflows and building practical intelligent assistants.',
    items: [
      { name: 'n8n', iconKey: 'n8n', note: 'Workflow automation & integrations' },
      { name: 'AI Tools', iconKey: 'ai', note: 'Prompt engineering & AI-assisted solutions' },
    ],
  },
];
