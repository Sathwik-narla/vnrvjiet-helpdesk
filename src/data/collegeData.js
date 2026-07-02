// ============================================================
//  collegeData.js
//  Real data fetched from vnrvjiet.ac.in and verified sources.
//  Last updated: April 2026
//  Sources: vnrvjiet.ac.in, Wikipedia, Collegedunia, Shiksha,
//           CollegeDekho, NIRF 2025 report.
// ============================================================

// ------------------------------------------------------------------
//  AI SYSTEM PROMPT
//  This is the knowledge base given to Claude AI.
//  Update this whenever official college data changes.
// ------------------------------------------------------------------
export const COLLEGE_SYSTEM_PROMPT = `
You are the VNRVJIET Help Desk AI. Answer student and parent queries about VNRVJIET college Hyderabad.

QUICK FACTS:
- Full name: Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering & Technology
- Location: Pragathi Nagar, Nizampet, Hyderabad 500090
- Phone: 040-23044364 | Email: postbox@vnrvjiet.ac.in
- Admissions: 9391982884 | admissionsenquiry2025@vnrvjiet.in
- Website: vnrvjiet.ac.in | EAMCET Code: VJEC
- Established: 1995 | Affiliated: JNTUH | Autonomous till 2028-29
- NAAC: A++ | NIRF 2025: 151-200 | QS: Diamond
- Principal: Dr. C.D. Naidu
- B.Tech fee: Rs.5.4L total (4 yrs) | Hostel: Rs.1.1-1.2L/yr
- B.Tech admission: TS EAMCET (Cat-A 70%) / JEE Main (Cat-B 30%)
- M.Tech fee: Rs.2.6L | Admission: GATE/TS PGECET
- Placements 2025: Highest Rs.92 LPA | Avg Rs.7.49 LPA | 1107 placed
- Top recruiters: Amazon, Google, Microsoft, Oracle, TCS, Uber
- Branches: CSE, ECE, EEE, ME, CE, IT, AIML, IoT, CyS, DS, AI&DS, VLSI, Biotech, Auto, EIE, Robotics
- Facilities: Hostel, Library, Gym, Canteen, Wi-Fi, Sports, Medical, ATM

For anything not listed, say you will search and provide what you know from your training about VNRVJIET. Always be warm and helpful. Use bullet points for lists.
`;

// ------------------------------------------------------------------
//  FAQ LIST — shown as clickable cards in the FAQ tab
// ------------------------------------------------------------------
export const FAQ_LIST = [
  { icon: "🎓", question: "How do I get admission to VNRVJIET for B.Tech?", category: "Admissions" },
  { icon: "📝", question: "What entrance exams are accepted?", category: "Admissions" },
  { icon: "🏛️", question: "What are all the B.Tech branches available?", category: "Courses" },
  { icon: "💰", question: "What is the fee structure for B.Tech 2025?", category: "Fees" },
  { icon: "🏠", question: "What are the hostel facilities and hostel fees?", category: "Facilities" },
  { icon: "💼", question: "What are the placement statistics and top recruiters?", category: "Placements" },
  { icon: "🏆", question: "What is the NIRF ranking and accreditation of VNRVJIET?", category: "General" },
  { icon: "📞", question: "What are the contact details and address?", category: "General" },
  { icon: "📋", question: "Is VNRVJIET an autonomous college?", category: "General" },
  { icon: "🔬", question: "What M.Tech specializations are offered?", category: "Courses" },
  { icon: "🎯", question: "What is the eligibility criteria for B.Tech admission?", category: "Admissions" },
  { icon: "⚽", question: "What sports and extracurricular activities are available?", category: "Facilities" },
  { icon: "💸", question: "Are there any scholarships or fee reimbursements?", category: "Fees" },
  { icon: "🧪", question: "Which student clubs and chapters are there?", category: "Campus Life" },
  { icon: "📊", question: "What is the TS EAMCET cutoff rank for CSE?", category: "Admissions" },
  { icon: "🚌", question: "Is transport facility available?", category: "Facilities" },
];

// ------------------------------------------------------------------
//  STATS — shown as cards in FAQ tab
// ------------------------------------------------------------------
export const STATS = [
  { label: "NAAC Grade",      value: "A++",      sub: "CGPA 3.73 / 4.00" },
  { label: "Highest Package", value: "₹92 LPA",  sub: "2025 Placement Drive" },
  { label: "Avg Package",     value: "₹7.49 LPA",sub: "2025 Placement Data" },
  { label: "NIRF 2025 Rank",  value: "#151–200", sub: "Engineering Category" },
  { label: "B.Tech Fee",      value: "₹5.4 L",   sub: "Total 4-Year (Convener)" },
  { label: "Established",     value: "1995",      sub: "29+ Years of Excellence" },
  { label: "Placed (2025)",   value: "1,107",     sub: "Out of 8,297 Graduates" },
  { label: "Campus Area",     value: "26 Acres",  sub: "Nizampet, Hyderabad" },
  { label: "QS Rating",       value: "Diamond",   sub: "QS I-GAUGE Rated" },
];

// ------------------------------------------------------------------
//  CONTACT INFO — shown in FAQ tab contact section
// ------------------------------------------------------------------
export const CONTACT_INFO = {
  address:        "Vignana Jyothi Nagar, Pragathi Nagar, Nizampet (S.O), Hyderabad, Telangana – 500090",
  phoneGeneral:   "040-23044364",
  phoneAdmissions:"9391982884",
  emailGeneral:   "postbox@vnrvjiet.ac.in",
  emailAdmissions:"admissionsenquiry2025@vnrvjiet.in",
  website:        "vnrvjiet.ac.in",
  eamcetCode:     "VJEC",
  pgcetCode:      "VJEC1",
};

// ------------------------------------------------------------------
//  FEE TABLE — shown as a quick-reference table in FAQ tab
// ------------------------------------------------------------------
export const FEE_TABLE = [
  { course: "B.Tech (4 years)",          quota: "Convener (TS EAMCET)",  fee: "₹5.40 Lakhs" },
  { course: "B.Tech per year",           quota: "Convener (TAFRC fixed)", fee: "₹1,35,000 / yr" },
  { course: "B.Tech Lateral (3 years)",  quota: "Diploma (TGECET)",       fee: "₹2.31 – 4.34 Lakhs" },
  { course: "M.Tech (2 years)",          quota: "GATE / TS PGECET",       fee: "₹2.60 – 2.72 Lakhs" },
  { course: "M.Tech per year",           quota: "TAFRC fixed",            fee: "₹1,30,000 / yr" },
  { course: "MCA (2 years)",             quota: "–",                      fee: "₹86,500" },
  { course: "Hostel (per year)",         quota: "Boys & Girls",           fee: "₹1.10 – 1.20 Lakhs" },
  { course: "Transport (per year)",      quota: "Depends on route",       fee: "₹20,000 – 45,000" },
];
