// Debug utility to check sign availability
export function debugSignPath(word: string, language: string) {
  const path = `/signs/${language}/${word}.gif`
  console.log(`🔍 Checking sign path:`, {
    word,
    language,
    path,
    timestamp: new Date().toISOString()
  })
  return path
}

// List of all available signs for debugging
export const availableSignsASL = [
  "hello", "bored", "bye", "brisk", "confused", "cupid", "fire", "happy",
  "impresed", "goodbye", "thank", "please", "sorry", "yes", "no", "help",
  "learn", "name", "good", "bad", "love", "friend", "family", "work",
  "school", "eat", "drink", "home", "time", "what", "sad", "angry",
  "mother", "father", "brother", "sister"
]

export const availableSignsISL = [
  "hello", "thank", "please", "sorry", "yes", "no", "help", "learn",
  "name", "good", "bad", "love", "friend", "family", "work", "school",
  "eat", "drink", "home", "time"
]
