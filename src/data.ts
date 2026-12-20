export const links = {
  portfolio: 'https://rajesvaree728-eng.github.io/new-portfolio/',
  github: 'https://github.com/rajesvaree728-eng',
  linkedin: 'https://www.linkedin.com/in/rajeshwari-lohar-15154740a/',
  email: 'mailto:rajesavree728@gmail.com',
  resume: '/Rajeshwari_Lohar_ATS_Resume_1Page.pdf',
}

export type Project = {
  id: string; title: string; summary: string; category: 'Application' | 'Website' | 'In progress'
  status: 'Live' | 'In progress'; image: string; alt: string; stack: string[]; features: string[]
  live?: string; github?: string; note?: string
}

export const projects: Project[] = [
  { id: 'commerce', title: 'Fashion Storefront', summary: 'A polished fashion e-commerce experience with a clear, product-first browsing journey.', category: 'Website', status: 'Live', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=80', alt: 'Warmly lit contemporary clothing boutique', stack: ['React', 'JavaScript', 'CSS'], features: ['Responsive storefront layout', 'Product browsing experience', 'Editorial fashion presentation'], live: 'https://rajesvaree728-eng.github.io/Fashion-website/', github: 'https://github.com/rajesvaree728-eng/Fashion-website', note: 'The supplied live project is a fashion storefront; the original brief’s e-commerce admin dashboard description did not match this demo.' },
  { id: 'tasks', title: 'Advanced Task Manager', summary: 'A practical task management app built around priorities, categories and everyday clarity.', category: 'Application', status: 'Live', image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1100&q=80', alt: 'Notebook and pen on a desk', stack: ['React', 'JavaScript', 'CSS'], features: ['Create, edit and organize tasks', 'Filter by category and priority', 'Persistent browser storage'], live: 'https://rajesvaree728-eng.github.io/Advanced-Task-Manger/', github: 'https://github.com/rajesvaree728-eng/Advanced-Task-Manger' },
  { id: 'notes', title: 'Notes Manager', summary: 'A lightweight space to capture ideas and keep notes easy to find.', category: 'In progress', status: 'In progress', image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1100&q=80', alt: 'Open notebook with handwritten notes', stack: ['React', 'JavaScript', 'CSS'], features: ['Create and manage notes', 'Simple organization flow', 'Responsive interface'], github: 'https://github.com/rajesvaree728-eng/Notes-App', note: 'The supplied live URL currently returns 404, so the demo is unavailable until a working address is provided.' },
  { id: 'finance', title: 'Personal Finance Dashboard', summary: 'A dashboard concept for making day-to-day income and spending easier to understand.', category: 'Application', status: 'Live', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1100&q=80', alt: 'Financial charts and calculations on a desk', stack: ['React', 'JavaScript', 'CSS'], features: ['Income and expense overview', 'Budget and transaction views', 'Dashboard layout for quick scanning'], live: 'https://rajesvaree728-eng.github.io/Personal-Finance-Dashboard/', github: 'https://github.com/rajesvaree728-eng/Personal-Finance-Dashboard' },
  { id: 'support', title: 'Support Ticket System', summary: 'An interface concept for organizing support requests from intake through resolution.', category: 'In progress', status: 'In progress', image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1100&q=80', alt: 'Team collaborating around a table', stack: ['React', 'TypeScript', 'CSS'], features: ['Ticket queue and status patterns', 'Priority-led visual hierarchy', 'Responsive workspace concept'] },
  { id: 'saas', title: 'Project Management Platform', summary: 'A collaboration platform concept for shared workspaces and project planning.', category: 'Application', status: 'Live', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=80', alt: 'Bright modern collaborative workspace', stack: ['React', 'TypeScript', 'CSS'], features: ['Kanban-style planning concept', 'Workspace and task assignment patterns', 'Activity-focused interface'], live: 'https://rajesvaree728-eng.github.io/Product-Mangement-typescript.ver-/', github: 'https://github.com/rajesvaree728-eng/Product-Mangement-typescript.ver-' },
]

export const skills = [
  { title: 'Frontend', icon: '01', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js'] },
  { title: 'Development', icon: '02', items: ['Components', 'Hooks', 'Props & state', 'React forms', 'API integration', 'Loading & error states', 'Responsive design'] },
  { title: 'Tools', icon: '03', items: ['Git', 'GitHub', 'VS Code', 'Vite', 'Browser DevTools'] },
]

export const demos = [
  { title: 'Local business', type: 'Business website', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80', alt: 'Welcoming neighborhood restaurant interior' },
  { title: 'Studio & wellness', type: 'Salon / gym website', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80', alt: 'Sunlit modern fitness studio' },
  { title: 'Independent creator', type: 'Portfolio website', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80', alt: 'Laptop displaying a creative workspace' },
]
