export interface CourseModule {
  id: string;
  name: string;
  progress: number;
  color: string;
  description: string;
  projectsCount?: number;
}

export const courseModules: CourseModule[] = [
  {
    id: 'ideate',
    name: 'Ideate',
    progress: 1.0,
    color: 'var(--color-accent-coral)',
    description: 'Problem discovery & validation',
    projectsCount: 47,
  },
  {
    id: 'build',
    name: 'Build',
    progress: 0.8,
    color: 'var(--color-accent-amber)',
    description: 'MVP development sprints',
    projectsCount: 38,
  },
  {
    id: 'launch',
    name: 'Launch',
    progress: 0.4,
    color: 'var(--color-accent-sage)',
    description: 'Go-to-market & first users',
    projectsCount: 19,
  },
  {
    id: 'scale',
    name: 'Scale',
    progress: 0.1,
    color: 'var(--color-accent-sky)',
    description: 'Growth systems & funding',
    projectsCount: 7,
  },
  {
    id: 'lead',
    name: 'Lead',
    progress: 0.0,
    color: 'var(--color-accent-rose)',
    description: 'Team building & culture',
    projectsCount: 3,
  },
];