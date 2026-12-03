// Central content file. Edit here to update the whole site.
// Source of truth: resume + links file. Nothing in this file is invented.

export const profile = {
  name: 'Masudur Rahman',
  headline: 'Data Science | Machine Learning | Data Analytics',
  location: 'Dhaka, Bangladesh',
  email: 'masudaucb1303@gmail.com',
  phone: '+880 1824-696343',
  phoneHref: 'tel:+8801824696343',
  github: 'https://github.com/masudrr72',
  linkedin: 'https://www.linkedin.com/in/masudur-rahman-4b91a3327',
  resume: '/Masudur_Rahman_Resume.pdf',
  photo: '/masudur.webp',
  photoSmall: '/masudur-sm.webp',
  intro:
    'Recent graduate building end-to-end data and machine learning projects, from SQL extraction and validation to XGBoost models, dashboards and Dockerized APIs. Largely self-taught, and learning by shipping real projects.',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const about = [
  'My degree is in Applied Nutrition and Food Technology, not computer science. Along the way I became drawn to data: how a messy table of records can be cleaned, questioned and turned into a decision.',
  'I taught myself Python and SQL, then moved through exploratory analysis, feature engineering and predictive modeling. I completed the AI & Machine Learning program at Apna College, and kept learning by building complete projects instead of isolated exercises.',
  'Each project taught me something I could not get from a tutorial: validating a schema, tracking experiments, containerizing a service, wiring up CI/CD. I am now looking to apply these skills to real problems, including telco data, inside a cross-functional team.',
]

export const aboutFacts = [
  { icon: 'GraduationCap', label: 'Background', value: 'BSc, Applied Nutrition & Food Technology (2026)' },
  { icon: 'Route', label: 'Direction', value: 'Data Science, ML & Data Analytics' },
  { icon: 'MapPin', label: 'Based in', value: 'Dhaka, Bangladesh' },
  { icon: 'Languages', label: 'Communication', value: 'Spoken and written English' },
]

export const skillGroups = [
  {
    icon: 'Code2',
    title: 'Programming & Databases',
    items: ['Python', 'Pandas', 'NumPy', 'Regex', 'SQL', 'PostgreSQL', 'MySQL', 'Joins', 'CTEs', 'Window Functions', 'Subqueries', 'MongoDB'],
  },
  {
    icon: 'BarChart3',
    title: 'Data Analytics & Visualization',
    items: ['EDA', 'Data Cleaning & Validation', 'Anomaly Detection', 'Power BI', 'Microsoft Excel', 'Streamlit', 'Matplotlib', 'Seaborn'],
  },
  {
    icon: 'BrainCircuit',
    title: 'Machine Learning',
    items: ['Scikit-learn', 'XGBoost', 'Feature Engineering', 'Predictive Modeling', 'Class Imbalance Handling', 'Model Evaluation'],
  },
  {
    icon: 'Container',
    title: 'MLOps, Backend & Deployment',
    items: ['FastAPI', 'Docker', 'GitHub Actions (CI/CD)', 'Git/GitHub', 'MLflow', 'Render', 'Azure Web App', 'Azure Blob Storage'],
  },
  {
    icon: 'Sparkles',
    title: 'Currently Exploring',
    note: 'Learning in progress',
    items: ['Deep Learning (ANN/CNN basics)', 'LLM concepts', 'RAG concepts'],
  },
  {
    icon: 'Handshake',
    title: 'Core Competencies',
    items: ['Problem Solving', 'Analytical Thinking', 'Root-Cause Analysis', 'Cross-Functional Collaboration', 'Spoken & Written English'],
  },
]

export const projects = [
  {
    slug: 'telco-churn',
    icon: 'RadioTower',
    accent: 'from-cyan-400/30 to-indigo-500/20',
    title: 'Telco Customer Churn Prediction',
    subtitle: 'End-to-End ML and Analytics System',
    summary:
      'A churn-risk system for telecom customers that runs from SQL extraction to a deployed prediction API and dashboard.',
    problem:
      'Telecom operators need to identify customers at risk of churn. Static CSV exports make that workflow hard to repeat and hard to trust.',
    approach: [
      'Extracted, joined and preprocessed multi-table customer records with SQL queries instead of static CSV imports.',
      'Built ingestion, schema validation, feature engineering and XGBoost training pipelines.',
      'Stored the trained model in a MongoDB GridFS registry.',
      'Deployed a FastAPI prediction service and a Streamlit dashboard for real-time churn risk scoring.',
    ],
    outcomes: [
      'Working end-to-end pipeline: data in MongoDB Atlas, model registry, API and dashboard.',
      'Containerized with Docker and automated through GitHub Actions.',
    ],
    tech: ['Python', 'SQL', 'Scikit-learn', 'XGBoost', 'MongoDB Atlas', 'FastAPI', 'Docker', 'Render', 'GitHub Actions', 'Streamlit'],
    github: 'https://github.com/masudrr72/Telco-Customer-Churn-Prediction',
    demo: null,
    pipeline: ['SQL', 'Validate', 'Features', 'XGBoost', 'API'],
  },
  {
    slug: 'healthcare-claims-audit',
    icon: 'ShieldCheck',
    accent: 'from-emerald-400/25 to-cyan-500/20',
    title: 'Healthcare Claims Data Quality & Revenue Reconciliation Audit System',
    subtitle: 'SQL data quality and anomaly detection',
    summary:
      'A SQL-first audit system that finds billing errors in a large multi-table healthcare dataset and surfaces them for review.',
    problem:
      'Billing errors such as duplicate charges and invalid codes are easy to miss in large claims data, and need to be detected and reconciled reliably.',
    approach: [
      'Generated a multi-table healthcare dataset (250,000+ records) and injected 70 controlled billing anomalies with audit logs for validation.',
      'Designed a 3-layer PostgreSQL database (Supabase).',
      'Used CTEs, window functions and Regex to detect duplicate charges, invalid codes and other injected errors.',
      'Presented flagged discrepancies in a Streamlit dashboard with summary metrics for review and reconciliation.',
    ],
    outcomes: [
      'Detected all 70 injected errors (100% recall) against the audit log.',
      'Dataset of 250,000+ records across multiple tables.',
    ],
    tech: ['Python', 'PostgreSQL (Supabase)', 'SQL', 'Regex', 'Synthea', 'Streamlit'],
    github: 'https://github.com/masudrr72/Healthcare-Claims-Data-Quality-Revenue-Reconciliation-Audit-System',
    demo: null,
    pipeline: ['Generate', 'Inject', 'Detect', 'Reconcile', 'Dashboard'],
  },
  {
    slug: 'vehicle-insurance-mlops',
    icon: 'Car',
    accent: 'from-indigo-400/30 to-sky-500/20',
    title: 'Vehicle Insurance Prediction',
    subtitle: 'End-to-End Azure MLOps Pipeline',
    summary:
      'A cross-sell propensity model with automated validation, experiment tracking and a CI/CD deployment to Azure.',
    problem:
      'Predict which customers are likely to be interested in a cross-sell offer, and ship the model as a repeatable, deployable service.',
    approach: [
      'Built an XGBoost pipeline with automated data validation and feature engineering.',
      'Tracked experiments with MLflow and Azure Blob Storage.',
      'Containerized the FastAPI service with Docker.',
      'Deployed to Azure Web Apps through GitHub Actions CI/CD.',
    ],
    outcomes: [
      'Fully automated path from commit to deployed Azure Web App.',
      'Reproducible experiment tracking with MLflow.',
    ],
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'MLflow', 'FastAPI', 'Docker', 'Azure Web App', 'Azure Blob Storage', 'GitHub Actions'],
    github: 'https://github.com/masudrr72/Vehicle-Insurance-Domain-MLops',
    demo: null,
    pipeline: ['Validate', 'Train', 'Track', 'Docker', 'Azure'],
  },
]

export const journey = [
  { icon: 'BookOpen', title: 'Independent study', text: 'Python, SQL, data analysis and machine learning, learned step by step on my own, alongside the AI & ML program at Apna College.' },
  { icon: 'Hammer', title: 'Learning by building', text: 'I build complete projects to understand concepts: pipelines, models, dashboards and deployments, not isolated notebooks.' },
  { icon: 'Compass', title: 'Exploring the unfamiliar', text: 'MLflow, Docker, Azure and CI/CD were new to me. I picked each one up by using it in a real project.' },
  { icon: 'Bug', title: 'Debugging as teacher', text: 'Failed builds, schema errors and deployment issues taught me more than any tutorial. Root-cause analysis is a habit now.' },
  { icon: 'TrendingUp', title: 'Still improving', text: 'Currently exploring deep learning (ANN/CNN basics) and LLM and RAG concepts.' },
]

export const education = [
  {
    degree: 'BSc in Applied Nutrition and Food Technology',
    place: 'Islamic University, Bangladesh',
    date: '2026',
    detail: 'CGPA: 3.47 / 4.00',
  },
  {
    degree: 'AI & Machine Learning Program',
    place: 'Apna College',
    date: '2026',
    detail: 'Credential ID: 6a3a2a84c491ec777308c968',
  },
  { degree: 'HSC (Science)', place: '', date: '2020', detail: 'GPA 5.00' },
  { degree: 'SSC (Science)', place: '', date: '2018', detail: 'GPA 5.00' },
]

export const experience = [
  {
    role: 'Independent Academic Tutor',
    org: 'Physics and Higher Mathematics | English-Medium SSC and Bangla-Medium HSC',
    text: 'Explained quantitative concepts to varied learners while balancing studies.',
  },
  {
    role: 'Academic Presentations',
    org: 'Undergraduate studies',
    text: 'Delivered undergraduate presentations turning technical research into clear slides.',
  },
  {
    role: 'Event Hosting',
    org: 'School years',
    text: 'Hosted English cultural programs three times.',
  },
]
