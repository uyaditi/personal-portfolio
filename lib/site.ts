export const site = {
  name: 'Aditi Gaikwad',
  role: 'Data Scientist · AI Engineer',
  location: 'Mumbai, India',
  email: 'aditigaikwad003@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aditig06/',
  github: 'https://github.com/uyaditi',
  // Add your LeetCode profile URL to show it in the bottom bar.
  leetcode: '',
  // Put this file in public/ and a "View resume" button appears on Home.
  resumeFile: 'Resume_Aditi.pdf',
}

export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof sections)[number]['id']
