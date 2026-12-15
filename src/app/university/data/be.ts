// be.ts
export const beUniversities = [
  {
    id: 1201,
    name: "KU Leuven",
    city: "Leuven",
    established: "1425",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Oldest Catholic university still in existence and highest-ranked university in Belgium.",
    stats: {
      ranking: "1st Belgium",
      students: "60000+",
      international: "22%",
      programs: "200+"
    },
    programs: {
      undergraduate: ["Engineering", "Medicine", "Law", "Philosophy"],
      graduate: ["Biotechnology", "European Studies", "Theology", "Materials Engineering"]
    },
    languages: ["Dutch", "English"],
    tuition: "€947-6000/year",
    deadline: "March / June",
    requirements: ["Secondary School Diploma", "English/Dutch Proficiency", "Specific Prerequisites", "Motivation Letter"]
  },
  {
    id: 1202,
    name: "Ghent University",
    city: "Ghent",
    established: "1817",
    img: "https://images.unsplash.com/photo-1519452639340-94fcedd0098f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Major research university in Flanders with strong international reputation.",
    stats: {
      ranking: "2nd Belgium",
      students: "44000+",
      international: "11%",
      programs: "230+"
    },
    programs: {
      undergraduate: ["Bioscience Engineering", "Medicine", "Veterinary Medicine", "Pharmaceutical Sciences"],
      graduate: ["Environmental Technology", "Medicine", "Veterinary Sciences", "Drug Development"]
    },
    languages: ["Dutch", "English"],
    tuition: "€945-5900/year",
    deadline: "April / June",
    requirements: ["Secondary School Diploma", "Dutch/English Proficiency", "Science Background", "Entrance Exams for Medicine"]
  },
  {
    id: 1203,
    name: "Université Catholique de Louvain",
    city: "Louvain-la-Neuve",
    established: "1425",
    img: "https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "French-speaking university with historical roots dating back to the original University of Louvain.",
    stats: {
      ranking: "3rd Belgium",
      students: "30000+",
      international: "20%",
      programs: "180+"
    },
    programs: {
      undergraduate: ["Engineering", "Medicine", "Law", "Philosophy"],
      graduate: ["Civil Engineering", "Public Health", "European Law", "Philosophy"]
    },
    languages: ["French", "English"],
    tuition: "€835-4175/year",
    deadline: "April / August",
    requirements: ["Secondary School Diploma", "French B2", "Academic Records", "Language Certificate"]
  },
  {
    id: 1204,
    name: "University of Antwerp",
    city: "Antwerp",
    established: "2003",
    img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Young, dynamic university in Belgium's second largest city with focus on innovation.",
    stats: {
      ranking: "4th Belgium",
      students: "21000+",
      international: "18%",
      programs: "150+"
    },
    programs: {
      undergraduate: ["Applied Economics", "Medicine", "Pharmaceutical Sciences", "Political Science"],
      graduate: ["Transport & Maritime Economics", "Medicine", "Pharmacy", "Development Studies"]
    },
    languages: ["Dutch", "English"],
    tuition: "€947-6000/year",
    deadline: "March / June",
    requirements: ["Secondary School Diploma", "Dutch/English Proficiency", "Specific Subject Requirements", "Portfolio for some programs"]
  },
  {
    id: 1205,
    name: "Vrije Universiteit Brussel",
    city: "Brussels",
    established: "1970",
    img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Dutch-speaking university in Brussels with strong focus on research and international cooperation.",
    stats: {
      ranking: "5th Belgium",
      students: "18000+",
      international: "21%",
      programs: "140+"
    },
    programs: {
      undergraduate: ["Engineering", "Science", "Social Sciences", "Law"],
      graduate: ["Artificial Intelligence", "Molecular Biology", "European Integration", "International Law"]
    },
    languages: ["Dutch", "English"],
    tuition: "€947-4175/year",
    deadline: "April / June",
    requirements: ["Secondary School Diploma", "Dutch/English Proficiency", "Academic Transcripts", "Motivation Statement"]
  },
  {
    id: 1206,
    name: "Université Libre de Bruxelles",
    city: "Brussels",
    established: "1834",
    img: "https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "French-speaking university in Brussels with strong tradition of free inquiry and research.",
    stats: {
      ranking: "6th Belgium",
      students: "24000+",
      international: "32%",
      programs: "200+"
    },
    programs: {
      undergraduate: ["Political Science", "Economics", "Medicine", "Engineering"],
      graduate: ["International Relations", "Economics", "Public Health", "Computer Science"]
    },
    languages: ["French", "English"],
    tuition: "€835-4175/year",
    deadline: "April / August",
    requirements: ["Secondary School Diploma", "French B2", "Academic Excellence", "European Focus"]
  },
  {
    id: 1207,
    name: "University of Liège",
    city: "Liège",
    established: "1817",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Major public university in the French Community of Belgium with strong engineering programs.",
    stats: {
      ranking: "7th Belgium",
      students: "25000+",
      international: "19%",
      programs: "170+"
    },
    programs: {
      undergraduate: ["Engineering", "Medicine", "Veterinary Medicine", "Law"],
      graduate: ["Aerospace Engineering", "Medicine", "Veterinary Sciences", "Criminology"]
    },
    languages: ["French", "English"],
    tuition: "€835-4175/year",
    deadline: "April / August",
    requirements: ["Secondary School Diploma", "French B2", "Technical Skills for Engineering", "Medical Tests for Medicine"]
  },
  {
    id: 1208,
    name: "Hasselt University",
    city: "Hasselt",
    established: "1971",
    img: "https://images.unsplash.com/photo-1519452639340-94fcedd0098f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Young, innovative university focusing on interdisciplinary research and education.",
    stats: {
      ranking: "8th Belgium",
      students: "7000+",
      international: "16%",
      programs: "40+"
    },
    programs: {
      undergraduate: ["Business Engineering", "Medicine", "Architecture", "Law"],
      graduate: ["Business Engineering", "Biomedical Sciences", "Architecture", "Transportation Sciences"]
    },
    languages: ["Dutch", "English"],
    tuition: "€947-6000/year",
    deadline: "March / June",
    requirements: ["Secondary School Diploma", "Dutch/English Proficiency", "Interdisciplinary Interest", "Innovation Mindset"]
  },
  {
    id: 1209,
    name: "University of Mons",
    city: "Mons",
    established: "2009",
    img: "https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "French-speaking university resulting from merger of University of Mons-Hainaut and Faculty of Engineering.",
    stats: {
      ranking: "9th Belgium",
      students: "7000+",
      international: "15%",
      programs: "60+"
    },
    programs: {
      undergraduate: ["Engineering", "Psychology", "Translation", "Management"],
      graduate: ["Polymer Engineering", "Clinical Psychology", "Translation & Interpretation", "Business Management"]
    },
    languages: ["French", "English"],
    tuition: "€835-4175/year",
    deadline: "April / August",
    requirements: ["Secondary School Diploma", "French B2", "Technical Skills for Engineering", "Language Skills for Translation"]
  },
  {
    id: 1210,
    name: "Artesis Plantijn University College",
    city: "Antwerp",
    established: "2012",
    img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "University college offering professional bachelor's and master's degrees in applied sciences.",
    stats: {
      ranking: "10th Belgium",
      students: "14000+",
      international: "8%",
      programs: "50+"
    },
    programs: {
      undergraduate: ["Teacher Education", "Business Management", "Healthcare", "Social Work"],
      graduate: ["Educational Sciences", "Business Administration", "Nursing", "Social Work"]
    },
    languages: ["Dutch", "English"],
    tuition: "€947-2500/year",
    deadline: "March / June",
    requirements: ["Secondary School Diploma", "Dutch Proficiency", "Practical Skills", "Work Experience for some programs"]
  }
];