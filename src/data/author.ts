/**
 * Single source of truth for who runs this site. Used by the JSON-LD
 * structured data, the author bio under each post, the RSS feed, and as the
 * default author for posts that don't set one.
 *
 * Add every public profile URL to `sameAs` (LinkedIn especially) so search
 * engines and AI tools can tie this site to the same person.
 */
export const AUTHOR = {
  name: 'Ryan Ogden',
  jobTitle: 'Software Engineer',
  summary:
    'Software engineer who leads full-stack features from scoping to release, mentors teammates through code review, and cares about clean architecture and good user experiences.',
  github: 'https://github.com/12yanogden',
  linkedin: '', // TODO(Ryan): add your LinkedIn profile URL
  alumniOf: 'Brigham Young University',
  knowsAbout: [
    'Full-stack web development',
    'Technical leadership',
    'Code review and mentorship',
    'Laravel',
    'Vue.js',
    'PHP',
    'Python',
    'Node.js',
    'PostgreSQL',
    'MySQL',
    'AWS',
    'Ansible',
    'Bash',
  ],
};

export const authorSameAs = (): string[] => [AUTHOR.github, AUTHOR.linkedin].filter(Boolean);
