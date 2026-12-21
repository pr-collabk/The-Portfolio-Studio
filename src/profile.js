export const contact = {
  email: 'prigupta1619@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/priyanka-gupta-aab116212/',
  location: 'Noida, India',
  resume: '/Priyanka-Gupta-Resume.pdf',
}

export const projects = [
  {
    title: 'BOL7 AI Chatbot',
    category: 'AI applications',
    company: 'Bol7 Technologies',
    date: 'Jun – Nov 2024',
    artwork: 'messages',
    walkthrough: 'rag',
    highlights: ['RAG', 'Qdrant', 'OpenAI'],
    summary: 'A RAG chatbot that answers sales and support questions across six channels using one knowledge base.',
    challenge: 'Customers needed consistent answers about orders and payments whether they asked on WhatsApp, Instagram, Facebook, Slack, Discord, or Telegram.',
    solution: 'I built a retrieval-augmented generation (RAG) pipeline in Django. For example, when a customer asks how to pay, the backend uses hybrid search in Qdrant to retrieve payment instructions from the company’s knowledge base. An OpenAI model uses those instructions to write a reply, which the backend sends to the same chat.',
    delivery: 'The chatbot answers FAQs, helps customers track orders, and provides payment support. I also built the React admin dashboard and integrated tiered subscription billing.',
    tools: ['Python', 'Django REST Framework', 'RAG', 'Qdrant', 'OpenAI', 'React', 'Docker'],
  },
  {
    title: 'Omnichannel Platform',
    category: 'Backend',
    company: 'Bol7 Technologies',
    date: 'Dec 2024 – Present',
    artwork: 'servers',
    highlights: ['Django', 'PostgreSQL', 'Nginx'],
    summary: 'Shared authentication, permissions, and custom domain routing for about 20 microservices across four portals.',
    challenge: 'Resellers needed their own branding, domains, and payment providers on one platform. Each user also needed the right access across multiple services.',
    solution: 'I built the shared backend for about 20 microservices. I implemented one-time password login, role-based permissions, and reseller-specific payment settings. I used Nginx to route each domain to the right services.',
    delivery: 'The platform supports separate portals for admins, resellers, clients, and vendors. I also built wallet and credit reporting and reconciled the financial dashboards with the underlying transactions.',
    tools: ['Django', 'PostgreSQL', 'JWT', 'Docker', 'Nginx', 'Gunicorn'],
  },
  {
    title: 'SwarmBench',
    category: 'AI evaluation',
    company: 'Turing',
    date: 'May – Jun 2026',
    artwork: 'robot',
    highlights: ['Python', 'Docker', 'AI agents'],
    summary: 'Python graders that catch missed tasks and impossible schedules in plans created by teams of AI agents.',
    challenge: 'A schedule can look convincing while assigning more work than a team can handle. The benchmark needed to catch those errors even when the output looked correct.',
    solution: 'I designed logistics and capacity-planning tasks, then wrote Python graders to check whether a plan respected constraints, covered every task, and made efficient use of resources.',
    delivery: 'I tested each grader against empty answers, boilerplate, plausible fabrications, and known solutions. I built Docker environments so the same checks could run consistently across benchmark tasks.',
    tools: ['Python', 'Docker', 'Multi-agent systems', 'Automated evaluation'],
  },
  {
    title: 'Pantrio',
    category: 'Backend',
    company: 'Pantrio · Freelance',
    date: 'Mar 2024 – Jan 2025',
    artwork: 'basket',
    highlights: ['Django REST', 'PostgreSQL'],
    summary: 'Django APIs for shared pantries, barcode scanning, and expiry tracking, with permissions for each household member.',
    challenge: 'Households needed to track groceries across personal and shared spaces, with clear rules for who could manage each pantry.',
    solution: 'I built the REST APIs and PostgreSQL models for pantries, aisles, and categorized storage spaces. I integrated Google and Apple sign-in and set permissions for administrators and members.',
    delivery: 'The backend supports barcode scanning, expiry tracking, and recipe suggestions based on available ingredients. I deployed and maintained the service on Linux.',
    tools: ['Python', 'Django REST Framework', 'Django ORM', 'PostgreSQL', 'Linux'],
  },
]

export const experience = [
  {
    company: 'Bol7 Technologies',
    short: 'B7',
    role: 'Python Developer',
    dates: 'Sep 2023 – Present',
    location: 'Noida, India',
    details: [
      'I build Django APIs for customer messaging, payments, and reporting. I designed the shared backend for a platform that lets resellers use their own domains and payment gateways.',
      'My earlier work included a chatbot for six messaging channels, the BOL7 digital marketing marketplace, and the InfluencerHiring platform.',
    ],
  },
  {
    company: 'Turing',
    short: 'T',
    role: 'AI Evaluation & Training Data Contributor',
    dates: 'Feb – Jun 2026',
    location: 'Remote · Part-time',
    details: [
      'On SwarmBench, I designed multi-agent planning tasks and wrote Python scripts to grade submitted solutions.',
      'On the Meta computer-use project, I labeled interface elements and documented ambiguous controls that confused agents. In a separate fine-tuning project, I led a review team and built Python checks for training examples.',
    ],
  },
  {
    company: 'Pantrio',
    short: 'P',
    role: 'Freelance Python Developer',
    dates: 'Mar 2024 – Jan 2025',
    location: 'Remote · Part-time',
    details: [
      'I built and maintained the Django backend for a household pantry app. My work covered database design, third-party sign-in, access control, and deployment on Linux.',
    ],
  },
]

export const skills = [
  {
    name: 'Backend engineering',
    tools: ['Python', 'Django', 'Django REST Framework', 'Celery', 'Redis', 'Microservices'],
  },
  {
    name: 'AI & evaluation',
    tools: ['OpenAI', 'Gemini', 'RAG', 'Qdrant', 'FAISS', 'Agent benchmarks', 'Python verifiers'],
  },
  {
    name: 'Data & analytics',
    tools: ['PostgreSQL', 'SQL', 'Pandas', 'NumPy', 'Jupyter', 'Dimensional modeling'],
  },
  {
    name: 'Delivery & frontend',
    tools: ['Docker', 'Linux', 'Nginx', 'GitHub Actions', 'AWS', 'React', 'JavaScript'],
  },
]

export const education = [
  { degree: 'MSc in Big Data Analytics', school: 'University of Rajasthan', years: '2020 – 2022' },
  { degree: 'BSc in Mathematics & Statistics', school: 'University of Allahabad', years: '2017 – 2020' },
]
