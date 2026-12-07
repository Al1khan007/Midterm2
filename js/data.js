// ==========================================================
// data.js — arrays of objects used to build cards with JavaScript
// Loaded on page3.html (courses) and page5.html (resources)
// ==========================================================


// MEMBER 3: FEATURE — COURSE DATA FOR CARDS
// 12 courses of the spring semester. page3.js turns every
// object into a card. category is used by the filter buttons,
// name and credits are used for sorting.
const courses = [
  { id: 1, code: "CSS 2001", name: "Fundamentals of Web Technologies", category: "it", teacher: "A. Nurlanova", credits: 5, semester: 3, level: "Bachelor" },
  { id: 2, code: "CSS 2104", name: "Databases", category: "it", teacher: "D. Seitkali", credits: 5, semester: 3, level: "Bachelor" },
  { id: 3, code: "CSS 3012", name: "Mobile App Development", category: "it", teacher: "R. Omarov", credits: 6, semester: 5, level: "Bachelor" },
  { id: 4, code: "MAT 1101", name: "Calculus I", category: "math", teacher: "S. Akhmetova", credits: 5, semester: 1, level: "Bachelor" },
  { id: 5, code: "MAT 2203", name: "Probability and Statistics", category: "math", teacher: "B. Zhakupov", credits: 4, semester: 3, level: "Bachelor" },
  { id: 6, code: "MAT 2110", name: "Discrete Mathematics", category: "math", teacher: "G. Iskakova", credits: 3, semester: 2, level: "Bachelor" },
  { id: 7, code: "BUS 1005", name: "Introduction to Business", category: "business", teacher: "M. Kassymov", credits: 3, semester: 1, level: "Bachelor" },
  { id: 8, code: "BUS 2210", name: "Digital Marketing", category: "business", teacher: "L. Tulegenova", credits: 4, semester: 4, level: "Bachelor" },
  { id: 9, code: "FIN 3301", name: "Corporate Finance", category: "business", teacher: "N. Bekov", credits: 6, semester: 5, level: "Bachelor" },
  { id: 10, code: "LNG 1002", name: "Academic English", category: "languages", teacher: "J. Carter", credits: 4, semester: 1, level: "Bachelor" },
  { id: 11, code: "LNG 1010", name: "Kazakh Language", category: "languages", teacher: "A. Sultanbekova", credits: 3, semester: 1, level: "Bachelor" },
  { id: 12, code: "LNG 2105", name: "Business Communication", category: "languages", teacher: "K. Lee", credits: 2, semester: 4, level: "Bachelor" }
];
// END MEMBER 3: FEATURE — COURSE DATA FOR CARDS


// MEMBER 5: FEATURE — LIBRARY RESOURCES DATA
// 8 e-library resources. page5.js builds a row for every
// object and lets the student save it to favorites by id.
const resources = [
  { id: 101, icon: "📘", type: "E-book", title: "Eloquent JavaScript, 4th edition", author: "Marijn Haverbeke", description: "A friendly book about JavaScript: values, functions, the DOM and events." },
  { id: 102, icon: "🎬", type: "Video course", title: "CSS Grid and Flexbox in practice", author: "Qadam Media Lab", description: "Twelve short videos about building responsive layouts step by step." },
  { id: 103, icon: "🗄️", type: "Database", title: "Scientific journals database", author: "University library", description: "Access to thousands of peer-reviewed articles from the campus network." },
  { id: 104, icon: "📊", type: "E-book", title: "Statistics for Business and Economics", author: "Department of Mathematics", description: "Lecture notes with solved problems for the probability course." },
  { id: 105, icon: "🧭", type: "Guide", title: "How to write a course paper", author: "Academic Writing Centre", description: "Structure, citation styles and plagiarism rules in one short guide." },
  { id: 106, icon: "🎧", type: "Podcast", title: "English for IT students", author: "Language Centre", description: "Weekly 15-minute episodes with vocabulary for programmers." },
  { id: 107, icon: "📝", type: "Template", title: "Laboratory report template", author: "Faculty of IT", description: "A ready Word template with title page and required sections." },
  { id: 108, icon: "📗", type: "E-book", title: "Fundamentals of Corporate Finance", author: "Department of Finance", description: "Main textbook for the finance course with case studies." }
];
// END MEMBER 5: FEATURE — LIBRARY RESOURCES DATA
