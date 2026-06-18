export const localQuotes = [
  {
    quote: "If you don't like your destiny, don't accept it. Instead, have the courage to change it the way you want it to be.",
    character: "Naruto Uzumaki",
    anime: "Naruto",
    mood: "Motivation"
  },
  {
    quote: "Hard work is worthless for those that don't believe in themselves.",
    character: "Naruto Uzumaki",
    anime: "Naruto",
    mood: "Motivation"
  },
  {
    quote: "People's dreams... have no end!",
    character: "Marshall D. Teach",
    anime: "One Piece",
    mood: "Motivation"
  },
  {
    quote: "If you want to make people dream, you've got to start by believing in that dream yourself!",
    character: "Kouta Hasegawa",
    anime: "Sanrio Boys",
    mood: "Motivation"
  },
  {
    quote: "The only thing we're allowed to do... is to believe that we won't regret the choice we made.",
    character: "Levi Ackerman",
    anime: "Attack on Titan",
    mood: "Discipline"
  },
  {
    quote: "If you begin to regret, you'll dull your future decisions and let others make your choices for you.",
    character: "Erwin Smith",
    anime: "Attack on Titan",
    mood: "Discipline"
  },
  {
    quote: "No matter how hard or painful it is, humans should appreciate what it means to be alive at all.",
    character: "Yato",
    anime: "Noragami",
    mood: "Wisdom"
  },
  {
    quote: "Fear is not evil. It tells you what your weakness is. And once you know your weakness, you can become stronger as well as kinder.",
    character: "Gildarts Clive",
    anime: "Fairy Tail",
    mood: "Wisdom"
  },
  {
    quote: "In this world, wherever there is light - there are also shadows. As long as the concept of winners exists, there must also be losers.",
    character: "Madara Uchiha",
    anime: "Naruto Shippuden",
    mood: "Wisdom"
  },
  {
    quote: "Sometimes you must hurt in order to know, fall in order to grow, lose in order to gain because life's greatest lessons are learnt through pain.",
    character: "Pain (Nagato Uzumaki)",
    anime: "Naruto Shippuden",
    mood: "Wisdom"
  },
  {
    quote: "If you can't find a reason to fight, then you shouldn't be fighting.",
    character: "Akame",
    anime: "Akame ga Kill!",
    mood: "Discipline"
  },
  {
    quote: "A person can change, at the moment when the person wishes to change.",
    character: "Haruhi Fujioka",
    anime: "Ouran High School Host Club",
    mood: "Motivation"
  },
  {
    quote: "Whether a fish lives in a clear stream or a ditch, so long as it continues swimming forward, it will grow up beautifully.",
    character: "Koro-sensei",
    anime: "Assassination Classroom",
    mood: "Motivation"
  },
  {
    quote: "It's not the face that makes someone a monster; it's the choices they make with their lives.",
    character: "Naruto Uzumaki",
    anime: "Naruto",
    mood: "Wisdom"
  },
  {
    quote: "To know sorrow is not terrifying. What is terrifying is to know you cannot go back to happiness you could have.",
    character: "Matsumoto Rangiku",
    anime: "Bleach",
    mood: "Emotional"
  },
  {
    quote: "If it's possible for one person to be hurt by another, then it's possible for that person to be healed by another.",
    character: "Sohma Hatori",
    anime: "Fruits Basket",
    mood: "Emotional"
  },
  {
    quote: "No matter how deep the night, it always turns to day, eventually.",
    character: "Brook",
    anime: "One Piece",
    mood: "Emotional"
  },
  {
    quote: "I want you to be happy. I want you to laugh a lot. I don't know what exactly I'll be able to do for you, but I'll always be by your side.",
    character: "Kagome Higurashi",
    anime: "InuYasha",
    mood: "Emotional"
  },
  {
    quote: "Forgetting is like a wound. The wound may heal, but it has already left a scar.",
    character: "Monkey D. Luffy",
    anime: "One Piece",
    mood: "Emotional"
  },
  {
    quote: "I am the hope of the universe. I am the answer to all living things that cry out for peace.",
    character: "Goku",
    anime: "Dragon Ball Z",
    mood: "Motivation"
  },
  {
    quote: "Reject common sense to make the impossible possible!",
    character: "Kamina",
    anime: "Tengen Toppa Gurren Lagann",
    mood: "Motivation"
  },
  {
    quote: "Discipline is the bridge between goals and accomplishment. A sword is useless without the resolve to swing it.",
    character: "Roronoa Zoro",
    anime: "One Piece",
    mood: "Discipline"
  },
  {
    quote: "To defeat evil, I will become an even greater evil.",
    character: "Lelouch vi Britannia",
    anime: "Code Geass",
    mood: "Discipline"
  },
  {
    quote: "Human beings are strong because we can change ourselves.",
    character: "Saitama",
    anime: "One Punch Man",
    mood: "Motivation"
  },
  {
    quote: "I'll take a potato chip... and EAT IT!",
    character: "Light Yagami",
    anime: "Death Note",
    mood: "Discipline"
  }
];

export const getMoodFromQuote = (quoteText) => {
  const text = quoteText.toLowerCase();
  
  // Keyword mappings
  const motivationKeywords = ["destiny", "courage", "dream", "believe", "strong", "win", "give up", "lose", "try", "fight", "power", "goal", "fail", "forward", "never", "achieve", "climb", "limit", "surpass", "possible", "impossible"];
  const disciplineKeywords = ["work", "hard", "focus", "path", "duty", "rule", "order", "practice", "patient", "silent", "grit", "will", "effort", "resolve", "regret", "choice", "decisions", "sword", "train", "training"];
  const wisdomKeywords = ["truth", "world", "people", "pain", "learn", "life", "death", "human", "change", "knowledge", "reason", "fear", "fool", "wisdom", "weakness", "understand", "monster", "lessons"];
  const emotionalKeywords = ["sad", "happy", "love", "friend", "heart", "smile", "tears", "protect", "lonely", "alone", "together", "warmth", "kind", "feel", "hurt", "healed", "wound", "heal", "sorrow", "laugh", "cry"];

  let scores = { Motivation: 0, Discipline: 0, Wisdom: 0, Emotional: 0 };

  motivationKeywords.forEach(word => {
    if (text.includes(word)) scores.Motivation += 1;
  });
  disciplineKeywords.forEach(word => {
    if (text.includes(word)) scores.Discipline += 1;
  });
  wisdomKeywords.forEach(word => {
    if (text.includes(word)) scores.Wisdom += 1;
  });
  emotionalKeywords.forEach(word => {
    if (text.includes(word)) scores.Emotional += 1;
  });

  // Find category with maximum matches
  let bestMood = "Wisdom"; // Fallback
  let maxScore = 0;

  Object.entries(scores).forEach(([mood, score]) => {
    if (score > maxScore) {
      maxScore = score;
      bestMood = mood;
    }
  });

  return bestMood;
};
