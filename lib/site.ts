export const site = {
  name: 'Aditi Gaikwad',
  role: 'Data Scientist · AI Engineer',
  location: 'Mumbai, India',
  email: 'aditigaikwad003@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aditig06/',
  github: 'https://github.com/uyaditi',
  // Add your LeetCode profile URL to show it in the bottom bar.
  leetcode: '',
  resume: 'https://drive.google.com/file/d/1po94exD_s3aKFQ5HpvpUuHWLjoR-lGrF/view?usp=sharing',
  // Drop a photo in /public (e.g. /me.jpg) and set its path here.
  photo: '',
}

export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof sections)[number]['id']

export function isSectionId(value: string): value is SectionId {
  return sections.some((s) => s.id === value)
}
