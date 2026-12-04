import { LuBookOpen, LuBrainCircuit, LuCodeXml, LuLayers, LuWarehouse, LuWallet } from 'react-icons/lu'

export const internships = [
  {
    id: 'pembina',
    shortName: 'Pembina',
    organization: 'Pembina Pipeline Corporation',
    role: 'Commercial Applications Intern',
    date: 'Summer 2026',
    icon: LuLayers,
    description: 'I built a RightAngle chatbot to help analysts find system information, developed AI agents for commercial workflows, and supported the teams using TRACS and RightAngle.',
  },
  {
    id: 'enerflex',
    shortName: 'Enerflex',
    organization: 'Enerflex Canada',
    role: 'Software Engineering Intern',
    date: 'Sep 2025 – May 2026',
    icon: LuWarehouse,
    description: 'I built React and Node.js features that helped field technicians track parts and service records. I also improved API queries and turned engineering requirements into maintenance scheduling logic.',
  },
  {
    id: 'outlier',
    shortName: 'Outlier AI',
    organization: 'Outlier AI',
    role: 'Large Language Model Intern',
    date: 'Oct 2024 – Sep 2025',
    icon: LuBrainCircuit,
    description: 'I curated training data, helped fine-tune language models, and documented how the models behaved.',
  },
]

export const roles = [
  ...internships,
  {
    organization: 'University of British Columbia',
    role: 'Teaching Assistant',
    date: 'Sep 2024 – Apr 2025',
    icon: LuBookOpen,
    description: 'I led labs on assembly language, computer organization, and memory hierarchy. I also worked one-on-one with students as they traced bugs and learned how their programs ran.',
  },
  {
    organization: 'Black Boys Code Canada',
    role: 'Curriculum Coordinator',
    date: 'Jun – Sep 2024',
    icon: LuCodeXml,
    description: 'I designed a summer camp curriculum for boys aged 8 to 14, working with instructors to turn coding concepts into hands-on activities.',
  },
  {
    organization: 'UBC Black Student Association',
    role: 'Vice President of Finance',
    date: 'Aug 2023 – Present',
    icon: LuWallet,
    description: 'I secured and managed over $50,000 in funding to support student programming and community events.',
  },
]
