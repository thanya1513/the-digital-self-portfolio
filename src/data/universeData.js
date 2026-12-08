export const PROFILE = {
  brandTitle: 'THE DIGITAL SELF',
  brandSubtitle: 'An AI Engineer Universe',
  name: 'THANYA S',
  displayName: 'Thanya S',
  initials: 'TS',
  roleLine: 'AI FULL STACK ENGINEER | PYTHON DEVELOPER',
  headline: 'Building Intelligence. Engineering Possibilities.',
  heroDescription:
    'I enjoy building intelligent applications, exploring AI technologies, and turning complex ideas into practical solutions.',
  resumeSummary:
    'Computer Science Engineering graduate (B.E., 2026) with hands-on industry experience in developing end-to-end AI-powered applications. Currently working as an AI Full Stack Software Trainee at Walkin Software Bharat Pvt. Ltd., building solutions involving AI Mock Interviews, MCQ Generation and chatbot integration. Skilled in Python, Django REST Framework, React.js, SQL and LLM integration, with a strong interest in developing intelligent and scalable software solutions.',
  location: 'Bangalore, Karnataka',
  phone: '+91 8431066090',
  email: 'thanyashrinivasa1315@gmail.com',
  githubUrl: 'https://github.com/thanya1513',
  linkedinUrl: 'https://www.linkedin.com/in/thanya1315',
  closingStatement:
    "Every great innovation begins with a connection. Let's build something meaningful.",
};

export const AVATAR_STATES = {
  entrance: {
    image: '/ai-hero-portrait.jpg',
    label: 'Digital Twin • Online',
    caption: 'AI Full Stack Software Trainee @ Walkin Software',
  },
  coding: {
    image: '/ai-coding.jpg',
    label: 'Engineering Mode',
    caption: 'Python, Django REST, React.js & LLM APIs',
  },
  ideation: {
    image: '/ai-ideation.jpg',
    label: 'AI Research & Design',
    caption: 'Machine Learning, NLP & AI Workflows',
  },
  present: {
    image: '/ai-present.jpg',
    label: 'Build • Innovate • Transform',
    caption: 'Project Exhibition & Architecture',
  },
  focus: {
    image: '/ai-focus.jpg',
    label: 'Deep-Focus Flow',
    caption: 'Continuous Technical Growth',
  },
};

export const IDENTITY_PANELS = [
  {
    id: 'intro',
    code: 'ID // 01',
    title: 'Professional Introduction',
    body: PROFILE.resumeSummary,
  },
  {
    id: 'education',
    code: 'ID // 02',
    title: 'Education Snapshot',
    body: 'Bachelor of Engineering (B.E.) in Computer Science at Maharaja Institute Of Technology – Mysuru (Visvesvaraya Technological University), Dec 2022 – May 2026 • CGPA: 8.8. Prior distinction in PUC (89.67%) and SSLC (93.17%).',
  },
  {
    id: 'interests',
    code: 'ID // 03',
    title: 'Technical Interests',
    tags: [
      'LLM Integration & AI Chatbots',
      'AI Mock Interviews & MCQ Generation',
      'Machine Learning, Deep Learning (CNN) & NLP',
      'Full-Stack Web Engineering (Django REST Framework & React.js)',
    ],
  },
  {
    id: 'direction',
    code: 'ID // 04',
    title: 'Career Direction & Strengths',
    body: 'Currently building AI-powered applications at Walkin Software Bharat Pvt. Ltd. involving AI Mock Interviews, MCQ Generation, and chatbot integration. Core strengths: Problem-Solving, Team Collaboration (Hackverse 2025 Volunteer Coordinator for 200+ participants), Time Management, and Adaptability.',
  },
];

export const TECH_CORE_CATEGORIES = [
  {
    id: 'programming',
    code: 'CORE // 01',
    title: 'Languages, Databases & Data Analytics',
    accent: '#2563EB',
    orbitRadius: 2.2,
    skills: ['Python', 'JavaScript', 'SQL', 'PostgreSQL', 'MySQL', 'NumPy', 'Pandas', 'Matplotlib', 'Power BI', 'Excel'],
    detailSummary:
      'Foundation across core programming, relational databases (PostgreSQL, MySQL), and data analysis & visualization workflows.',
    appliedIn: 'Walkin Software Bharat Pvt. Ltd., InterviewsMitra, IBM & Deloitte Certifications',
  },
  {
    id: 'ai-ml',
    code: 'CORE // 02',
    title: 'AI, Machine Learning & LLM Engineering',
    accent: '#8B5CF6',
    orbitRadius: 2.7,
    skills: ['Machine Learning', 'NLP', 'LLM Integration', 'AI Chatbots', 'Prompt Engineering', 'MCQ Generation'],
    detailSummary:
      'Applied Machine Learning, NLP, LLM APIs, prompt engineering, chatbot integration, AI Mock Interviews, MCQ Generation, and CNN computer vision (~93% landmark validation accuracy).',
    appliedIn: 'Walkin Software Bharat Pvt. Ltd., InterviewsMitra, Landmark Recognition CNN, IBM AI',
  },
  {
    id: 'backend',
    code: 'CORE // 03',
    title: 'Backend & API Engineering',
    accent: '#38BDF8',
    orbitRadius: 3.1,
    skills: ['Django', 'Django REST Framework', 'REST APIs'],
    detailSummary:
      'Architected backend business logic, RESTful API endpoints, relational database operations, and AI model evaluation & integration pipelines.',
    appliedIn: 'Walkin Software Bharat Pvt. Ltd., InterviewsMitra, Besant Technologies Internship',
  },
  {
    id: 'frontend',
    code: 'CORE // 04',
    title: 'Frontend & Tools / Version Control',
    accent: '#60A5FA',
    orbitRadius: 3.5,
    skills: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Git', 'GitLab', 'VS Code'],
    detailSummary:
      'Built reusable React.js components, separate Admin & User portals, and responsive interfaces managed with Git and GitLab workflows.',
    appliedIn: 'Walkin Software Bharat Pvt. Ltd., InterviewsMitra Admin & User Portals, Besant Technologies',
  },
  {
    id: 'soft',
    code: 'CORE // 05',
    title: 'Soft Skills & Leadership Craft',
    accent: '#A78BFA',
    orbitRadius: 3.9,
    skills: ['Problem-Solving', 'Team Collaboration', 'Time Management', 'Adaptability'],
    detailSummary:
      'Collaborated on end-to-end AI product engineering and coordinated national-level hackathon logistics & mentoring for 200+ participants at Hackverse 2025.',
    appliedIn: 'Walkin Software Bharat Team Delivery, Hackverse 2025 Coordinator, Academic Excellence (8.5+ CGPA)',
  },
];

export const PROJECTS = [
  {
    id: 'interviewsmitra',
    code: 'EXP // 01',
    title: 'InterviewsMitra – AI-Powered Interview Platform',
    subtitle: 'Python, Django REST Framework, React.js, LLM APIs',
    badge: 'Admin & User Portals • LLM',
    image: '/project-mock-interview.jpg',
    imageAlt: 'Holographic AI interview glassmorphism UI with glowing voice waveforms, microphone core, and sentiment analysis rings',
    overview:
      'Architected and developed a full-stack AI-powered interview platform featuring separate Admin and User portals, integrating frontend interfaces, backend services, REST APIs, relational databases, and AI-powered Mock Interview and MCQ Generation modules.',
    problem:
      'Candidates and hiring teams need an integrated platform supporting both role-based Admin/User workflows and automated AI Mock Interviews alongside dynamic MCQ assessments.',
    solution:
      'Engineered Admin and User portals using React.js, Django REST Framework, PostgreSQL, MySQL, and LLM APIs with automated question generation, interview workflows, and assessment functionality.',
    architecture:
      'React.js (Admin & User Portals) <-> Django REST Framework REST APIs <-> PostgreSQL / MySQL <-> LLM APIs (Mock Interview & MCQ Generation Modules).',
    stack: ['Python', 'Django REST Framework', 'React.js', 'JavaScript', 'PostgreSQL', 'MySQL', 'LLM APIs', 'Git'],
    contribution:
      'Architected separate Admin and User portals, engineered AI-powered Mock Interview and MCQ Generation modules with automated question generation and assessment functionality, and integrated LLM APIs with application-level data handling, testing, and debugging.',
    outcomes:
      'Delivered complete full-stack interview and MCQ generation workflows combining relational database operations, REST APIs, and validated LLM services.',
    githubUrl: 'https://github.com/thanya1513/ai-mock-interview',
    liveUrl: null,
  },
  {
    id: 'landmark-recognition',
    code: 'EXP // 02',
    title: 'Landmark and Tourist Place Recognition',
    subtitle: 'Deep Learning, Flask Web App',
    badge: '~93% Validation Accuracy',
    image: '/project-landmark.jpg',
    imageAlt: '3D holographic architectural landmark monument scanned by computer-vision bounding wireframes and map pins',
    overview:
      'Developed a CNN-based Landmark Recognition system achieving ~93% validation accuracy and deployed it as a Flask web application with real-time landmark detection, Google Maps integration, multilingual translation, and text-to-speech accessibility features.',
    problem:
      'Visitors exploring landmarks and heritage destinations often lack instant visual identification, geolocation context, and accessible multilingual audio descriptions.',
    solution:
      'Trained a Convolutional Neural Network (CNN) for landmark classification (~93% validation accuracy) and wrapped it inside an interactive Flask web application with Google Maps, translation, and text-to-speech.',
    architecture:
      'Image Input -> CNN Feature Extraction & Classification (~93% val accuracy) -> Flask Web Application -> Google Maps Integration + Multilingual Translation + Text-to-Speech Output.',
    stack: ['Python', 'Deep Learning (CNN)', 'Flask', 'Google Maps', 'Multilingual Translation', 'Text-to-Speech'],
    contribution:
      'Developed the CNN recognition pipeline achieving ~93% validation accuracy and built the Flask web deployment integrating real-time detection, Google Maps, multilingual translation, and text-to-speech accessibility.',
    outcomes:
      'Achieved ~93% validation accuracy on landmark recognition and delivered an accessible real-time web experience.',
    githubUrl: 'https://github.com/thanya1513/landmark-recognition',
    liveUrl: null,
  },
  {
    id: 'mood-analyzer',
    code: 'EXP // 03',
    title: 'Mental Health Mood Analyzer (BERT NLP)',
    subtitle: 'Python, PyTorch, Hugging Face BERT, Streamlit',
    badge: 'Transformer NLP App',
    image: '/project-mood-analyzer.jpg',
    imageAlt: 'Holographic AI neural orb flanked by NLP sentiment attention waves, confidence bars, and mood trend curves',
    overview:
      'Fine-tuned a Hugging Face bert-base-uncased transformer classifier (Positive, Neutral, Negative) using PyTorch and deployed it as an interactive Streamlit application with confidence bar visualizations, CSV journal logging, and Altair mood trend tracking over time.',
    problem:
      'Individuals journaling daily thoughts benefit from automated sentiment detection and longitudinal mood trend tracking rather than unstructured static notes.',
    solution:
      'Trained a 3-class BertForSequenceClassification pipeline with BertTokenizerFast and wrapped inference in Streamlit with real-time probability breakdowns, timestamped CSV history, and Altair trend charts.',
    architecture:
      'Journal Entry Input -> BertTokenizerFast + Fine-Tuned BERT Classifier (3-Class Sequence Classification) -> Confidence Distribution & Mood Score Mapping -> Streamlit UI + CSV Log + Altair Time-Series Chart.',
    stack: ['Python', 'Hugging Face BERT', 'PyTorch', 'Transformers', 'Streamlit', 'Pandas', 'Scikit-learn', 'Altair'],
    contribution:
      'Implemented the BERT fine-tuning script (train_bert_mood.py) using Hugging Face Trainer and built the end-to-end Streamlit inference, CSV persistence, and Altair trend visualization dashboard.',
    outcomes:
      'Deployed a real-time 3-class NLP mood classification workflow outputting confidence scores and time-series mood history.',
    githubUrl: 'https://github.com/thanya1513/mental-health-analyzer',
    liveUrl: null,
  },
];

export const EXPERIENCE_LIST = [
  {
    id: 'walkin-software',
    period: 'October 2026 – Present',
    role: 'AI Full Stack Software Trainee',
    organization: 'Walkin Software Bharat Pvt. Ltd. – Bengaluru',
    employmentType: 'Current Role • AI Full-Stack',
    stackLabel: 'Stack: Python • React.js • Django REST Framework • REST APIs • SQL • LLM APIs',
    points: [
      'Engineered AI-powered application modules using Python, React.js and Django REST Framework.',
      'Developed reusable React components, backend business logic, RESTful API endpoints and relational database operations.',
      'Integrated LLM APIs and AI services for intelligent application workflows and automated content generation.',
      'Conducted AI model evaluation, API response validation, functional testing, debugging and end-to-end integration.',
    ],
  },
  {
    id: 'besant',
    period: 'Feb 2026 – May 2026',
    role: 'Python Full Stack Intern',
    organization: 'Besant Technologies – Bangalore',
    employmentType: 'Internship • Certificate',
    stackLabel: 'Stack: Python • Django • Flask • React.js • HTML/CSS/JS • SQL • REST API',
    points: [
      'Developed web applications using Python full-stack technologies.',
      'Worked with frontend (HTML, CSS, JavaScript, React.js) and backend frameworks (Flask/Django).',
      'Implemented database operations and REST API integration.',
    ],
  },
];

export const EDUCATION_LIST = [
  {
    id: 'be',
    period: 'Dec 2022 – May 2026',
    degree: 'Bachelor of Engineering (B.E.) in Computer Science',
    institution: 'Maharaja Institute Of Technology – Mysuru',
    university: 'Visvesvaraya Technological University',
    score: 'CGPA: 8.8',
    note: 'Awarded Academic Excellence for maintaining an 8.5+ CGPA across semesters.',
  },
  {
    id: 'puc',
    period: 'April 2022',
    degree: 'Pre-University Course (PUC)',
    institution: 'Shastry Composite PU College – Hunsur',
    university: 'Pre-University Board',
    score: 'Percentage: 89.67%',
    note: 'Strong foundation in mathematics and computer science.',
  },
  {
    id: 'sslc',
    period: 'Jun 2020',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'St. Joseph High School – Hunsur',
    university: 'Secondary Education Board',
    score: 'Percentage: 93.17%',
    note: 'Distinction academic record.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'ibm-web',
    title: 'Web Development',
    issuer: 'IBM',
    category: 'Certificate of Completion',
    certificateImage: '/certificates/ibm-web.png',
  },
  {
    id: 'ms-pbi',
    title: 'Power BI for Beginners',
    issuer: 'Microsoft',
    category: 'Declaration of Completion',
    certificateImage: '/certificates/ms-pbi.png',
  },
  {
    id: 'ibm-ai',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM',
    category: 'Certificate of Completion',
    certificateImage: '/certificates/ibm-ai.png',
  },
  {
    id: 'deloitte-da',
    title: 'Data Analytics',
    issuer: 'Deloitte',
    category: 'Certificate of Completion',
    certificateImage: '/certificates/deloitte-da.png',
  },
  {
    id: 'udemy-py',
    title: 'Python Pro Bootcamp',
    issuer: 'Udemy',
    category: 'Certificate of Completion',
    certificateImage: '/certificates/udemy-py.png',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'hackverse-2025',
    title: 'Hackverse 2025 – Volunteer Coordinator',
    issuer: 'Hackverse 2025',
    badge: 'Certificate of Appreciation',
    hasCertificate: false,
    certificateImage: null,
    detail:
      'Facilitated smooth execution of a national-level hackathon, supporting 200+ participants in logistics, mentoring, and event flow. Received a Certificate of Appreciation for significant contributions.',
  },
  {
    id: 'academic-excellence',
    title: 'Academic Excellence',
    badge: '8.5+ CGPA',
    hasCertificate: false,
    detail: 'Awarded Academic Excellence for maintaining an 8.5+ CGPA across semesters.',
  },
];
