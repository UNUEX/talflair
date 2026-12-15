// ca.ts
export const caUniversities = [
  {
    id: 401,
    name: "University of Toronto",
    city: "Toronto",
    established: "1827",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Canada's leading institution of learning, discovery and knowledge creation.",
    stats: {
      ranking: "1st Canada",
      students: "95000+",
      international: "25%",
      programs: "700+"
    },
    programs: {
      undergraduate: ["Computer Science", "Engineering", "Life Sciences", "Humanities"],
      graduate: ["Business", "Medicine", "Law", "Information Studies"]
    },
    languages: ["English"],
    tuition: "CAD 45000-60000/year",
    deadline: "January 15",
    requirements: ["High School Diploma 85%+", "English Proficiency", "Supplementary Application", "Prerequisite Courses"]
  },
  {
    id: 402,
    name: "University of British Columbia",
    city: "Vancouver",
    established: "1908",
    img: "https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Global centre for research and teaching, consistently ranked among the top 40 universities worldwide.",
    stats: {
      ranking: "2nd Canada",
      students: "66000+",
      international: "30%",
      programs: "500+"
    },
    programs: {
      undergraduate: ["Business", "Engineering", "Arts", "Science"],
      graduate: ["Forestry", "Education", "Public Policy", "Pharmaceutical Sciences"]
    },
    languages: ["English"],
    tuition: "CAD 42000-55000/year",
    deadline: "January 15",
    requirements: ["High School Diploma 84%+", "IELTS 6.5+", "Personal Profile", "Specific Prerequisites"]
  },
  {
    id: 403,
    name: "McGill University",
    city: "Montreal",
    established: "1821",
    img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "World-class research university located in the vibrant city of Montreal.",
    stats: {
      ranking: "3rd Canada",
      students: "40000+",
      international: "31%",
      programs: "400+"
    },
    programs: {
      undergraduate: ["Medicine", "Engineering", "Arts", "Management"],
      graduate: ["Law", "Music", "Architecture", "Environment"]
    },
    languages: ["English"],
    tuition: "CAD 22000-50000/year",
    deadline: "January 15",
    requirements: ["High School Average 90%+", "English/French Proficiency", "Program Prerequisites", "Supplementary Materials"]
  },
  {
    id: 404,
    name: "University of Waterloo",
    city: "Waterloo",
    established: "1957",
    img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Innovation leader with world's largest co-operative education program.",
    stats: {
      ranking: "4th Canada",
      students: "42000+",
      international: "22%",
      programs: "250+"
    },
    programs: {
      undergraduate: ["Computer Science", "Engineering", "Mathematics", "Science"],
      graduate: ["Quantitative Finance", "Nanotechnology", "Public Health", "Business Analytics"]
    },
    languages: ["English"],
    tuition: "CAD 48000-65000/year",
    deadline: "February 1",
    requirements: ["High School Average 85%+", "Admission Information Form", "English Proficiency", "Mathematics Background"]
  },
  {
    id: 405,
    name: "University of Alberta",
    city: "Edmonton",
    established: "1908",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Top-ranked Canadian university with teaching and research excellence.",
    stats: {
      ranking: "5th Canada",
      students: "40000+",
      international: "20%",
      programs: "400+"
    },
    programs: {
      undergraduate: ["Engineering", "Business", "Science", "Arts"],
      graduate: ["Petroleum Engineering", "Agriculture", "Education", "Rehabilitation Medicine"]
    },
    languages: ["English"],
    tuition: "CAD 30000-45000/year",
    deadline: "March 1",
    requirements: ["High School Diploma 70%+", "English Language Proficiency", "Program Prerequisites", "Competitive Average"]
  },
  {
    id: 406,
    name: "McMaster University",
    city: "Hamilton",
    established: "1887",
    img: "https://images.unsplash.com/photo-1519452639340-94fcedd0098f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Research-intensive university known for innovative problem-solving approach.",
    stats: {
      ranking: "6th Canada",
      students: "37000+",
      international: "15%",
      programs: "300+"
    },
    programs: {
      undergraduate: ["Health Sciences", "Engineering", "Business", "Humanities"],
      graduate: ["Medicine", "Public Health", "Materials Science", "Globalization"]
    },
    languages: ["English"],
    tuition: "CAD 35000-50000/year",
    deadline: "January 15",
    requirements: ["High School Average 85%+", "Supplementary Application", "English Proficiency", "CASPer Test for Health Sciences"]
  },
  {
    id: 407,
    name: "University of Montreal",
    city: "Montreal",
    established: "1878",
    img: "https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Largest French-language university in North America and second largest in Canada.",
    stats: {
      ranking: "7th Canada",
      students: "67000+",
      international: "14%",
      programs: "600+"
    },
    programs: {
      undergraduate: ["Medicine", "Law", "Engineering", "Arts"],
      graduate: ["Pharmacology", "Psychology", "Computer Science", "Linguistics"]
    },
    languages: ["French", "English"],
    tuition: "CAD 15000-25000/year",
    deadline: "February 1",
    requirements: ["French B2/C1", "High School Diploma", "Program Prerequisites", "Portfolio for some programs"]
  },
  {
    id: 408,
    name: "University of Calgary",
    city: "Calgary",
    established: "1966",
    img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Comprehensive research university with strong ties to the energy industry.",
    stats: {
      ranking: "8th Canada",
      students: "33000+",
      international: "18%",
      programs: "250+"
    },
    programs: {
      undergraduate: ["Engineering", "Business", "Science", "Arts"],
      graduate: ["Petroleum Engineering", "Veterinary Medicine", "Public Policy", "Environmental Design"]
    },
    languages: ["English"],
    tuition: "CAD 25000-40000/year",
    deadline: "March 1",
    requirements: ["High School Average 75%+", "English Language Proficiency", "Specific Course Requirements", "Supplementary Application"]
  },
  {
    id: 409,
    name: "Queen's University",
    city: "Kingston",
    established: "1841",
    img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Mid-sized university with undergraduate focus and strong sense of community.",
    stats: {
      ranking: "9th Canada",
      students: "25000+",
      international: "10%",
      programs: "200+"
    },
    programs: {
      undergraduate: ["Business", "Engineering", "Arts & Science", "Health Sciences"],
      graduate: ["Law", "Education", "Policy Studies", "Urban Planning"]
    },
    languages: ["English"],
    tuition: "CAD 50000-65000/year",
    deadline: "February 1",
    requirements: ["High School Average 87%+", "Supplementary Essay", "English Proficiency", "PSE for Commerce"]
  },
  {
    id: 410,
    name: "University of Ottawa",
    city: "Ottawa",
    established: "1848",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "World's largest English-French bilingual university located in Canada's capital.",
    stats: {
      ranking: "10th Canada",
      students: "45000+",
      international: "17%",
      programs: "450+"
    },
    programs: {
      undergraduate: ["Social Sciences", "Health Sciences", "Engineering", "Arts"],
      graduate: ["Law", "Medicine", "Public Administration", "International Development"]
    },
    languages: ["English", "French"],
    tuition: "CAD 35000-50000/year",
    deadline: "April 1",
    requirements: ["High School Diploma 70%+", "English/French Proficiency", "Program Prerequisites", "Competitive Average"]
  }
];