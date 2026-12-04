export interface EducationEntry {
  id: string;
  school: string;
  degree: string;
  period: string;
  location: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  tools: string[];
}

export interface ToolkitItem {
  id: string;
  name: string;
  category: string;
  description: string;
  symbol:
    | 'python'
    | 'pandas'
    | 'sql'
    | 'sklearn'
    | 'powerbi'
    | 'matplotlib'
    | 'chartjs'
    | 'tailwind'
    | 'git';
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: 'Data & Analytics' | 'Machine Learning' | 'BI & Dashboards';
  year: string;
  summary: string;
  description: string;
  approach: string;
  files: string[];
  image: string;
  tools: string[];
  githubUrl: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  details: string;
  image: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Abdelrahman Mostafa',
    firstName: 'Abdelrahman',
    brand: 'abdelrahman',
    role: 'Data Analyst & Machine Learning Engineer',
    location: 'Alexandria, Egypt',
    available: true,
    portrait: '/images/profile.webp',
    intro:
      'Data Analyst and Machine Learning Engineer based in Alexandria, Egypt. I work end-to-end — from auditing and cleaning raw data to building clustering and predictive models, dashboards, and executive decks.',
    about:
      "I'm a Data Analyst and Machine Learning Engineer. I work end-to-end: auditing and cleaning data, exploring it with Python, building predictive and clustering models, and presenting results in dashboards and executive decks.",
    aboutMore:
      'I completed intensive training in AI Engineering, Huawei HCIA-AI and Web Design — combining analytical rigor, machine learning, and clean web presentation to turn complex datasets into clear business decisions.',
    email: 'abdelrahmanfrrg@gmail.com',
    github: 'https://github.com/AbdelrahmanGPT77',
    linkedin: 'https://www.linkedin.com/in/abdelrahman-mostafa-ml',
  },
  pages: {
    heroGreeting: 'Hi, I’m',
    heroLineOne: 'Data Analyst &',
    heroLineTwo: 'ML Engineer.',
    heroEyebrow: 'DATA ANALYSIS · MACHINE LEARNING · AI',
    aboutTitle: 'End-to-end data & ML.',
    aboutHeadline: 'From raw data\nto executive decisions.',
    educationTitle: 'Training & credentials.',
    educationDescription:
      'Intensive technical programs completed across AI engineering, Huawei HCIA-AI, and web design.',
    skillsTitle: 'One pipeline.\nMultiple disciplines.',
    frameworksTitle: 'My everyday toolkit.',
    frameworksDescription:
      'The languages, analytical libraries, ML frameworks, and BI tools I use to explore data, train models, and ship dashboards.',
    projectsTitle: 'Things I’ve worked on.',
    projectsDescription:
      'Data audits, e-commerce ecosystem analysis, customer segmentation, and executive BI dashboards.',
    contactTitle: 'Have an idea?\nLet’s make it real.',
    contactDescription:
      'Have a dataset to audit, an analytics problem, or a machine learning project in mind? Let’s connect.',
    footerNote: 'Analytical by nature. Building with intention.',
    signatureText: 'Abdelrahman',
  },
  card: {
    heading: 'DATA & AI',
    roleText: 'DATA ANALYST · ML ENGINEER',
    mark: '✳',
    titleLineOne: 'DATA & ML',
    titleLineTwo: 'ENGINEER',
    editionLabel: 'BASED IN',
    editionYear: 'EGY',
    photoCaption: 'FROM RAW DATA TO CLEAR INSIGHTS.',
    displayName: 'Abdelrahman Mostafa',
    identifier: '01 / EGY',
    footerLineOne: 'FROM DATA AUDITS TO MODELS.',
    footerLineTwo: 'POWERED BY PYTHON & ML.',
    strapText: 'DATA ANALYSIS · MACHINE LEARNING · AI',
    brandText: 'ABDELRAHMAN',
    accentColor: '#6c9df5',
    paperColor: '#e6e5d9',
    dragHint: 'Drag the ID card and let it swing.',
    keyboardHint: 'Use arrow keys to move. Home to reset.',
    resetLabel: 'Reset ID card position',
  },
  copy: {
    navHome: 'Home',
    navAbout: 'About',
    navEducation: 'Training',
    navCertificates: 'Certificates',
    navProjects: 'Projects',
    navContact: 'Contact',
    heroExplore: 'Explore my work',
    heroContact: 'Let’s talk',
    findMe: 'FIND ME ON',
    scrollLabel: 'SCROLL TO EXPLORE',
    heroLocationLabel: 'BASED IN',
    aboutEyebrow: 'THE PERSON BEHIND THE DATA',
    aboutSmallGreeting: 'A little about me',
    aboutMeet: 'Nice to meet you',
    aboutLearning: 'Data Analyst & Machine Learning Engineer',
    aboutToolkit: 'A look at my skills',
    educationEyebrow: 'CERTIFIED TRAINING PROGRAMS',
    skillsEyebrow: 'WHAT I BRING TO THE TABLE',
    skillsDescription:
      'Working end-to-end across data quality audits, exploratory Python analysis, unsupervised and predictive machine learning, and executive BI reporting.',
    frameworksEyebrow: 'TOOLS I BUILD AND ANALYZE WITH',
    projectsEyebrow: 'ANALYTICS, ML & BI DASHBOARDS',
    filterAll: 'All projects',
    filterAnalytics: 'Data & Analytics',
    filterML: 'Machine Learning',
    filterBI: 'BI & Dashboards',
    projectsFootnote: 'Good analysis starts with the right questions.',
    projectsConversation: 'Let’s start one',
    contactEyebrow: 'LET’S BUILD SOMETHING USEFUL',
    contactAvailable: 'Open to opportunities and collaborations',
    contactBusy: 'Currently focused on ongoing projects',
    contactFormIntro: 'Tell me a little about your project or dataset.',
    contactName: 'Your name',
    contactNamePlaceholder: 'How should I call you?',
    contactEmail: 'Email address',
    contactEmailPlaceholder: 'hello@example.com',
    contactMessage: 'Your message',
    contactMessagePlaceholder: 'Tell me about your data or ML project...',
    contactPrivacy: 'Opens your email client addressed to abdelrahmanfrrg@gmail.com.',
    contactSubmit: 'Send via email',
    contactSending: 'Preparing...',
    contactSuccessEyebrow: 'IT STARTS WITH A HELLO',
    contactSuccessTitle: 'Your email is ready.',
    contactSuccessBody:
      'Your email app should open with your message prepared for abdelrahmanfrrg@gmail.com.',
    contactAnother: 'Write another message',
    footerSignoff: 'ANALYTICAL BY NATURE.\nALWAYS BUILDING.',
    footerCredit: 'Alexandria, Egypt',
    footerGitHub: 'GitHub Profile',
    loadingCaption: 'A LITTLE PATIENCE. GOOD THINGS ARE COMING.',
    projectBack: 'Back to selected work',
    projectIdea: 'THE OVERVIEW',
    projectIdeaTitle: 'Audited carefully.\nTranslated into clear action.',
    projectApproach: 'Artifacts & Approach',
    projectUpNext: 'UP NEXT',
    projectView: 'VIEW PROJECT',
    projectEmpty: 'No projects in this category yet.',
    projectDiscipline: 'THE DISCIPLINE',
    projectToolkit: 'THE TOOLKIT',
    projectFiles: 'PROJECT FILES',
    projectVisit: 'View Code on GitHub',
  },
  education: [
    {
      id: 'hcia-ai',
      school: 'Huawei ICT Academy',
      degree: 'HCIA-AI V4.0 Course',
      period: 'Issued 2026-10-08',
      location: 'Huawei ICT Academy',
      description:
        'Completed the HCIA-AI V4.0 Course covering artificial intelligence fundamentals, machine learning workflows, deep learning concepts, and applied AI frameworks.',
    },
    {
      id: 'web-design-nti',
      school: 'ITIDA & NTI (National Telecommunication Institute)',
      degree: 'Web Designer (Summer Training) · 120 Hours · Score 94.5%',
      period: '30 Aug — 24 Sep 2026',
      location: '90 Technical Hours · 30 Freelancing Hours',
      description:
        'Completed the intensive Web Designer summer training program (120 hours total) with a score of 94.5%, building responsive front-end interfaces and interactive web deliverables.',
    },
    {
      id: 'ai-eng-arabian',
      school: 'Arabian Academy',
      degree: 'AI Engineering Course · 120 Hours · Final Grade A+',
      period: 'Jul — Sep 2026',
      location: 'Alexandria, Egypt',
      description:
        'Completed the 120-hour AI Engineering training program with Final Grade A+, focusing on Python data analysis, feature engineering, clustering, and predictive modeling.',
    },
  ] as EducationEntry[],
  skills: [
    {
      id: 'data-analysis',
      title: 'Data Analysis',
      description:
        'End-to-end exploratory data analysis, schema verification, referential-integrity validation, and data quality audits that surface reliable insights.',
      tools: [
        'Python',
        'Pandas',
        'NumPy',
        'SQL',
        'EDA',
        'Data Cleaning',
        'Data Quality Audits',
      ],
    },
    {
      id: 'machine-learning',
      title: 'Machine Learning',
      description:
        'Building supervised and unsupervised models — from feature engineering and scaling to K-Means clustering, PCA dimensionality reduction, RFM segmentation, and model evaluation.',
      tools: [
        'Scikit-learn',
        'K-Means',
        'PCA',
        'RFM Segmentation',
        'Feature Engineering',
        'Model Evaluation',
      ],
    },
    {
      id: 'data-visualization',
      title: 'Data Visualization',
      description:
        'Translating complex analytical findings into clear charts, executive decks, and interactive business intelligence dashboards.',
      tools: ['Matplotlib', 'Seaborn', 'Power BI', 'Chart.js', 'Dashboards'],
    },
    {
      id: 'web',
      title: 'Web',
      description:
        'Designing and building clean, responsive web interfaces and browser-based executive dashboards.',
      tools: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
    },
    {
      id: 'tools',
      title: 'Tools',
      description:
        'Reproducible analytical notebooks, version control workflows, and clean project documentation.',
      tools: ['Jupyter Notebook', 'Git', 'GitHub'],
    },
  ] as SkillGroup[],
  frameworks: [
    {
      id: 'python',
      name: 'Python',
      category: 'CORE LANGUAGE',
      description:
        'Primary language for end-to-end data cleaning, exploratory analysis, automation scripts, and machine learning pipelines.',
      symbol: 'python',
    },
    {
      id: 'pandas',
      name: 'Pandas & NumPy',
      category: 'DATA WRANGLING',
      description:
        'Relational merges, data-quality audits, RFM aggregations, and vectorized numerical preprocessing on large multi-table datasets.',
      symbol: 'pandas',
    },
    {
      id: 'sql',
      name: 'SQL',
      category: 'RELATIONAL DATA',
      description:
        'Querying, joining, and auditing relational schemas to validate referential integrity and extract business metrics.',
      symbol: 'sql',
    },
    {
      id: 'sklearn',
      name: 'Scikit-learn',
      category: 'MACHINE LEARNING',
      description:
        'Feature scaling, PCA, K-Means clustering, Elbow & Silhouette evaluation, and predictive modeling workflows.',
      symbol: 'sklearn',
    },
    {
      id: 'powerbi',
      name: 'Power BI',
      category: 'BUSINESS INTELLIGENCE',
      description:
        'Designing executive KPI scorecards and interactive multi-dimensional dashboards for retail and operations teams.',
      symbol: 'powerbi',
    },
    {
      id: 'matplotlib',
      name: 'Matplotlib & Seaborn',
      category: 'VISUALIZATION',
      description:
        'Publication-ready statistical plots, distribution diagnostics, cluster visualizations, and correlation heatmaps.',
      symbol: 'matplotlib',
    },
    {
      id: 'chartjs',
      name: 'Chart.js',
      category: 'WEB ANALYTICS',
      description:
        'Embedding responsive, interactive canvas charts directly inside custom web-based BI dashboards.',
      symbol: 'chartjs',
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      category: 'WEB STYLING',
      description:
        'Rapidly building structured, responsive web dashboards and clean presentation interfaces.',
      symbol: 'tailwind',
    },
    {
      id: 'git',
      name: 'Jupyter, Git & GitHub',
      category: 'WORKFLOW & VERSIONING',
      description:
        'Documenting reproducible experiments in Jupyter Notebooks and managing project history on GitHub.',
      symbol: 'git',
    },
  ] as ToolkitItem[],
  certificates: [
    {
      id: 'arabian-academy-ai',
      title: 'AI Engineering Course',
      issuer: 'Arabian Academy',
      year: 'Jul–Sep 2026',
      category: 'AI ENGINEERING · GRADE A+',
      details: '120 Hours · Final Grade A+',
      image: '/images/cert-ai-eng.webp',
      description:
        'Completed the 120-hour AI Engineering training program at Arabian Academy (July–September 2026) with a Final Grade of A+.',
    },
    {
      id: 'huawei-hcia-ai',
      title: 'HCIA-AI V4.0 Course',
      issuer: 'Huawei ICT Academy',
      year: '2026-10-08',
      category: 'HUAWEI ICT ACADEMY',
      details: 'Issued 2026-10-08',
      image: '/images/cert-hcia-ai.webp',
      description:
        'Successfully completed the study and exam for the Huawei ICT Academy HCIA-AI V4.0 Course, issued on 2026-10-08.',
    },
    {
      id: 'itida-nti-web-design',
      title: 'Web Designer (Summer Training)',
      issuer: 'ITIDA & NTI',
      year: 'Aug–Sep 2026',
      category: 'WEB DESIGN · SCORE 94.5%',
      details: '30 Aug – 24 Sep 2026 · 120 Hours · Score 94.5%',
      image: '/images/cert-web-design.webp',
      description:
        'Completed the ITIDA & NTI Web Designer summer training program (30 August to 24 September 2026, 120 hours) with a score of 94.5%.',
    },
  ] as CertificateItem[],
  projects: [
    {
      id: 'olist-ecommerce',
      slug: 'olist-ecommerce-ecosystem',
      title: 'Olist E-commerce Ecosystem',
      category: 'Data & Analytics',
      year: '2026',
      summary:
        "Full analysis of Brazil's Olist marketplace: orders, delivery performance (91.9% on-time), payments, sellers, and geographic concentration, plus K-Means & PCA customer segmentation and an executive strategy presentation.",
      description:
        "Comprehensive end-to-end marketplace analysis of Brazil's Olist e-commerce ecosystem across orders, logistics, payment behavior, seller distribution, and regional concentration. Quantified delivery reliability at 91.9% on-time performance, uncovered geographic bottlenecks, and applied K-Means clustering with PCA dimensionality reduction to profile distinct customer segments.",
      approach:
        'Delivered as a reproducible analytical notebook (Olist_E-commerce_Ecosystem_project.ipynb) paired with an executive strategy presentation (Olist_Strategic_Analysis_ppw.pptx) translating model segments and logistics metrics into operational recommendations.',
      files: [
        'Olist_E-commerce_Ecosystem_project.ipynb',
        'Olist_Strategic_Analysis_ppw.pptx',
      ],
      image: '/src/assets/images/project_olist_analytics_1796421700594.jpg',
      tools: ['Python', 'Pandas', 'K-Means', 'PCA', 'Data Analysis'],
      githubUrl: 'https://github.com/AbdelrahmanGPT77',
    },
    {
      id: 'cottonil-retail',
      slug: 'cottonil-retail-supply-chain',
      title: 'Cottonil Retail & Supply Chain Analytics',
      category: 'Data & Analytics',
      year: '2026',
      summary:
        'End-to-end analysis for an Egyptian cotton apparel retailer: schema review, referential-integrity and data-quality audit, then retail and supply-chain insights.',
      description:
        'Structured analytical engagement for an Egyptian cotton apparel retailer beginning with a rigorous relational schema review, primary/foreign key referential-integrity verification, and data-quality audit before extracting actionable retail sales and supply-chain insights.',
      approach:
        'Implemented in cottonil_retail_analytics_EN.ipynb with explicit data-audit checks, anomaly detection, and cleaned analytical views supporting inventory and supply-chain decision-making.',
      files: ['cottonil_retail_analytics_EN.ipynb'],
      image: '/src/assets/images/project_cottonil_supply_1796421699314.jpg',
      tools: ['Python', 'Pandas', 'Data Audit', 'Supply Chain'],
      githubUrl: 'https://github.com/AbdelrahmanGPT77',
    },
    {
      id: 'leomoda-bi',
      slug: 'leo-moda-el-sharnouby-bi-dashboard',
      title: 'LEO MODA & El-Sharnouby Executive BI Dashboard',
      category: 'BI & Dashboards',
      year: '2026',
      summary:
        'Analysis of inventory, marketing and production orders, delivered as an interactive executive dashboard with business-impact recommendations.',
      description:
        'Combined operational data analysis across inventory levels, marketing campaign performance, and production orders, culminating in an interactive browser-based executive BI dashboard engineered for rapid leadership decision-making.',
      approach:
        'Data preprocessing and business-impact analysis performed in el_sharnoupy_.ipynb and deployed into a responsive interactive Chart.js & Tailwind CSS executive dashboard (index.html).',
      files: ['el_sharnoupy_.ipynb', 'index.html'],
      image: '/src/assets/images/project_leomoda_bi_1796421700322.jpg',
      tools: ['Python', 'Chart.js', 'Tailwind CSS', 'BI'],
      githubUrl: 'https://github.com/AbdelrahmanGPT77',
    },
    {
      id: 'rfm-segmentation',
      slug: 'customer-segmentation-rfm-kmeans',
      title: 'Customer Segmentation (RFM + K-Means)',
      category: 'Machine Learning',
      year: '2026',
      summary:
        'Built an RFM table, scaled the features, and selected the optimal K using the Elbow and Silhouette methods.',
      description:
        'Unsupervised machine learning segmentation pipeline constructing Recency, Frequency, and Monetary (RFM) customer profiles, standardizing feature distributions, and rigorously validating optimal cluster count K via both the Elbow method (inertia) and Silhouette score.',
      approach:
        'Built and documented in AI_ENG_Project.ipynb with Scikit-learn clustering diagnostics and segment-level business profiling.',
      files: ['AI_ENG_Project.ipynb'],
      image: '/src/assets/images/project_rfm_clustering_1796421701606.jpg',
      tools: ['RFM', 'K-Means', 'Scikit-learn'],
      githubUrl: 'https://github.com/AbdelrahmanGPT77',
    },
  ] as ProjectItem[],
};
