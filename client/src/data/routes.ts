export type CourseRoute = {
  slug: string
  title: string
  detail: string
  price: string
  oldPrice: string
  image: string
  skills: string[]
}

export const courses: CourseRoute[] = [
  { slug: 'data-analytics', title: 'Data Analytics', detail: 'Master Excel, SQL, Power BI, Tableau and Python through practical projects.', price: '£1,699', oldPrice: '£2,299', image: '/assets/img/courses/1.jpg', skills: ['Excel', 'SQL', 'Power BI', 'Tableau', 'Python', 'Data Visualisation'] },
  { slug: 'data-science', title: 'Data Science', detail: 'Learn Python, statistics and machine learning for real-world predictive projects.', price: '£1,799', oldPrice: '£2,699', image: '/assets/img/courses/2.jpg', skills: ['Python', 'Statistics', 'Machine Learning', 'Pandas', 'Scikit-learn', 'Model Deployment'] },
  { slug: 'generative-ai', title: 'Generative AI', detail: 'Apply generative AI tools and language models to practical analytics workflows.', price: '£1,899', oldPrice: '£2,999', image: '/assets/img/courses/3.jpg', skills: ['LLMs', 'Prompt Engineering', 'RAG', 'LangChain', 'AI Workflows', 'Responsible AI'] },
  { slug: 'agentic-ai', title: 'Agentic AI', detail: 'Build, deploy and automate intelligent AI agents and multi-agent workflows.', price: '£2,499', oldPrice: '£2,999', image: '/assets/img/courses/3.jpg', skills: ['AI Agents', 'Tool Calling', 'Automation', 'Python', 'Vector Databases', 'Deployment'] },
  { slug: 'cyber-security', title: 'Cyber Security', detail: 'Build defensive security skills across networks, systems and practical threat scenarios.', price: '£1,699', oldPrice: '£2,499', image: '/assets/img/courses/4.jpg', skills: ['Security Fundamentals', 'Networking', 'Linux', 'SIEM', 'Incident Response', 'Ethical Hacking'] },
  { slug: 'investment-banking', title: 'Investment Banking', detail: 'Develop valuation, financial modelling, M&A and LBO skills for finance careers.', price: '£1,699', oldPrice: '£1,999', image: '/assets/img/courses/1.jpg', skills: ['Excel Modelling', 'Valuation', 'M&A', 'LBO', 'Financial Statements', 'Investment Cases'] },
  { slug: 'supply-chain-logistics', title: 'Supply Chain & Logistics', detail: 'Build practical skills in procurement, planning, warehousing and supply analytics.', price: '£1,699', oldPrice: '£1,999', image: '/assets/img/courses/2.jpg', skills: ['Procurement', 'Planning', 'Warehousing', 'Inventory', 'Analytics', 'Operations'] },
]
