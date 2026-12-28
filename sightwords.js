/**
 * Princess Sparkle's Reading Quest — Sight Words Bank
 *
 * 280 unique, kid-friendly Kindergarten & 1st Grade sight words
 * (Dolch Pre-Primer, Primer, 1st Grade & Fry high-frequency words)
 * for the Royal Pet Kitchen flashcard cooking game.
 *
 * Loaded via standard <script src="./sightwords.js"></script> for zero-bundler
 * compatibility with static servers and GitHub Pages.
 */

const SIGHT_WORDS = {
  /* ==========================================================================
     KINDERGARTEN SIGHT WORDS (130 Unique Words — Dolch Pre-Primer & Primer + K)
     ========================================================================== */
  kindergarten: [
    "a", "all", "am", "an", "and", "are", "at", "ate", "away", "be",
    "big", "black", "blue", "brown", "but", "by", "came", "can", "cat", "come",
    "cow", "dad", "day", "did", "do", "dog", "down", "eat", "find", "for",
    "four", "fun", "funny", "get", "go", "good", "got", "green", "had", "has",
    "hat", "have", "he", "help", "her", "here", "him", "his", "hop", "hot",
    "I", "if", "in", "into", "is", "it", "jump", "like", "little", "look",
    "love", "make", "man", "me", "mom", "must", "my", "new", "no", "not",
    "now", "of", "off", "on", "one", "or", "our", "out", "pet", "pig",
    "pink", "play", "please", "pretty", "ran", "red", "ride", "run", "said", "saw",
    "say", "see", "she", "sit", "six", "so", "soon", "sun", "ten", "that",
    "the", "there", "they", "this", "three", "to", "too", "top", "two", "under",
    "up", "us", "want", "was", "we", "well", "went", "what", "where", "white",
    "who", "will", "with", "yellow", "yes", "you", "your", "zoo", "bug", "cup"
  ],

  /* ==========================================================================
     1ST GRADE SIGHT WORDS (150 Unique Words — Dolch 1st Grade + Fry High-Freq)
     ========================================================================== */
  firstGrade: [
    "about", "after", "again", "always", "animal", "another", "any", "around", "as", "ask",
    "back", "ball", "bear", "because", "been", "before", "best", "better", "bird", "boat",
    "book", "both", "boy", "bring", "call", "cake", "carry", "child", "clean", "cloud",
    "cold", "could", "crown", "cut", "dance", "does", "done", "door", "draw", "dream",
    "drink", "duck", "each", "eight", "every", "fall", "far", "fast", "first", "five",
    "flower", "fly", "found", "friend", "frog", "from", "full", "game", "garden", "girl",
    "give", "going", "gold", "great", "grow", "hand", "happy", "heart", "high", "hill",
    "hold", "home", "house", "how", "just", "keep", "kind", "king", "kitten", "know",
    "laugh", "let", "light", "live", "long", "made", "magic", "many", "may", "moon",
    "more", "morning", "much", "name", "near", "never", "next", "nice", "night", "nine",
    "old", "once", "only", "open", "over", "own", "park", "part", "people", "pick",
    "place", "pull", "puppy", "purple", "put", "rain", "read", "right", "round", "seven",
    "shall", "shine", "show", "sing", "sleep", "small", "smile", "snow", "some", "song",
    "star", "stop", "story", "sweet", "take", "tell", "thank", "them", "then", "think",
    "time", "today", "very", "walk", "warm", "water", "were", "when", "which", "would"
  ]
};

if (typeof window !== 'undefined') {
  window.SIGHT_WORDS = SIGHT_WORDS;
}

if (typeof globalThis !== 'undefined') {
  globalThis.SIGHT_WORDS = SIGHT_WORDS;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SIGHT_WORDS;
}
