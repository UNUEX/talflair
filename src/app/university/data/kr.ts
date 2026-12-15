// kr.ts
export const krUniversities = [
  {
    id: 501,
    name: "Seoul National University",
    city: "Seoul",
    established: "1946",
    img: "https://images.unsplash.com/photo-1519452639340-94fcedd0098f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Korea's first national university and the most prestigious institution of higher education.",
    stats: {
      ranking: "1st Korea",
      students: "28000+",
      international: "12%",
      programs: "200+"
    },
    programs: {
      undergraduate: ["Business", "Engineering", "Medicine", "Liberal Arts"],
      graduate: ["International Studies", "Public Administration", "Law", "Environmental Studies"]
    },
    languages: ["Korean", "English"],
    tuition: "KRW 4,000,000-8,000,000/semester",
    deadline: "September / March",
    requirements: ["Korean Language Proficiency TOPIK 3+", "High School Transcripts", "Personal Statement", "Interview"]
  },
  {
    id: 502,
    name: "Korea Advanced Institute of Science and Technology",
    city: "Daejeon",
    established: "1971",
    img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Premier research-oriented science and engineering institution in Korea.",
    stats: {
      ranking: "2nd Korea",
      students: "10000+",
      international: "15%",
      programs: "80+"
    },
    programs: {
      undergraduate: ["Mechanical Engineering", "Computer Science", "Physics", "Biological Sciences"],
      graduate: ["Robotics", "AI", "Quantum Physics", "Nanotechnology"]
    },
    languages: ["Korean", "English"],
    tuition: "KRW 5,000,000-9,000,000/semester",
    deadline: "October / April",
    requirements: ["Math & Science Excellence", "English Proficiency", "Research Experience", "Interview"]
  },
  {
    id: 503,
    name: "Yonsei University",
    city: "Seoul",
    established: "1885",
    img: "https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Private research university and one of Korea's most prestigious institutions.",
    stats: {
      ranking: "3rd Korea",
      students: "38000+",
      international: "18%",
      programs: "250+"
    },
    programs: {
      undergraduate: ["Business", "Medicine", "Engineering", "International Studies"],
      graduate: ["Korean Studies", "Public Health", "Law", "Digital Media"]
    },
    languages: ["Korean", "English"],
    tuition: "KRW 6,000,000-11,000,000/semester",
    deadline: "October / April",
    requirements: ["TOPIK 3+", "English Proficiency", "Academic Transcripts", "Personal Essay"]
  },
  {
    id: 504,
    name: "Korea University",
    city: "Seoul",
    established: "1905",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "One of Korea's oldest and most respected private research universities.",
    stats: {
      ranking: "4th Korea",
      students: "37000+",
      international: "10%",
      programs: "180+"
    },
    programs: {
      undergraduate: ["Law", "Business", "Political Science", "Life Sciences"],
      graduate: ["International Commerce", "Biotechnology", "Public Policy", "Korean Language"]
    },
    languages: ["Korean", "English"],
    tuition: "KRW 5,500,000-10,000,000/semester",
    deadline: "September / March",
    requirements: ["Korean Language Proficiency", "High School GPA 3.0+", "English Test Scores", "Interview"]
  },
  {
    id: 505,
    name: "Pohang University of Science and Technology",
    city: "Pohang",
    established: "1986",
    img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Leading science and technology research university with strong industry connections.",
    stats: {
      ranking: "5th Korea",
      students: "3500+",
      international: "20%",
      programs: "60+"
    },
    programs: {
      undergraduate: ["Chemical Engineering", "Material Science", "Computer Engineering", "Life Sciences"],
      graduate: ["Industrial Management", "Environmental Engineering", "Data Science", "Energy Systems"]
    },
    languages: ["Korean", "English"],
    tuition: "KRW 4,500,000-8,500,000/semester",
    deadline: "October / April",
    requirements: ["STEM Background", "English Proficiency", "Mathematics Skills", "Research Interest"]
  },
  {
    id: 506,
    name: "Sungkyunkwan University",
    city: "Seoul",
    established: "1398",
    img: "https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Oldest university in East Asia, combining tradition with modern education.",
    stats: {
      ranking: "6th Korea",
      students: "35000+",
      international: "8%",
      programs: "150+"
    },
    programs: {
      undergraduate: ["Confucian Studies", "Business", "Engineering", "Pharmacy"],
      graduate: ["Korean History", "Semiconductor Engineering", "Global Business", "Traditional Medicine"]
    },
    languages: ["Korean", "English"],
    tuition: "KRW 5,000,000-9,500,000/semester",
    deadline: "September / March",
    requirements: ["Korean Language Basic Knowledge", "Academic Records", "Personal Statement", "Cultural Adaptability"]
  },
  {
    id: 507,
    name: "Hanyang University",
    city: "Seoul",
    established: "1939",
    img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Comprehensive private university with strengths in engineering and business.",
    stats: {
      ranking: "7th Korea",
      students: "30000+",
      international: "12%",
      programs: "140+"
    },
    programs: {
      undergraduate: ["Architecture", "Business", "Engineering", "Performing Arts"],
      graduate: ["Urban Planning", "International Business", "Biomedical Engineering", "Film Studies"]
    },
    languages: ["Korean", "English"],
    tuition: "KRW 4,800,000-9,000,000/semester",
    deadline: "October / April",
    requirements: ["TOPIK 2+", "English Proficiency", "Portfolio for Arts", "Academic Transcripts"]
  },
  {
    id: 508,
    name: "Ewha Womans University",
    city: "Seoul",
    established: "1886",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "World's largest female educational institute and prestigious women's university.",
    stats: {
      ranking: "8th Korea",
      students: "25000+",
      international: "7%",
      programs: "120+"
    },
    programs: {
      undergraduate: ["Women's Studies", "Design", "Business", "Music"],
      graduate: ["Gender Studies", "Fashion Design", "International Relations", "Education"]
    },
    languages: ["Korean", "English"],
    tuition: "KRW 4,500,000-8,500,000/semester",
    deadline: "September / March",
    requirements: ["Female Applicants Only", "Korean Language Proficiency", "Academic Excellence", "Personal Essay"]
  },
  {
    id: 509,
    name: "Kyung Hee University",
    city: "Seoul",
    established: "1949",
    img: "https://images.unsplash.com/photo-1519452639340-94fcedd0098f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Comprehensive private university known for peace studies and oriental medicine.",
    stats: {
      ranking: "9th Korea",
      students: "34000+",
      international: "9%",
      programs: "130+"
    },
    programs: {
      undergraduate: ["Oriental Medicine", "Hotel Management", "Peace Studies", "International Studies"],
      graduate: ["Traditional Medicine", "Tourism Management", "Global Governance", "Korean Culture"]
    },
    languages: ["Korean", "English"],
    tuition: "KRW 4,200,000-8,000,000/semester",
    deadline: "October / April",
    requirements: ["TOPIK 3+", "English Proficiency", "Medical Background for Medicine", "Cultural Interest"]
  },
  {
    id: 510,
    name: "UNIST (Ulsan National Institute of Science and Technology)",
    city: "Ulsan",
    established: "2007",
    img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Young, dynamic research university specializing in science and technology.",
    stats: {
      ranking: "10th Korea",
      students: "4500+",
      international: "25%",
      programs: "50+"
    },
    programs: {
      undergraduate: ["Energy Engineering", "Biotechnology", "Computer Science", "Design"],
      graduate: ["Battery Technology", "Bioinformatics", "Smart Factory", "Urban Science"]
    },
    languages: ["Korean", "English"],
    tuition: "KRW 4,000,000-7,500,000/semester",
    deadline: "October / April",
    requirements: ["STEM Focus", "English Medium Programs", "Research Potential", "Innovation Projects"]
  }
];