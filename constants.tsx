
import { WebsiteData } from './types';

export const INITIAL_DATA: WebsiteData = {
  name: "Nishat S.",
  title: "Senior Strategic Professional",
  bio: "Highly accomplished professional with a track record of driving growth and operational excellence. Specialized in building scalable solutions and leading cross-functional teams.",
  about: "I am a dedicated professional with over 10 years of experience in strategic planning, project management, and business development. I thrive in dynamic environments where innovation and execution meet. My approach combines data-driven insights with a human-centric leadership style.",
  email: "nishat@example.com",
  experiences: [
    {
      id: '1',
      company: "Global Tech Solutions",
      role: "Strategic Operations Lead",
      period: "2019 - Present",
      description: "Driving operational efficiencies across 12 countries. Led the restructuring of the supply chain department resulting in a 15% cost reduction."
    },
    {
      id: '2',
      company: "Innovate Corp",
      role: "Senior Project Manager",
      period: "2015 - 2019",
      description: "Managed high-stakes projects with budgets exceeding $5M. Implemented agile methodologies that increased team velocity by 30%."
    }
  ],
  education: [
    {
      id: '1',
      school: "University of Excellence",
      degree: "MBA in Strategic Management",
      year: "2014"
    }
  ],
  skills: [
    { id: '1', name: "Strategic Planning", level: 95 },
    { id: '2', name: "Team Leadership", level: 90 },
    { id: '3', name: "Project Management", level: 85 },
    { id: '4', name: "Business Analytics", level: 80 }
  ],
  projects: [
    {
      id: '1',
      title: "Market Expansion Initiative",
      description: "Successfully launched operations in 3 new European markets, achieving ROI within 18 months."
    }
  ]
};
