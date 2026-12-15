// fr.ts
export const frUniversities = [
  {
    id: 1001,
    name: "Sorbonne University",
    city: "Paris",
    established: "2018",
    img: "https://images.unsplash.com/photo-1519452639340-94fcedd0098f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Merger of Paris-Sorbonne University and Pierre and Marie Curie University, creating a comprehensive research university.",
    stats: {
      ranking: "1st France",
      students: "55000+",
      international: "22%",
      programs: "400+"
    },
    programs: {
      undergraduate: ["Humanities", "Science", "Medicine", "Engineering"],
      graduate: ["French Literature", "Mathematics", "Public Health", "Computer Science"]
    },
    languages: ["French", "English"],
    tuition: "€170-3770/year",
    deadline: "January / April",
    requirements: ["Baccalauréat/Equivalent", "French B2/C1", "Academic Transcripts", "Motivation Letter"]
  },
  {
    id: 1002,
    name: "PSL University",
    city: "Paris",
    established: "2010",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Research-intensive university combining prestigious institutions in arts, sciences, and engineering.",
    stats: {
      ranking: "2nd France",
      students: "17000+",
      international: "25%",
      programs: "150+"
    },
    programs: {
      undergraduate: ["Arts", "Science", "Economics", "Social Sciences"],
      graduate: ["Fine Arts", "Physics", "Economics", "Archaeology"]
    },
    languages: ["French", "English"],
    tuition: "€200-6000/year",
    deadline: "December / March",
    requirements: ["Academic Excellence", "French/English Proficiency", "Entrance Exams", "Portfolio for Arts"]
  },
  {
    id: 1003,
    name: "École Polytechnique",
    city: "Palaiseau",
    established: "1794",
    img: "https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "France's most prestigious engineering school, known as 'X', with military and civilian programs.",
    stats: {
      ranking: "3rd France",
      students: "3000+",
      international: "40%",
      programs: "30+"
    },
    programs: {
      undergraduate: ["Engineering", "Mathematics", "Physics", "Computer Science"],
      graduate: ["Aerospace", "Data Science", "Energy", "Economics"]
    },
    languages: ["French", "English"],
    tuition: "€12000-15000/year",
    deadline: "October / January",
    requirements: ["Highly Competitive Entrance Exam", "Mathematics Excellence", "French B2", "Physical Fitness"]
  },
  {
    id: 1004,
    name: "University of Paris",
    city: "Paris",
    established: "2019",
    img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Merger of Paris Descartes and Paris Diderot universities, focusing on health, science, and humanities.",
    stats: {
      ranking: "4th France",
      students: "64000+",
      international: "18%",
      programs: "350+"
    },
    programs: {
      undergraduate: ["Medicine", "Law", "Humanities", "Science"],
      graduate: ["Public Health", "Law", "Linguistics", "Biology"]
    },
    languages: ["French", "English"],
    tuition: "€170-3770/year",
    deadline: "January / April",
    requirements: ["Baccalauréat/Equivalent", "French B2", "Specific Prerequisites", "Health Certificate for Medicine"]
  },
  {
    id: 1005,
    name: "CentraleSupélec",
    city: "Gif-sur-Yvette",
    established: "2015",
    img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Merger of École Centrale Paris and Supélec, top engineering school in France.",
    stats: {
      ranking: "5th France",
      students: "4500+",
      international: "35%",
      programs: "25+"
    },
    programs: {
      undergraduate: ["Electrical Engineering", "Mechanical Engineering", "Computer Science", "Mathematics"],
      graduate: ["Energy Systems", "Telecommunications", "Robotics", "Business Engineering"]
    },
    languages: ["French", "English"],
    tuition: "€15000-18000/year",
    deadline: "November / February",
    requirements: ["Competitive Entrance Exam", "Strong Mathematics", "French/English Proficiency", "Technical Skills"]
  },
  {
    id: 1006,
    name: "Sciences Po",
    city: "Paris",
    established: "1872",
    img: "https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "France's leading institution for social sciences, political science, and international relations.",
    stats: {
      ranking: "6th France",
      students: "14000+",
      international: "49%",
      programs: "40+"
    },
    programs: {
      undergraduate: ["Political Science", "Economics", "Law", "History"],
      graduate: ["International Affairs", "Public Policy", "Journalism", "Urban Planning"]
    },
    languages: ["French", "English"],
    tuition: "€0-14350/year",
    deadline: "January / April",
    requirements: ["Competitive Entrance Exam", "French C1/English C1", "Current Affairs Knowledge", "Interview"]
  },
  {
    id: 1007,
    name: "University of Lyon",
    city: "Lyon",
    established: "2009",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Community of universities and higher education institutions in Lyon.",
    stats: {
      ranking: "7th France",
      students: "140000+",
      international: "15%",
      programs: "600+"
    },
    programs: {
      undergraduate: ["Medicine", "Law", "Science", "Humanities"],
      graduate: ["Virology", "Culinary Arts", "Textile Engineering", "Ancient History"]
    },
    languages: ["French", "English"],
    tuition: "€170-3770/year",
    deadline: "January / April",
    requirements: ["Baccalauréat/Equivalent", "French B2", "Academic Records", "Regional Focus"]
  },
  {
    id: 1008,
    name: "University of Toulouse",
    city: "Toulouse",
    established: "2007",
    img: "https://images.unsplash.com/photo-1519452639340-94fcedd0098f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Major university community in southern France with focus on aerospace and space sciences.",
    stats: {
      ranking: "8th France",
      students: "110000+",
      international: "14%",
      programs: "500+"
    },
    programs: {
      undergraduate: ["Aerospace Engineering", "Computer Science", "Economics", "Agriculture"],
      graduate: ["Space Science", "Aeronautics", "Agronomy", "Economics"]
    },
    languages: ["French", "English"],
    tuition: "€170-3770/year",
    deadline: "January / April",
    requirements: ["Baccalauréat/Equivalent", "French B2", "STEM Background for Engineering", "Technical Interest"]
  },
  {
    id: 1009,
    name: "University of Strasbourg",
    city: "Strasbourg",
    established: "1538",
    img: "https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Historic university with strong European and international focus.",
    stats: {
      ranking: "9th France",
      students: "52000+",
      international: "20%",
      programs: "400+"
    },
    programs: {
      undergraduate: ["European Studies", "Chemistry", "Theology", "Political Science"],
      graduate: ["European Law", "Chemistry", "Protestant Theology", "International Relations"]
    },
    languages: ["French", "English", "German"],
    tuition: "€170-3770/year",
    deadline: "January / April",
    requirements: ["Baccalauréat/Equivalent", "French B2", "European Interest", "Multilingual Skills"]
  },
  {
    id: 1010,
    name: "HEC Paris",
    city: "Jouy-en-Josas",
    established: "1881",
    img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Top business school in France and one of Europe's most prestigious.",
    stats: {
      ranking: "10th France",
      students: "4500+",
      international: "52%",
      programs: "20+"
    },
    programs: {
      undergraduate: ["Business Administration", "Management", "Economics"],
      graduate: ["MBA", "Executive Education", "Finance", "Marketing"]
    },
    languages: ["French", "English"],
    tuition: "€18000-50000/year",
    deadline: "Rolling",
    requirements: ["GMAT/GRE Scores", "Work Experience", "French/English Proficiency", "Leadership Potential"]
  }
];