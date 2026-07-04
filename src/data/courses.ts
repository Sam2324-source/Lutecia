export interface Lesson {
  id: string
  title: string
  description: string
  duration: string
  type: "video" | "audio" | "quiz" | "game" | "reading" | "speaking"
  completed?: boolean
  xp: number
}

export interface Module {
  id: string
  title: string
  description: string
  icon: string
  lessons: Lesson[]
  progress?: number
}

export const modules: Module[] = [
  {
    id: "alphabet",
    title: "French Alphabet",
    description: "Master the French alphabet from A to Z with pronunciation guides",
    icon: "A",
    lessons: [
      { id: "a1", title: "Letters A-M", description: "Learn the first half of the alphabet", duration: "15 min", type: "video", xp: 50 },
      { id: "a2", title: "Letters N-Z", description: "Complete the alphabet", duration: "15 min", type: "video", xp: 50 },
      { id: "a3", title: "Pronunciation Practice", description: "Practice each letter's sound", duration: "20 min", type: "audio", xp: 75 },
      { id: "a4", title: "Alphabet Quiz", description: "Test your alphabet knowledge", duration: "10 min", type: "quiz", xp: 100 },
    ],
  },
  {
    id: "greetings",
    title: "Greetings & Introductions",
    description: "Learn how to greet people and introduce yourself in French",
    icon: "👋",
    lessons: [
      { id: "g1", title: "Basic Greetings", description: "Bonjour, Salut, Bonsoir", duration: "20 min", type: "video", xp: 50 },
      { id: "g2", title: "Introducing Yourself", description: "Je m'appelle...", duration: "20 min", type: "audio", xp: 75 },
      { id: "g3", title: "Polite Expressions", description: "S'il vous plaît, Merci", duration: "15 min", type: "reading", xp: 50 },
      { id: "g4", title: "Role-play: First Meeting", description: "Practice a conversation", duration: "25 min", type: "speaking", xp: 100 },
    ],
  },
  {
    id: "numbers",
    title: "Numbers",
    description: "Count from 0 to 1,000,000,000,000 in French",
    icon: "🔢",
    lessons: [
      { id: "n1", title: "Numbers 0-20", description: "Foundation counting", duration: "15 min", type: "video", xp: 50 },
      { id: "n2", title: "Numbers 21-100", description: "Build bigger numbers", duration: "20 min", type: "game", xp: 75 },
      { id: "n3", title: "Numbers 100-1,000,000", description: "Large numbers", duration: "20 min", type: "audio", xp: 75 },
      { id: "n4", title: "Numbers Quiz", description: "Test your counting", duration: "10 min", type: "quiz", xp: 100 },
    ],
  },
  {
    id: "calendar",
    title: "Calendar & Time",
    description: "Days, months, seasons, and telling time",
    icon: "📅",
    lessons: [
      { id: "c1", title: "Days of the Week", description: "Learn les jours de la semaine", duration: "15 min", type: "video", xp: 50 },
      { id: "c2", title: "Months & Seasons", description: "Les mois et les saisons", duration: "15 min", type: "reading", xp: 50 },
      { id: "c3", title: "Telling Time", description: "Learn to tell time in French", duration: "25 min", type: "audio", xp: 75 },
      { id: "c4", title: "Calendar Quiz", description: "Test your knowledge", duration: "10 min", type: "quiz", xp: 100 },
    ],
  },
  {
    id: "vocabulary",
    title: "Everyday Vocabulary",
    description: "Essential words for daily life: family, food, colors, and more",
    icon: "📚",
    lessons: [
      { id: "v1", title: "Family & People", description: "La famille", duration: "20 min", type: "video", xp: 50 },
      { id: "v2", title: "Colors & Shapes", description: "Les couleurs et les formes", duration: "15 min", type: "game", xp: 50 },
      { id: "v3", title: "Food & Drinks", description: "La nourriture", duration: "20 min", type: "audio", xp: 75 },
      { id: "v4", title: "School & Travel", description: "L'école et les voyages", duration: "20 min", type: "reading", xp: 75 },
    ],
  },
  {
    id: "culture",
    title: "French Culture",
    description: "Discover France's geography, festivals, cuisine, and daily life",
    icon: "🇫🇷",
    lessons: [
      { id: "f1", title: "Geography of France", description: "Explore French regions", duration: "25 min", type: "video", xp: 75 },
      { id: "f2", title: "French Festivals", description: "Celebrations in France", duration: "20 min", type: "reading", xp: 50 },
      { id: "f3", title: "French Cuisine", description: "Famous dishes and food culture", duration: "20 min", type: "video", xp: 75 },
      { id: "f4", title: "Daily Life in France", description: "How French people live", duration: "25 min", type: "audio", xp: 100 },
    ],
  },
  {
    id: "grammar",
    title: "Grammar",
    description: "Essential French grammar: être, avoir, present tense, and more",
    icon: "📝",
    lessons: [
      { id: "gr1", title: "Verb Être (To Be)", description: "Conjugation and usage", duration: "25 min", type: "video", xp: 75 },
      { id: "gr2", title: "Verb Avoir (To Have)", description: "Conjugation and usage", duration: "25 min", type: "video", xp: 75 },
      { id: "gr3", title: "Present Tense", description: "Regular -er, -ir, -re verbs", duration: "30 min", type: "reading", xp: 100 },
      { id: "gr4", title: "Passé Composé", description: "Past tense introduction", duration: "30 min", type: "quiz", xp: 100 },
    ],
  },
  {
    id: "sports",
    title: "Sports & Activities",
    description: "Vocabulary for sports, hobbies, and physical activities",
    icon: "⚽",
    lessons: [
      { id: "s1", title: "Popular Sports", description: "Les sports populaires", duration: "15 min", type: "video", xp: 50 },
      { id: "s2", title: "Sports Verbs", description: "Action words for sports", duration: "15 min", type: "game", xp: 50 },
      { id: "s3", title: "Talking About Hobbies", description: "Discuss your interests", duration: "20 min", type: "speaking", xp: 75 },
      { id: "s4", title: "Sports Quiz", description: "Test your sports vocabulary", duration: "10 min", type: "quiz", xp: 100 },
    ],
  },
  {
    id: "tech",
    title: "Modern Technology",
    description: "Contemporary French vocabulary for the digital age",
    icon: "💻",
    lessons: [
      { id: "t1", title: "Computers & Internet", description: "Digital vocabulary", duration: "15 min", type: "reading", xp: 50 },
      { id: "t2", title: "AI & Machine Learning", description: "Modern tech terms", duration: "20 min", type: "video", xp: 75 },
      { id: "t3", title: "Digital Ethics & Safety", description: "Stay safe online", duration: "15 min", type: "quiz", xp: 50 },
      { id: "t4", title: "Tech Vocabulary Quiz", description: "Review tech terms", duration: "10 min", type: "quiz", xp: 100 },
    ],
  },
]

export const frenchCities = [
  { name: "Paris", description: "The City of Light", image: "/placeholder.svg?text=Paris", region: "Île-de-France", unlocked: true },
  { name: "Lyon", description: "Gastronomic Capital", image: "/placeholder.svg?text=Lyon", region: "Auvergne-Rhône-Alpes", unlocked: false },
  { name: "Marseille", description: "Mediterranean Gem", image: "/placeholder.svg?text=Marseille", region: "Provence-Alpes-Côte d'Azur", unlocked: false },
  { name: "Nice", description: "Riviera Paradise", image: "/placeholder.svg?text=Nice", region: "Provence-Alpes-Côte d'Azur", unlocked: false },
  { name: "Bordeaux", description: "Wine Capital", image: "/placeholder.svg?text=Bordeaux", region: "Nouvelle-Aquitaine", unlocked: false },
  { name: "Strasbourg", description: "European Heart", image: "/placeholder.svg?text=Strasbourg", region: "Grand Est", unlocked: false },
  { name: "Toulouse", description: "The Pink City", image: "/placeholder.svg?text=Toulouse", region: "Occitanie", unlocked: false },
  { name: "Lille", description: "Flemish Soul", image: "/placeholder.svg?text=Lille", region: "Hauts-de-France", unlocked: false },
  { name: "Nantes", description: "City of the Dukes", image: "/placeholder.svg?text=Nantes", region: "Pays de la Loire", unlocked: false },
  { name: "Montpellier", description: "Mediterranean Sun", image: "/placeholder.svg?text=Montpellier", region: "Occitanie", unlocked: false },
]

export const landmarks = [
  { name: "Eiffel Tower", location: "Paris", description: "Iconic iron lattice tower built in 1889" },
  { name: "Sacré-Cœur Basilica", location: "Paris", description: "White-domed basilica atop Montmartre" },
  { name: "Champs-Élysées", location: "Paris", description: "Famous avenue stretching from Arc de Triomphe" },
  { name: "Louvre Museum", location: "Paris", description: "World's largest art museum" },
  { name: "Arc de Triomphe", location: "Paris", description: "Monumental arch honoring war victories" },
  { name: "Château de Versailles", location: "Versailles", description: "Grand royal palace and gardens" },
  { name: "Disneyland Paris", location: "Marne-la-Vallée", description: "Magical theme park resort" },
  { name: "Château de Chambord", location: "Chambord", description: "Renaissance castle in Loire Valley" },
]

export const pronunciationScenarios = [
  {
    title: "At School",
    location: "School",
    context: "A student talking to their teacher",
    transcript: "Bonjour madame. Je n'ai pas compris la leçon d'aujourd'hui. Pouvez-vous m'aider, s'il vous plaît ?",
    translation: "Hello ma'am. I didn't understand today's lesson. Can you help me, please?",
    vocabulary: [
      { french: "Bonjour", english: "Hello" },
      { french: "Madame", english: "Ma'am / Mrs." },
      { french: "Compris", english: "Understood" },
      { french: "Leçon", english: "Lesson" },
      { french: "Aider", english: "To help" },
    ],
  },
  {
    title: "At the Market",
    location: "Market",
    context: "A customer buying fruits",
    transcript: "Bonjour, je voudrais trois pommes et deux bananes, s'il vous plaît. C'est combien ?",
    translation: "Hello, I'd like three apples and two bananas, please. How much is it?",
    vocabulary: [
      { french: "Je voudrais", english: "I would like" },
      { french: "Pommes", english: "Apples" },
      { french: "Bananes", english: "Bananas" },
      { french: "Combien", english: "How much" },
    ],
  },
  {
    title: "At the Café",
    location: "Café",
    context: "Ordering at a Parisian café",
    transcript: "Un café crème et un croissant, s'il vous plaît. Je vais m'asseoir près de la fenêtre.",
    translation: "A coffee with cream and a croissant, please. I'll sit near the window.",
    vocabulary: [
      { french: "Café crème", english: "Coffee with cream" },
      { french: "Croissant", english: "Croissant" },
      { french: "Asseoir", english: "To sit" },
      { french: "Fenêtre", english: "Window" },
    ],
  },
  {
    title: "At the Metro",
    location: "Paris Metro",
    context: "Asking for directions",
    transcript: "Excusez-moi, pour aller à la Tour Eiffel, quelle ligne de métro dois-je prendre ?",
    translation: "Excuse me, to go to the Eiffel Tower, which metro line should I take?",
    vocabulary: [
      { french: "Excusez-moi", english: "Excuse me" },
      { french: "Tour Eiffel", english: "Eiffel Tower" },
      { french: "Ligne", english: "Line" },
      { french: "Prendre", english: "To take" },
    ],
  },
  {
    title: "At the Museum",
    location: "Louvre Museum",
    context: "A visitor at the Louvre",
    transcript: "Je voudrais un billet pour le musée, s'il vous plaît. Est-ce qu'il y a une réduction pour les étudiants ?",
    translation: "I'd like a ticket for the museum, please. Is there a discount for students?",
    vocabulary: [
      { french: "Billet", english: "Ticket" },
      { french: "Musée", english: "Museum" },
      { french: "Réduction", english: "Discount" },
      { french: "Étudiants", english: "Students" },
    ],
  },
]
