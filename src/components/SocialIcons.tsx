import React from 'react';

interface IconProps {
  className?: string;
}

export const GithubIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const LinkedinIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const LeetCodeIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.246 2.14 5.794 2.14 8.04 0l4.316-4.232a1.368 1.368 0 0 0 0-1.956 1.368 1.368 0 0 0-1.956 0l-4.316 4.232a3.02 3.02 0 0 1-4.208 0l-4.277-4.193a3.3 3.3 0 0 1-.718-1.026 3.16 3.16 0 0 1-.194-.576 3.12 3.12 0 0 1-.035-1.332 3.054 3.054 0 0 1 .686-1.196L7.84 9.176l4.682-5.006a1.37 1.37 0 0 0 .961-.962V0z" />
    <path d="M9.833 13.924a1.374 1.374 0 0 0 1.374 1.374h8.326a1.374 1.374 0 0 0 1.374-1.374 1.374 1.374 0 0 0-1.374-1.374H11.207a1.374 1.374 0 0 0-1.374 1.374z" />
  </svg>
);

export const CodeChefIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm4.24 15.68c-.68.68-1.6 1.08-2.58 1.13v-2.02c.44-.04.85-.22 1.16-.53.64-.64.64-1.68 0-2.32-.64-.64-1.68-.64-2.32 0-.31.31-.49.72-.53 1.16H9.94c.05-.98.45-1.9 1.13-2.58 1.43-1.43 3.75-1.43 5.18 0 1.41 1.43 1.41 3.75-.02 5.16z" />
  </svg>
);
