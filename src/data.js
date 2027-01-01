// Edit this file to personalize your portfolio.
export const profile = {
  name: 'Bheema Raju',
  initials: 'BR',
  phone: '', // Add your phone number to show "Call Me".
  photo: 'profile.jpg',
  summary: 'CSE student at Marwadi University, graduating in 2027. I use Python and SQL to turn raw data into meaningful insights and solve real-world problems. Seeking Software Developer, Data Analyst or SQL Developer roles.',
  role: 'Aspiring Data Analyst · CSE Student',
  location: 'Hyderabad, Telangana, India',
  email: 'bbheembheem4@gmail.com',
  intro: 'I enjoy building practical applications and learning how technology can solve real-world problems.',
  about: [
    "I'm Bheema Raju, a Computer Science and Engineering student passionate about Data Analytics, Artificial Intelligence, and Machine Learning.",
    "I am an aspiring Data Analyst with a strong interest in transforming raw data into meaningful insights and supporting data-driven decision-making. I have a foundation in Python, SQL, data analysis, problem-solving, and Machine Learning, and I am continuously exploring new technologies to strengthen my technical and analytical skills.",
    "I enjoy working with data, identifying patterns, understanding trends, and solving real-world problems through analytical thinking and technology. I am eager to learn, grow, collaborate with teams, and apply my knowledge to real-world challenges.",
    "Skills & Interests: Data Analytics | Python | SQL | Machine Learning | AI | Data Visualization | Problem-Solving",
    "Currently seeking opportunities to begin my professional journey, contribute to impactful projects, and grow into a skilled data professional."
],
  github: 'https://github.com/BheemaRaju21',
  linkedin: 'https://linkedin.com/in/bonalabheema-raju',
  resume: 'Bheema_Raju_Resume.pdf',
};

export const education = [
  {
    degree: 'B.Tech — Computer Science and Engineering',
    institution: 'Marwadi University, Rajkot, Gujarat',
    period: 'Expected May 2027',
  },
  {
    degree: 'Class XII',
    institution: 'Shastra Junior College',
    period: '2023',
  },
  {
    degree: 'Class X',
    institution: 'Board of Secondary Education, Andhra Pradesh',
    period: '2021',
  },
];

export const skillGroups = [
  { title: 'Languages & Tools', skills: ['Python', 'JavaScript', 'SQL', 'Oracle SQL', 'SQLite', 'HTML', 'CSS', 'React', 'REST APIs', 'Git', 'GitHub'] },
  { title: 'Data Analysis', skills: ['Data Cleaning', 'Data Visualization', 'Dashboard Building', 'Reporting'] },
  { title: 'Machine Learning & AI', skills: ['Random Forest', 'Classification Models', 'Model Evaluation', 'Prompt Engineering Fundamentals'] },
  { title: 'Databases', skills: ['Relational Database Design', 'Transactions', 'Stored Procedures & Triggers', 'Views & Indexes'] },
  { title: 'Security', skills: ['JWT Authentication'] },
  { title: 'Core Computer Science', skills: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Problem Solving'] },
];

export const projects = [
  {
    title: "AI-Driven Personalized Motivation Framework",
    points: ["Takes a student's learning and lifestyle inputs", "Predicts performance with a Random Forest model", "Generates personalized motivation for short-term goals", "Uses SQLite for storage and a REST API"],
    category: "Machine Learning · Generative AI",
    description: "A student-focused framework that uses learning and lifestyle inputs to predict performance and generate personalized motivation for short-term goal achievement.",
    tags: ["Python", "Random Forest", "SQLite", "REST API"],
    url: "",
  },
  {
    title: "Anemia Detection and Classification System",
    points: ["Predicts anemia from blood parameters such as hemoglobin and MCV", "Uses a Kaggle anemia dataset", "Classifies results with a Random Forest model", "Offers predictions through a Streamlit app"],
    category: "Machine Learning",
    description: "An app that predicts anemia from blood parameters such as hemoglobin, gender and MCV.",
    tags: ["Python", "Random Forest", "scikit-learn", "Streamlit"],
    url: "https://github.com/BheemaRaju21/Anemia-Detection-and-Classification-System-Using-Machine-Learning",
  },
  {
    title: "Smart Agriculture Data Analytics Dashboard",
    points: ["Analyzes agricultural data with Python and SQL", "Tracks crop production, yield and rainfall", "Covers soil conditions, irrigation and farming profit", "Presents insights in interactive Power BI dashboards"],
    category: "Data Analytics",
    description: "Analyzes farm data with interactive dashboards on crop yield, rainfall, soil, irrigation and profit.",
    tags: ["Python", "SQL", "Power BI"],
    url: "https://github.com/BheemaRaju21/Smart-Agriculture-Data-Analytics-and-Visualization-Dashboard-Using-Python-SQL-and-Power-BI",
  },
  {
    title: "Banking Transaction Management System",
    points: ["Models customers, branches, accounts and a transaction ledger", "Deposits, withdrawals and transfers run as atomic SQL transactions", "Uses views, indexes, stored procedures and triggers", "Includes reports and an automated test suite of 54 tests"],
    category: "Database Management",
    description: "A banking system covering accounts, deposits, withdrawals, transfers and transaction reports.",
    tags: ["MySQL", "SQL", "Database Design"],
    url: "https://github.com/BheemaRaju21/banking-transaction-management-system",
  },
  {
    title: "MediaStream – MERN Video Streaming Application",
    image: "stream-bear.jpg",
    points: ["Sign-up and sign-in with JSON Web Tokens and owner-only edit and delete", "Video upload and storage in MongoDB with GridFS", "Seekable playback using HTTP range requests, with view counts and related videos", "Based on the open-source MERN Mediastream app by Shama Hoque (MIT License)"],
    category: "Full Stack Development",
    description: "A learning project for uploading, streaming and managing videos, built on the MERN stack.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    url: "https://github.com/BheemaRaju21/MediaStream",
  },
  {
    title: "E-Commerce Shopping Website",
    image: "shop.jpg",
    demo: "demos/shop/index.html",
    points: ["Product catalogue with live search and category filters", "Price slider and sorting by price or rating", "Shopping cart with quantity controls and automatic subtotal", "Cart is saved in the browser with localStorage"],
    category: "Frontend Development",
    description: "A responsive shopping site with product listings, search, category filtering and price sorting.",
    tags: ["JavaScript", "HTML", "CSS"],
    url: "https://github.com/BheemaRaju21/E-Commerce-Shopping-Website",
  },
  {
    title: "Python Learning Lab",
    image: "lab.jpg",
    points: ["Six lessons from variables to error handling", "Each lesson has notes, a hands-on lab and a solution", "Labs print PASS or FAIL for every exercise", "Optional browser interface built with the standard library"],
    category: "Python",
    description: "A beginner Python course with six lessons, hands-on labs with automatic pass/fail checks, and solutions.",
    tags: ["Python"],
    url: "https://github.com/BheemaRaju21/Python-Learning-Lab",
  },
  {
    title: "Personal Portfolio Website",
    image: "site.jpg",
    demo: "demos/site/index.html",
    points: ["Responsive layout for mobile, tablet and desktop", "Dark and light modes", "Typing animation and scroll effects", "Contact form with input validation"],
    category: "Frontend Development",
    description: "A responsive portfolio site with dark and light modes and responsive navigation.",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://github.com/BheemaRaju21/Personal-Portfolio-Website-Responsive-Web-Development",
  },
];

export const certifications = [
  { name: 'Natural Language Processing Fundamentals', issuer: 'Infosys Springboard', year: 'Jun 2026', image: 'certs/c8.jpg', url: '' },
  { name: 'Natural Language Processing using Python', issuer: 'Infosys Springboard', year: 'Jun 2026', image: 'certs/c9.jpg', url: '' },
  { name: 'Natural Language Processing for Developers', issuer: 'Infosys Springboard', year: 'Aug 2026', image: 'certs/c10.jpg', url: '' },
  { name: 'Business Intelligence with Power BI Desktop', issuer: 'Udemy', year: 'Jul 2026', image: 'certs/c7.jpg', url: 'https://ude.my/UC-265a1f94-cfdc-4dc6-ae32-162cefeade75' },
  { name: 'BI: Business Intelligence', issuer: 'Infosys Springboard', year: 'Jun 2026', image: 'certs/c6.jpg', url: '' },
  { name: 'Database Programming with SQL', issuer: 'Oracle Academy', year: 'Oct 2024', image: 'certs/c2.jpg', url: '' },
  { name: 'AWS Academy Cloud Foundations', issuer: 'AWS Academy', year: 'Aug 2025', image: 'certs/c1.jpg', url: 'https://www.credly.com/go/JLvUQWzx' },
  { name: 'Automated Software Testing with Python', issuer: 'Udemy', year: 'Feb 2026', image: 'certs/c4.jpg', url: 'https://ude.my/UC-5cf98c6e-72fc-4035-b0d4-7af275a5048e' },
  { name: 'Software Engineering Fundamentals: Development and Testing', issuer: 'Infosys Springboard', year: 'Feb 2026', image: 'certs/c3.jpg', url: '' },
  { name: 'Software Engineering', issuer: 'Infosys Springboard', year: 'Jan 2026', image: 'certs/c5.jpg', url: '' },
];

export const tools = [
  { name: "Python", icon: 'Code2', level: 'Used in projects', about: "Main programming language" },
  { name: "MySQL", icon: 'Database', level: 'Used in projects', about: "Banking database project" },
  { name: "Oracle SQL", icon: 'Database', level: 'Certified', about: "Oracle Academy SQL course" },
  { name: "SQLite", icon: 'HardDrive', level: 'Used in projects', about: "Lightweight database" },
  { name: "Power BI", icon: 'BarChart3', level: 'Certified', about: "Dashboards and reports" },
  { name: "scikit-learn", icon: 'BrainCircuit', level: 'Used in projects', about: "Machine learning models" },
  { name: "Pandas", icon: 'Table', level: 'Familiar', about: "Data cleaning and analysis" },
  { name: "NumPy", icon: 'Sigma', level: 'Familiar', about: "Numerical computing" },
  { name: "Matplotlib", icon: 'LineChart', level: 'Familiar', about: "Charts in Python" },
  { name: "Streamlit", icon: 'Gauge', level: 'Used in projects', about: "Python web apps" },
  { name: "AWS", icon: 'Cloud', level: 'Coursework', about: "AWS Academy Cloud Foundations" },
  { name: "JavaScript", icon: 'Braces', level: 'Used in projects', about: "Interactive web pages" },
  { name: "React", icon: 'Atom', level: 'Familiar', about: "Front-end library" },
  { name: "Git", icon: 'GitBranch', level: 'Familiar', about: "Version control" },
  { name: "GitHub", icon: 'Github', level: 'Used in projects', about: "Code hosting" },
];
