// sg.ts
export const sgUniversities = [
  {
    id: 901,
    name: "National University of Singapore",
    city: "Singapore",
    established: "1905",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Singapore's flagship university and Asia's top-ranked institution.",
    stats: {
      ranking: "1st Singapore",
      students: "42000+",
      international: "38%",
      programs: "300+"
    },
    programs: {
      undergraduate: ["Business", "Engineering", "Computing", "Life Sciences"],
      graduate: ["Public Policy", "Environmental Management", "Asian Studies", "Data Science"]
    },
    languages: ["English"],
    tuition: "SGD 17,000-50,000/year",
    deadline: "February / October",
    requirements: ["Excellent Academic Grades", "English Proficiency", "Personal Statement", "Interview"]
  },
  {
    id: 902,
    name: "Nanyang Technological University",
    city: "Singapore",
    established: "1991",
    img: "https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Young research-intensive university with strengths in engineering and business.",
    stats: {
      ranking: "2nd Singapore",
      students: "33000+",
      international: "30%",
      programs: "250+"
    },
    programs: {
      undergraduate: ["Engineering", "Business", "Science", "Arts & Social Sciences"],
      graduate: ["Materials Science", "Innovation", "Communication Studies", "Education"]
    },
    languages: ["English"],
    tuition: "SGD 16,000-48,000/year",
    deadline: "February / October",
    requirements: ["Academic Excellence", "Leadership Qualities", "English Proficiency", "Co-curricular Activities"]
  },
  {
    id: 903,
    name: "Singapore Management University",
    city: "Singapore",
    established: "2000",
    img: "https://images.unsplash.com/photo-1519452639340-94fcedd0098f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Specialized university focused on business, management, and social sciences.",
    stats: {
      ranking: "3rd Singapore",
      students: "11000+",
      international: "45%",
      programs: "50+"
    },
    programs: {
      undergraduate: ["Accountancy", "Business Management", "Economics", "Social Sciences"],
      graduate: ["Professional Accountancy", "Wealth Management", "Innovation", "Human Capital Leadership"]
    },
    languages: ["English"],
    tuition: "SGD 20,000-55,000/year",
    deadline: "March / October",
    requirements: ["Academic Performance", "SAT/ACT Scores", "Interview", "Leadership Experience"]
  },
  {
    id: 904,
    name: "Singapore University of Technology and Design",
    city: "Singapore",
    established: "2009",
    img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Fourth autonomous university focusing on technology and design innovation.",
    stats: {
      ranking: "4th Singapore",
      students: "2000+",
      international: "40%",
      programs: "20+"
    },
    programs: {
      undergraduate: ["Architecture", "Engineering", "Information Systems", "Design"],
      graduate: ["Security Design", "Urban Science", "Engineering Systems", "Design Innovation"]
    },
    languages: ["English"],
    tuition: "SGD 18,000-52,000/year",
    deadline: "March / October",
    requirements: ["Mathematics & Science Excellence", "Design Portfolio", "Innovation Projects", "Interview"]
  },
  {
    id: 905,
    name: "Singapore Institute of Technology",
    city: "Singapore",
    established: "2009",
    img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "University focusing on applied learning and industry partnerships.",
    stats: {
      ranking: "5th Singapore",
      students: "8000+",
      international: "15%",
      programs: "40+"
    },
    programs: {
      undergraduate: ["Engineering", "Health Sciences", "Information Technology", "Design"],
      graduate: ["Occupational Therapy", "Sustainable Infrastructure", "Software Engineering", "Hospitality Business"]
    },
    languages: ["English"],
    tuition: "SGD 12,000-35,000/year",
    deadline: "February / September",
    requirements: ["Diploma in Relevant Field", "Work Experience", "English Proficiency", "Industry Relevance"]
  },
  {
    id: 906,
    name: "Singapore University of Social Sciences",
    city: "Singapore",
    established: "1994",
    img: "https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Public university focusing on lifelong learning and adult education.",
    stats: {
      ranking: "6th Singapore",
      students: "15000+",
      international: "10%",
      programs: "70+"
    },
    programs: {
      undergraduate: ["Business", "Humanities", "Social Sciences", "Science & Technology"],
      graduate: ["Gerontology", "Counselling", "Applied Linguistics", "Non-Profit Management"]
    },
    languages: ["English"],
    tuition: "SGD 10,000-30,000/year",
    deadline: "January / July",
    requirements: ["Work Experience", "Academic Records", "Personal Statement", "Interview"]
  },
  {
    id: 907,
    name: "LASALLE College of the Arts",
    city: "Singapore",
    established: "1984",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Leading contemporary arts and design education institution.",
    stats: {
      ranking: "7th Singapore",
      students: "2500+",
      international: "35%",
      programs: "30+"
    },
    programs: {
      undergraduate: ["Fine Arts", "Design Communication", "Fashion", "Music"],
      graduate: ["Art Therapy", "Design Education", "Arts Management", "Asian Art Histories"]
    },
    languages: ["English"],
    tuition: "SGD 15,000-40,000/year",
    deadline: "January / August",
    requirements: ["Portfolio/Audition", "Artistic Talent", "Creative Potential", "Interview"]
  },
  {
    id: 908,
    name: "Nanyang Academy of Fine Arts",
    city: "Singapore",
    established: "1938",
    img: "https://images.unsplash.com/photo-1519452639340-94fcedd0098f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Pioneer arts institution in Singapore with heritage in arts education.",
    stats: {
      ranking: "8th Singapore",
      students: "2000+",
      international: "25%",
      programs: "25+"
    },
    programs: {
      undergraduate: ["Visual Arts", "Performing Arts", "Design & Media", "Art Management"],
      graduate: ["Arts Pedagogy", "Cultural Leadership", "Practice-based Research", "Arts Entrepreneurship"]
    },
    languages: ["English"],
    tuition: "SGD 12,000-35,000/year",
    deadline: "February / September",
    requirements: ["Art Portfolio", "Audition for Performing Arts", "Creative Writing", "Interview"]
  },
  {
    id: 909,
    name: "Temasek Polytechnic",
    city: "Singapore",
    established: "1990",
    img: "https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Leading polytechnic with focus on applied learning and industry relevance.",
    stats: {
      ranking: "9th Singapore",
      students: "13000+",
      international: "5%",
      programs: "50+"
    },
    programs: {
      undergraduate: ["Applied Science", "Business", "Design", "Engineering"],
      graduate: ["Biotechnology", "Business Analytics", "Interactive Media Design", "Mechatronics"]
    },
    languages: ["English"],
    tuition: "SGD 8,000-25,000/year",
    deadline: "January / June",
    requirements: ["O-Level/Equivalent", "Specific Subject Requirements", "Interview", "Aptitude Test"]
  },
  {
    id: 910,
    name: "Republic Polytechnic",
    city: "Singapore",
    established: "2002",
    img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "First educational institution in Singapore to adopt problem-based learning pedagogy.",
    stats: {
      ranking: "10th Singapore",
      students: "14000+",
      international: "4%",
      programs: "40+"
    },
    programs: {
      undergraduate: ["Engineering", "Information Technology", "Health Sciences", "Hospitality"],
      graduate: ["Aeronautical Engineering", "Cybersecurity", "Sports Coaching", "Culinary Management"]
    },
    languages: ["English"],
    tuition: "SGD 7,000-22,000/year",
    deadline: "January / June",
    requirements: ["O-Level/Equivalent", "Problem-solving Skills", "Group Interview", "Learning Portfolio"]
  }
];