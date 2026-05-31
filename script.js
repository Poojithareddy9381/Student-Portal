// ── Sample Data ──────────────────────────────────────────────
const colleges = [
  {
    id: 1,
    name: "Indian Institute of Technology, Delhi",
    shortName: "IIT Delhi",
    location: "New Delhi, Delhi",
    type: "Government",
    established: 1961,
    ranking: "#1 Engineering",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b3/IIT_Delhi_logo.svg/200px-IIT_Delhi_logo.svg.png",
    description: "IIT Delhi is one of India's premier engineering institutions, known for cutting-edge research and world-class faculty.",
    website: "https://home.iitd.ac.in",
    phone: "+91-11-2659-7135",
    email: "admissions@iitd.ac.in",
    accreditation: "NAAC A++",
    courses: [1, 2, 3]
  },
  {
    id: 2,
    name: "Delhi University",
    shortName: "DU",
    location: "New Delhi, Delhi",
    type: "Government",
    established: 1922,
    ranking: "#3 University",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/6/6b/University_of_Delhi.svg/200px-University_of_Delhi.svg.png",
    description: "University of Delhi is a premier university with a rich tradition of academic excellence and diverse programs.",
    website: "https://www.du.ac.in",
    phone: "+91-11-2766-7853",
    email: "admissions@du.ac.in",
    accreditation: "NAAC A+",
    courses: [4, 5, 6]
  },
  {
    id: 3,
    name: "Indian Institute of Management, Ahmedabad",
    shortName: "IIM-A",
    location: "Ahmedabad, Gujarat",
    type: "Government",
    established: 1961,
    ranking: "#1 Management",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b7/IIM_Ahmedabad_Logo.svg/200px-IIM_Ahmedabad_Logo.svg.png",
    description: "IIM Ahmedabad is India's top business school, producing leaders who shape industries globally.",
    website: "https://www.iima.ac.in",
    phone: "+91-79-6632-4000",
    email: "pgp@iima.ac.in",
    accreditation: "AACSB Accredited",
    courses: [7, 8]
  },
  {
    id: 4,
    name: "Manipal Academy of Higher Education",
    shortName: "MAHE",
    location: "Manipal, Karnataka",
    type: "Private",
    established: 1953,
    ranking: "#5 Private University",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/e/e5/Manipal_Academy_of_Higher_Education_logo.png/200px-Manipal_Academy_of_Higher_Education_logo.png",
    description: "MAHE is a leading private university offering diverse programs in engineering, medicine, management, and more.",
    website: "https://manipal.edu",
    phone: "+91-820-292-2001",
    email: "admissions@manipal.edu",
    accreditation: "NAAC A+",
    courses: [9, 10, 11]
  },
  {
    id: 5,
    name: "Jawaharlal Nehru University",
    shortName: "JNU",
    location: "New Delhi, Delhi",
    type: "Government",
    established: 1969,
    ranking: "#2 University",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c3/Jawaharlal_Nehru_University_logo.svg/200px-Jawaharlal_Nehru_University_logo.svg.png",
    description: "JNU is renowned for its social sciences, humanities, and international studies programs.",
    website: "https://www.jnu.ac.in",
    phone: "+91-11-2670-4090",
    email: "admissions@jnu.ac.in",
    accreditation: "NAAC A++",
    courses: [12, 13]
  },
  {
    id: 6,
    name: "Vellore Institute of Technology",
    shortName: "VIT",
    location: "Vellore, Tamil Nadu",
    type: "Private",
    established: 1984,
    ranking: "#8 Engineering",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c5/Vellore_Institute_of_Technology_seal_2017.svg/200px-Vellore_Institute_of_Technology_seal_2017.svg.png",
    description: "VIT is a top private engineering university known for its industry-oriented curriculum and global collaborations.",
    website: "https://vit.ac.in",
    phone: "+91-416-220-2020",
    email: "ugadmission@vit.ac.in",
    accreditation: "NAAC A++",
    courses: [14, 15, 16]
  }
];

const courses = [
  { id: 1, collegeId: 1, name: "B.Tech Computer Science", duration: "4 Years", level: "Undergraduate", seats: 120, filled: 85, eligibility: "10+2 with PCM, JEE Advanced", fees: "₹2,20,000/year", description: "Comprehensive CS program covering algorithms, AI, systems, and software engineering.", skills: ["Programming", "Data Structures", "Machine Learning", "Cloud Computing"] },
  { id: 2, collegeId: 1, name: "B.Tech Electrical Engineering", duration: "4 Years", level: "Undergraduate", seats: 100, filled: 70, eligibility: "10+2 with PCM, JEE Advanced", fees: "₹2,20,000/year", description: "Covers power systems, electronics, control systems, and signal processing.", skills: ["Circuit Design", "Power Systems", "Embedded Systems", "VLSI"] },
  { id: 3, collegeId: 1, name: "M.Tech AI & ML", duration: "2 Years", level: "Postgraduate", seats: 60, filled: 50, eligibility: "B.Tech/BE with GATE score", fees: "₹2,50,000/year", description: "Advanced program in Artificial Intelligence and Machine Learning.", skills: ["Deep Learning", "NLP", "Computer Vision", "Research"] },
  { id: 4, collegeId: 2, name: "B.A. (Hons) Economics", duration: "3 Years", level: "Undergraduate", seats: 80, filled: 60, eligibility: "10+2 with 95%+ marks", fees: "₹15,000/year", description: "Rigorous economics program with focus on theory, policy, and quantitative methods.", skills: ["Econometrics", "Policy Analysis", "Statistics", "Research"] },
  { id: 5, collegeId: 2, name: "B.Sc (Hons) Mathematics", duration: "3 Years", level: "Undergraduate", seats: 60, filled: 40, eligibility: "10+2 with Mathematics, 90%+", fees: "₹12,000/year", description: "Pure and applied mathematics with strong theoretical foundations.", skills: ["Analysis", "Algebra", "Topology", "Numerical Methods"] },
  { id: 6, collegeId: 2, name: "M.A. English Literature", duration: "2 Years", level: "Postgraduate", seats: 50, filled: 35, eligibility: "B.A. with 55%+ marks", fees: "₹18,000/year", description: "In-depth study of English literature from classical to contemporary.", skills: ["Literary Analysis", "Creative Writing", "Research", "Critical Theory"] },
  { id: 7, collegeId: 3, name: "MBA (PGP)", duration: "2 Years", level: "Postgraduate", seats: 385, filled: 385, eligibility: "Bachelor's degree + CAT score", fees: "₹11,00,000/year", description: "India's most prestigious MBA program with unmatched placements.", skills: ["Strategy", "Finance", "Marketing", "Leadership"] },
  { id: 8, collegeId: 3, name: "Executive MBA", duration: "1 Year", level: "Executive", seats: 60, filled: 45, eligibility: "5+ years work experience + GMAT", fees: "₹28,00,000 total", description: "Intensive MBA for experienced professionals.", skills: ["General Management", "Strategy", "Entrepreneurship", "Global Business"] },
  { id: 9, collegeId: 4, name: "B.Tech Mechatronics", duration: "4 Years", level: "Undergraduate", seats: 90, filled: 55, eligibility: "10+2 with PCM, MET/JEE", fees: "₹3,50,000/year", description: "Interdisciplinary program combining mechanical, electronics, and computing.", skills: ["Robotics", "Automation", "IoT", "CAD/CAM"] },
  { id: 10, collegeId: 4, name: "MBBS", duration: "5.5 Years", level: "Undergraduate", seats: 150, filled: 148, eligibility: "10+2 with PCB, NEET", fees: "₹8,00,000/year", description: "Comprehensive medical degree with clinical training at Kasturba Hospital.", skills: ["Clinical Medicine", "Surgery", "Diagnostics", "Patient Care"] },
  { id: 11, collegeId: 4, name: "B.Pharm", duration: "4 Years", level: "Undergraduate", seats: 60, filled: 40, eligibility: "10+2 with PCB/PCM, NEET/MET", fees: "₹2,80,000/year", description: "Pharmaceutical sciences with focus on drug development and clinical pharmacy.", skills: ["Pharmacology", "Drug Design", "Clinical Research", "Quality Control"] },
  { id: 12, collegeId: 5, name: "M.A. International Relations", duration: "2 Years", level: "Postgraduate", seats: 40, filled: 30, eligibility: "Bachelor's degree + JNUEE", fees: "₹8,000/year", description: "Study of global politics, diplomacy, and international organizations.", skills: ["Diplomacy", "Foreign Policy", "Global Governance", "Research"] },
  { id: 13, collegeId: 5, name: "Ph.D. Social Sciences", duration: "3-5 Years", level: "Doctoral", seats: 25, filled: 20, eligibility: "Master's degree + JNUEE", fees: "₹10,000/year", description: "Doctoral research in sociology, political science, and related fields.", skills: ["Research Methodology", "Academic Writing", "Field Work", "Analysis"] },
  { id: 14, collegeId: 6, name: "B.Tech Information Technology", duration: "4 Years", level: "Undergraduate", seats: 180, filled: 120, eligibility: "10+2 with PCM, VITEEE/JEE", fees: "₹1,98,000/year", description: "IT program with focus on software development, networking, and cybersecurity.", skills: ["Web Development", "Networking", "Cybersecurity", "Database"] },
  { id: 15, collegeId: 6, name: "B.Tech Biomedical Engineering", duration: "4 Years", level: "Undergraduate", seats: 60, filled: 35, eligibility: "10+2 with PCB/PCM, VITEEE", fees: "₹2,10,000/year", description: "Combines engineering principles with medical sciences.", skills: ["Medical Devices", "Bioinformatics", "Imaging", "Biomechanics"] },
  { id: 16, collegeId: 6, name: "M.Tech Data Science", duration: "2 Years", level: "Postgraduate", seats: 45, filled: 30, eligibility: "B.Tech/BE with 60%+", fees: "₹2,50,000/year", description: "Advanced data science with big data, analytics, and AI applications.", skills: ["Big Data", "Analytics", "Python", "Visualization"] }
];

// ── Auth Helpers ──────────────────────────────────────────────
function getCurrentUser() {
  const u = localStorage.getItem('currentUser');
  return u ? JSON.parse(u) : null;
}

function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}

function requireAuth(role) {
  const user = getCurrentUser();
  if (!user) { window.location.href = 'login.html'; return null; }
  if (role && user.role !== role) { window.location.href = 'login.html'; return null; }
  return user;
}

function updateNavAuth() {
  const user = getCurrentUser();
  const navAuth = document.getElementById('navAuth');
  if (!navAuth) return;
  if (user) {
    navAuth.innerHTML = `
      <a href="${user.role === 'admin' ? 'admin-dashboard.html' : 'student-dashboard.html'}" class="btn btn-outline-light btn-sm me-2">
        <i class="bi bi-person-circle me-1"></i>${user.name.split(' ')[0]}
      </a>
      <button onclick="logout()" class="btn btn-outline-light btn-sm">Logout</button>`;
  } else {
    navAuth.innerHTML = `
      <a href="login.html" class="btn btn-outline-light btn-sm me-2">Login</a>
      <a href="register.html" class="btn btn-warning btn-sm fw-semibold">Register</a>`;
  }
}

// ── Application Helpers ───────────────────────────────────────
function getApplications() {
  return JSON.parse(localStorage.getItem('applications') || '[]');
}

function saveApplication(app) {
  const apps = getApplications();
  app.id = Date.now();
  app.date = new Date().toLocaleDateString('en-IN');
  app.status = 'Pending';
  apps.push(app);
  localStorage.setItem('applications', JSON.stringify(apps));
  return app.id;
}

function updateApplicationStatus(id, status) {
  const apps = getApplications();
  const idx = apps.findIndex(a => a.id === id);
  if (idx !== -1) { apps[idx].status = status; localStorage.setItem('applications', JSON.stringify(apps)); }
}

// ── URL Param Helper ──────────────────────────────────────────
function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

// ── College Selection (Home → Registration Form) ──────────────
function selectCollege(collegeId) {
  const college = colleges.find(c => c.id === collegeId);
  if (!college) return;
  localStorage.setItem('selectedCollege', JSON.stringify(college));
  window.location.href = 'registration-form.html';
}

function getSelectedCollege() {
  const c = localStorage.getItem('selectedCollege');
  return c ? JSON.parse(c) : null;
}

// ── Application ID Generator ──────────────────────────────────
function generateAppId() {
  const prefix = 'SP';
  const year = new Date().getFullYear();
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `${prefix}${year}${rand}`;
}

// ── Navbar common ─────────────────────────────────────────────
function renderNavbar(activePage) {
  const pages = [
    { href: 'index.html', label: 'Home' },
    { href: 'colleges.html', label: 'Colleges' },
    { href: 'registration-form.html', label: 'Apply' }
  ];
  return `
  <nav class="navbar navbar-expand-lg">
    <div class="container">
      <a class="navbar-brand fw-bold" href="index.html">🎓 Student<span>Portal</span></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navMenu">
        <ul class="navbar-nav me-auto">
          ${pages.map(p => `<li class="nav-item"><a class="nav-link${p.label===activePage?' active':''}" href="${p.href}">${p.label}</a></li>`).join('')}
        </ul>
        <div class="d-flex gap-2" id="navAuth"></div>
      </div>
    </div>
  </nav>`;
}
