// ===== CONFIGURATION & DATA =====

// Quiz Questions Bank
const quizQuestions = [
  {
    question: "Apa kepanjangan dari HTML?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlinks Text Making Language"
    ],
    correct: 0,
    points: 10
  },
  {
    question: "Bahasa pemrograman mana yang digunakan untuk web development?",
    options: ["Python", "JavaScript", "Java", "C++"],
    correct: 1,
    points: 10
  },
  {
    question: "Apa fungsi dari CSS?",
    options: [
      "Membuat database",
      "Styling halaman web",
      "Menjalankan server",
      "Membuat algoritma"
    ],
    correct: 1,
    points: 10
  },
  {
    question: "Apa hasil dari 15 + 25?",
    options: ["30", "35", "40", "45"],
    correct: 2,
    points: 10
  },
  {
    question: "Siapa pendiri Microsoft?",
    options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Elon Musk"],
    correct: 1,
    points: 10
  },
  {
    question: "Apa singkatan dari AI?",
    options: [
      "Automated Intelligence",
      "Artificial Intelligence",
      "Advanced Internet",
      "Analog Information"
    ],
    correct: 1,
    points: 15
  },
  {
    question: "Dalam pemrograman, apa itu 'loop'?",
    options: [
      "Fungsi untuk menghapus data",
      "Pengulangan kode",
      "Variabel global",
      "Error handling"
    ],
    correct: 1,
    points: 15
  },
  {
    question: "Apa kepanjangan dari SQL?",
    options: [
      "Simple Query Language",
      "Structured Query Language",
      "Standard Question Logic",
      "System Query List"
    ],
    correct: 1,
    points: 15
  }
];

// Reward Information
const rewardInfo = {
  'matematika-video': { title: 'Video Matematika Dasar', icon: '📐', videos: 5 },
  'inggris-video': { title: 'Video Bahasa Inggris', icon: '🗣️', videos: 7 },
  'python-video': { title: 'Video Python Programming', icon: '🐍', videos: 10 },
  'design-video': { title: 'Video Desain Grafis', icon: '🎨', videos: 12 },
  'marketing-video': { title: 'Video Digital Marketing', icon: '📱', videos: 8 },
  'data-video': { title: 'Video Data Science', icon: '📊', videos: 15 }
};
