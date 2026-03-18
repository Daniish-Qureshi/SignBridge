import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Break text into words and simple phrases
export function breakIntoWords(text: string): string[] {
  // Remove punctuation and extra spaces
  const cleanText = text
    .replace(/[^\w\s]|_/g, "")
    .replace(/\s+/g, " ")
    .trim()

  // Split by spaces to get individual words
  const words = cleanText.split(" ")

  // In a real application, we would use NLP to identify phrases
  // For this demo, we'll just return individual words
  return words
}

// Detect common phrases in text
export function detectPhrases(text: string, commonPhrases: string[]): string[] {
  const cleanText = text
    .replace(/[^\w\s']|_/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()

  const detectedPhrases: string[] = []
  let remainingText = cleanText

  // Sort phrases by length (longest first) to match longer phrases first
  const sortedPhrases = [...commonPhrases].sort((a, b) => b.length - a.length)

  for (const phrase of sortedPhrases) {
    const normalizedPhrase = phrase.replace(/[^\w\s']|_/g, "").replace(/\s+/g, " ").toLowerCase()
    
    if (remainingText.includes(normalizedPhrase)) {
      // Convert phrase to database format (remove spaces and apostrophes)
      const phraseKey = normalizedPhrase.replace(/\s+/g, "").replace(/'/g, "")
      detectedPhrases.push(phraseKey)
      
      // Remove the matched phrase from remaining text
      remainingText = remainingText.replace(normalizedPhrase, "")
    }
  }

  // If we found phrases, also process remaining words
  if (detectedPhrases.length > 0) {
    const remainingWords = breakIntoWords(remainingText).filter(
      (word) => word.trim() !== "" && !["a", "an", "the", "is", "are", "to", "of", "for", "and", "or"].includes(word)
    )
    return [...detectedPhrases, ...remainingWords]
  }

  return []
}
