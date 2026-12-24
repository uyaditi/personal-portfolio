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
  // Photos for the Home slideshow: put the files in public/photos/ and list them here,
  // e.g. ['/photos/1.jpg', '/photos/2.jpg', '/photos/3.jpg'].
  photos: [] as string[],
}

export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof sections)[number]['id']
