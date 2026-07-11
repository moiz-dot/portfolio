import pharmacy from '@/assets/images/pharmacy.png'
import property from '@/assets/images/property.png'
import cloud from '@/assets/images/cloud.png'
import hospital from '@/assets/images/hospital.png'

export const personalData = {
  name: 'Syed Moiz Shah',
  email: 'moizshahsyed7@gmail.com',
  phone: '03347851257',
  location: 'Faisalabad, Pakistan',
  github: 'https://github.com/moiz-dot',
  linkedin: 'https://linkedin.com/in/syed-moizshah-412b42349',
  profileImage: 'https://avatar.iran.liara.run/public/31', // Professional placeholder
  summary: 'Full Stack Developer specializing in Laravel and Vue.js with 2+ years of experience building business applications including Pharmacy Management Systems, POS solutions, Inventory Management, Purchase & Sales modules, and Reporting Systems. Focused on writing clean, maintainable code and designing scalable architectures.'
}

export const experienceData = [
  {
    company: 'Xelent Solutions',
    position: 'Junior Full Stack Developer',
    duration: 'May 2024 - Present',
    location: 'Faisalabad, Pakistan',
    responsibilities: [
      'Developed and maintained Laravel/Vue.js business applications',
      'Built RESTful APIs and integrated frontend with backend services',
      'Created CRUD modules, reporting systems, and authentication',
      'Worked with MySQL, PostgreSQL, and performance optimization',
      'Used Git/GitHub for version control and collaboration'
    ]
  }
]

export const skillsData = {
  frontend: ['Vue.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Axios'],
  backend: ['Laravel', 'PHP', 'REST APIs', 'Eloquent ORM', 'Authentication', 'Laravel Sanctum'],
  database: ['MySQL', 'PostgreSQL', 'Database Design', 'Query Optimization'],
  tools: ['Git', 'GitHub', 'Composer', 'NPM', 'Postman', 'GraphQL'],
  softSkills: ['Problem Solving', 'Clean Coding', 'Debugging', 'Team Collaboration', 'AI-Assisted Development']
}

export const projectsData = [
  {
    id: 1,
    title: 'Pharmacy Management System',
    description:
      'Comprehensive pharmacy management solution featuring inventory control, point-of-sale operations, purchasing, supplier management, customer records, stock tracking, financial reporting, and role-based access control.',
    contribution:
      'Contributed to developing multiple business modules, implemented RESTful APIs with Laravel, built responsive Vue.js interfaces, optimized database queries, and enhanced reporting and inventory workflows while collaborating within a professional development team.',
    technologies: [
      'Laravel',
      'Vue.js',
      'MySQL',
      'REST APIs',
      'Tailwind CSS'
    ],
    image: pharmacy
  },

  {
    id: 2,
    title: 'Property Management System',
    description:
      'Property management platform supporting property listings, tenants, brokers, owners, approval workflows, rental operations, and administrative dashboards.',
    contribution:
      'Developed and enhanced property management workflows, reusable Vue.js components, backend APIs, database relationships, and administrative features while working collaboratively within a professional development team.',
    technologies: [
      'Laravel',
      'Vue.js',
      'PostgreSQL',
      'Bootstrap'
    ],
    image: property
  },

  {
    id: 3,
    title: 'Cloud Infrastructure Management Platform',
    description:
      'Cloud infrastructure management platform integrating third-party cloud services to automate server provisioning, scheduled tasks, infrastructure management, and operational workflows through secure API integrations.',
    contribution:
      'Integrated third-party cloud APIs for server provisioning, cron management, infrastructure operations, backend automation, and reliable communication between distributed services.',
    technologies: [
      'Laravel',
      'Vue.js',
      'REST APIs',
      'AWS',
      'PostgreSQL'
    ],
    image: cloud
  },

  {
    id: 4,
    title: 'Hospital Management System',
    description:
      'Hospital management solution designed to streamline patient records, appointments, staff operations, administrative workflows, and healthcare management through a centralized web application.',
    contribution:
      'Participated in developing healthcare management modules, implemented backend functionality, created responsive Vue.js interfaces, optimized database interactions, and improved application performance.',
    technologies: [
      'Laravel',
      'Vue.js',
      'MySQL',
      'REST APIs'
    ],
    image: hospital
  }
]