export const portfolioData = {
  profile: {
    name: 'Karan Devalla',
    initials: 'KD',
    role: 'Aspiring Data Analyst',
    location: 'Antop Hill, Mumbai',
    educationBadge: 'BSc IT · Class of 2027',
    email: 'karandevalla38@gmail.com',
    phone: '8356932168',
    heroHeadline: 'Turning Data Into Meaningful Insights.',
    heroDescription:
      'BSc. IT student (expected 2027) transforming raw datasets into meaningful insights through analytical thinking, Python, SQL, Power BI, and workflow automation.',
    heroPortrait: './assets/portraits/hero-portrait.jpg',
    aboutHeadline: 'Curiosity Drives My Approach. Data Shapes My Perspective.',
    aboutDescription:
      'I am a Bachelor of Science in Information Technology student at Vidyalankar School of Information Technology (expected April 2027), focused on data analysis, dashboarding, data preparation, and workflow automation.',
    aboutPortrait: './assets/portraits/about-portrait.jpg',
  },

  assets: {
    resumeUrl: './assets/resume/Karan_Devalla_Resume.pdf',
    resumeFileName: 'Karan_Devalla_Resume.pdf',
    linkedInUrl: 'https://www.linkedin.com/in/karan-devalla-6615b7319/',
    githubProfileUrl: 'https://github.com/Dkaran-24',
  },

  focusAreas: [
    { label: 'Data Analytics', icon: 'bar-chart-3' },
    { label: 'Business Intelligence', icon: 'line-chart' },
    { label: 'Dashboard Development', icon: 'layout-dashboard' },
    { label: 'Data Visualization', icon: 'pie-chart' },
    { label: 'Data Preparation', icon: 'sparkles' },
    { label: 'Workflow Automation', icon: 'workflow' },
  ],

  skillGroups: [
    {
      title: 'Programming',
      icon: 'code-2',
      items: [
        { name: 'Python', note: null },
        { name: 'SQL', note: null },
        { name: 'R', note: 'Basic' },
      ],
    },
    {
      title: 'Business Intelligence & Tools',
      icon: 'monitor-dot',
      items: [
        { name: 'Power BI', note: null },
        { name: 'Microsoft Excel', note: null },
        { name: 'Tableau', note: 'Basic' },
      ],
    },
    {
      title: 'Databases',
      icon: 'database',
      items: [
        { name: 'PostgreSQL', note: null },
        { name: 'MySQL', note: null },
      ],
    },
    {
      title: 'Analytics',
      icon: 'search-code',
      items: [
        { name: 'Data Analysis', note: null },
        { name: 'Data Cleaning', note: null },
        { name: 'Trend Analysis', note: null },
        { name: 'Data Visualization', note: null },
      ],
    },
  ],

  professionalSkills: [
    {
      name: 'Analytical Thinking',
      summary: 'Structured inquiry from raw data to clarity.',
    },
    {
      name: 'Problem-Solving',
      summary: 'Methodical root-cause investigation.',
    },
    {
      name: 'Teamwork',
      summary: 'Clear alignment across technical and business teams.',
    },
  ],

  projects: [
    {
      id: 'web-scraping-python',
      number: 'Project 01 · April 2026',
      title: 'Web Scraping With Python',
      summary:
        'Developed a Python web scraping solution using BeautifulSoup and Requests to extract, clean, structure, and export website data into CSV files ready for Excel and Power BI analysis.',
      tools: ['Python', 'BeautifulSoup', 'Requests', 'Pandas', 'CSV'],
      linkedinUrl:
        'https://www.linkedin.com/posts/karan-devalla-6615b7319_web-scraping-using-python-ugcPost-7448792730379608064-obHn/',
      githubUrl: null,
      images: [
        './assets/projects/web-scraping-1.jpg',
        './assets/projects/web-scraping-2.jpg',
        './assets/projects/web-scraping-3.jpg',
        './assets/projects/web-scraping-4.jpg',
        './assets/projects/web-scraping-5.jpg',
        './assets/projects/web-scraping-6.jpg',
        './assets/projects/web-scraping-7.jpg',
        './assets/projects/web-scraping-8.jpg',
      ],
    },
    {
      id: 'aadhaar-open-data',
      number: 'Project 02 · March 2026',
      title: 'Aadhaar Open Data Insights',
      summary:
        'Analyzed UIDAI Aadhaar enrolment, demographic update, and biometric update datasets using Power BI, DAX, and data cleaning to uncover regional update pressure, state-wise anomalies, monthly trends, and demand forecasting.',
      tools: ['Power BI', 'DAX', 'Data Cleaning', 'Data Visualization', 'Forecasting'],
      linkedinUrl:
        'https://www.linkedin.com/posts/karan-devalla-6615b7319_aadhaar-enrolment-update-analytics-dashboard-ugcPost-7420712467179290624-Gbek/',
      githubUrl: null,
      images: [
        './assets/projects/aadhaar-1.jpg',
        './assets/projects/aadhaar-2.jpg',
        './assets/projects/aadhaar-3.jpg',
        './assets/projects/aadhaar-4.jpg',
        './assets/projects/aadhaar-5.jpg',
        './assets/projects/aadhaar-6.jpg',
        './assets/projects/aadhaar-7.jpg',
      ],
    },
    {
      id: 'patient-diagnostic-dashboard',
      number: 'Project 03 · March 2026',
      title: 'Patient Diagnostic Dashboard',
      summary:
        'Developed a Power BI dashboard for the DataBuzz Power BI Contest (March 2026 Spotlight) analyzing patient symptoms, chronic conditions, fever-type risk breakdowns, and hospital visit trends using Power Query, dimensional data modeling, and DAX.',
      tools: ['Power BI', 'Power Query', 'Data Modeling', 'DAX'],
      linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7448005296020602880/',
      secondaryLinkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7442948145573031936/',
      githubUrl: null,
      images: [
        './assets/projects/patient-1.jpg',
        './assets/projects/patient-2.jpg',
        './assets/projects/patient-3.jpg',
        './assets/projects/patient-4.jpg',
        './assets/projects/patient-5.jpg',
        './assets/projects/patient-6.jpg',
        './assets/projects/patient-spotlight.jpg',
      ],
    },
    {
      id: 'realtime-weather-analytics',
      number: 'Project 04 · February 2026',
      title: 'Real-Time Weather Analytics Dashboard',
      summary:
        'Built a real-time Power BI dashboard using WeatherAPI.com to visualize live temperature, Air Quality Index (AQI), humidity, wind speed, visibility, pressure, and precipitation forecast trends.',
      tools: ['Power BI', 'WeatherAPI', 'Real-Time Data', 'Data Visualization'],
      linkedinUrl:
        'https://www.linkedin.com/posts/karan-devalla-6615b7319_dataanalytics-powerbi-weatherdata-ugcPost-7409978590571778048-5Vga/',
      githubUrl: null,
      images: ['./assets/projects/weather-dashboard.jpg'],
    },
    {
      id: 'ksp-crimevisionai',
      number: 'Project 05 · LinkedIn & GitHub',
      title: 'KSP CrimeVisionAI — Crime Intelligence & Analytics Platform',
      summary:
        'Built an AI and Data Analytics crime intelligence platform integrating interactive district hotspot mapping, repeat offender network analysis, predictive risk scoring, anomaly detection, and patrol planning recommendations.',
      tools: ['Python', 'JavaScript', 'Node.js', 'Zoho Catalyst', 'Leaflet.js', 'AI & ML'],
      linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7479121943837855744/',
      githubUrl: 'https://github.com/Dkaran-24/KSP_Datathon',
      images: ['./assets/projects/ksp-crimevisionai.jpg'],
    },
    {
      id: 'student-placement-predictor',
      number: 'Project 06 · Machine Learning',
      title: 'Student Placement Predictor',
      summary:
        'Developed a Python machine learning classification workflow using Pandas, Scikit-learn (LogisticRegression, StandardScaler), Pickle serialization, and decision-boundary visualizations to predict placement from CGPA and IQ.',
      tools: ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning'],
      linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7447562255493230593/',
      githubUrl: null,
      images: [
        './assets/projects/placement-1.jpg',
        './assets/projects/placement-2.jpg',
        './assets/projects/placement-3.jpg',
        './assets/projects/placement-4.jpg',
      ],
    },
    {
      id: 'ai-career-guidance-agent',
      number: 'Project 07 · AI Workflow Automation',
      title: 'AI Career Guidance & Job Matching Agent v2',
      summary:
        'Built an SDG 8-aligned end-to-end AI workflow connecting intake forms, PDF/DOCX CV parsing, AI career guidance, CV enhancement, job role matching, structured report generation, and automated email delivery.',
      tools: ['AI Automation', 'n8n', 'CV Parsing', 'Workflow Design'],
      linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7448950540249579521/',
      githubUrl: null,
      images: ['./assets/projects/ai-career-agent.jpg'],
    },
    {
      id: 'smart-workflow-automation',
      number: 'Project 08 · Workflow Automation',
      title: 'Smart Workflow Automation System',
      summary:
        'Designed an AI-powered no-code workflow automation triggered on form submission with AI response generation, multi-level IF conditional routing, Google Sheets record updates, and automated Gmail replies.',
      tools: ['AI Automation', 'n8n', 'Google Sheets', 'Gmail API'],
      linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7445725199787917313/',
      githubUrl: null,
      images: ['./assets/projects/smart-workflow.jpg'],
    },
  ],

  experience: [
    {
      organization: 'MentorHai',
      logo: '/assets/companies/mentorhai.png',
      companyUrl: 'https://www.linkedin.com/company/147080020/',
      collaboration: 'Mumbai, Maharashtra, India · Hybrid',
      duration: 'October 2026 – Present',
      role: 'Software Tester · Part-time',
      description:
        'Performing manual software testing across multiple website modules, identifying functional, UI/UX and backend-related issues, preparing detailed bug reports, evaluating application usability, and providing actionable feedback to improve overall software quality and user experience.',
      highlights: [
        'Manual Testing',
        'Software Testing',
        'Quality Assurance',
        'Bug Identification',
        'Bug Reporting',
        'Functional Testing',
        'UI/UX Testing',
        'Analytical Thinking',
      ],
    },
    {
      organization: 'IBM',
      logo: '/assets/companies/ibm.png',
      companyUrl: 'https://www.linkedin.com/company/1009/',
      collaboration:
        'IBM SkillsBuild · CSRBOX · AICTE · Remote',
      duration: 'March 2026 – April 2026',
      role: 'Business Intelligence Specialist · Internship',
      description:
        'Completed a six-week internship focused on Artificial Intelligence, Business Intelligence and Data Analytics. Gained practical exposure to industry-oriented case studies, analytical methodologies, AI-driven business solutions, data interpretation and strategic decision-making.',
      highlights: [
        'Business Intelligence',
        'Data Analytics',
        'Artificial Intelligence',
        'Analytical Thinking',
        'Problem-Solving',
        'Strategic Decision-Making',
      ],
    },
  ],


  education: [
    {
      period: 'June 2024 – Expected April 2027',
      degree: 'Bachelor of Science in Information Technology (CGPA 7.5)',
      institution: 'Vidyalankar School of Information Technology · Wadala, Mumbai',
      current: true,
    },
    {
      period: 'June 2022 – March 2024',
      degree: 'Higher Secondary Certificate (51.33%)',
      institution: 'The Andhra Education Society High School and Junior College · Wadala',
      current: false,
    },
    {
      period: 'June 2021 – April 2022',
      degree: 'Secondary School Certificate (72.80%)',
      institution: 'The Andhra Education Society High School · Wadala',
      current: false,
    },
  ],

  certifications: [
    {
      issuer: 'J.P. Morgan (Forage)',
      orgKey: 'jpmorgan',
      date: 'February 2026',
      title: 'Quantitative Research Job Simulation',
      description:
        'Participated in a Forage simulation exercise entailing quantitative research and financial data analysis.',
      credentialId: 'e5hHsdjqERKEsnAfh',
      certificateUrl:
        'https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/bWqaecPDbYAwSDqJy_Sj7temL583QAYpHXD_6936e7ca41572da240ea20cd_1770698408909_completion_certificate.pdf',
      localPdfUrl: null,
    },
    {
      issuer: 'Tata Group (Forage)',
      orgKey: 'tata',
      date: 'January 2026',
      title: 'GenAI Powered Data Analytics Job Simulation',
      description:
        'Completed a practical job simulation covering exploratory data analysis, risk profiling, AI-based delinquency prediction, data storytelling, and AI-driven collections strategy.',
      credentialId: 'S5tZsmrt9doLsW3WR',
      certificateUrl:
        'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_6936e7ca41572da240ea20cd_1769536378761_completion_certificate.pdf',
      localPdfUrl: null,
    },
    {
      issuer: 'Deloitte (Forage)',
      orgKey: 'deloitte',
      date: 'December 2025',
      title: 'Data Analytics Job Simulation',
      description:
        'Completed a practical job simulation involving data analysis and forensic technology, gaining exposure to analytical problem-solving and data-driven investigation.',
      credentialId: null,
      certificateUrl:
        'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6936e7ca41572da240ea20cd_1765277516705_completion_certificate.pdf',
      localPdfUrl: null,
    },
    {
      issuer: 'IBM SkillsBuild × CSRBOX',
      orgKey: 'ibm',
      date: 'December 2025',
      title: 'Winter Certification Program — Data Analytics & Business Intelligence Lab',
      description:
        'Completed the intensive IBM SkillsBuild Winter Certification Program (15–31 Dec 2025) in collaboration with CSRBOX.',
      credentialId: 'DAWCP2025CSRBOX225',
      certificateUrl: './assets/certificates/ibm-skillsbuild-dawcp-2025.pdf',
      localPdfUrl: './assets/certificates/ibm-skillsbuild-dawcp-2025.pdf',
    },
    {
      issuer: 'IBM SkillsBuild',
      orgKey: 'ibm',
      date: 'December 2025',
      title: 'Summarizing Data Using IBM Granite',
      description:
        'Completed the IBM SkillsBuild certification on data summarization workflows using IBM Granite.',
      credentialId: 'ALM-COURSE_4058911',
      certificateUrl: './assets/certificates/ibm-granite-summarizing-data.pdf',
      localPdfUrl: './assets/certificates/ibm-granite-summarizing-data.pdf',
    },
    {
      issuer: 'Simplilearn SkillUP',
      orgKey: 'simplilearn',
      date: 'December 2025',
      title: 'Data Analytics Projects',
      description:
        'Completed the online certification course covering applied data analytics projects and problem-solving.',
      credentialId: '9588644',
      certificateUrl: './assets/certificates/simplilearn-data-analytics-projects.pdf',
      localPdfUrl: './assets/certificates/simplilearn-data-analytics-projects.pdf',
    },
    {
      issuer: 'Simplilearn SkillUP',
      orgKey: 'simplilearn',
      date: 'April 2025',
      title: 'Business Analytics with Excel',
      description:
        'Completed Business Analytics with Excel covering spreadsheet modeling, formulas, and analytical reporting.',
      credentialId: '8273270',
      certificateUrl: './assets/certificates/simplilearn-business-analytics-excel.pdf',
      localPdfUrl: './assets/certificates/simplilearn-business-analytics-excel.pdf',
    },
  ],

  achievements: [
    {
      badge: 'Third Prize · 2025',
      orgKey: 'itm',
      title: 'Third Prize – Quiz Competition, Hack4Insights 2025',
      organizer: 'ITM Skills University',
      description:
        'Secured Third Prize in the Hack4Insights 2025 team quiz competition, recognized for analytical thinking, data knowledge, and decision-making.',
      linkedinUrl:
        'https://www.linkedin.com/posts/karan-devalla-6615b7319_analyticalthinking-achievement-learningjourney-ugcPost-7409843299412516864-XXz0/',
      localPdfUrl: './assets/certificates/hack4insights-2025.pdf',
    },
    {
      badge: 'Contest Spotlight · March 2026',
      orgKey: 'databuzz',
      title: 'Certificate of Power BI Data Visualization — DataBuzz Contest Spotlight',
      organizer: 'DataBuzz Private Limited',
      description:
        'Recognized for excellence in Data Visualization in the DataBuzz Power BI Contest (March 2026) for the Patient Diagnostic Dashboard (Certificate ID: DBZPBI26-5K6QX).',
      linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7448005296020602880/',
      localImageUrl: './assets/projects/patient-spotlight.jpg',
    },
  ],
};
