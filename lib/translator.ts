// This is a simplified translation service that would normally use AI/ML
// For this demo, we'll use a predefined set of phrases and words

import { breakIntoWords, detectPhrases } from "./utils"

// Common phrases that should be treated as single signs
const COMMON_PHRASES = [
  "what is your name",
  "what are you doing",
  "are you all right",
  "i dont know",
  "i will help you",
  "please help me",
  "your welcome",
  "you're welcome",
  "i am fine",
  "nice to meet you",
  "are you hearing",
  "i understand",
  "i dont understand",
  "thank you",
  "love you",
]

// In a real application, this would be connected to a proper NLP model
export async function translateText(text: string, language = "asl"): Promise<string[]> {
  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const lowerText = text.toLowerCase()
  
  // First, try to detect common phrases
  const phrases = detectPhrases(lowerText, COMMON_PHRASES)
  
  if (phrases.length > 0) {
    return phrases
  }

  // If no phrases detected, break into words
  const words = breakIntoWords(lowerText)

  // Filter out words that don't have sign equivalents
  // In a real app, this would be handled by the ML model
  const validSigns = words.filter(
    (word) => word.trim() !== "" && !["a", "an", "the", "is", "are", "to", "of", "for", "and", "or"].includes(word),
  )

  return validSigns
}
