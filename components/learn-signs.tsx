"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { getSignGif } from "@/lib/sign-database"
import { Badge } from "@/components/ui/badge"
import { Check, RotateCcw, Trophy } from "lucide-react"

// Categories of signs to learn
const categories = {
  greetings: ["hello", "goodbye", "thank", "please", "sorry"],
  basics: ["yes", "no", "help", "learn", "name"],
  emotions: ["happy", "sad", "angry", "love", "good", "bad"],
  people: ["friend", "family", "mother", "father", "brother", "sister"],
  daily: ["eat", "drink", "home", "work", "school", "time"],
}

interface FlashcardProps {
  word: string
  language: string
  onNext: () => void
}

function Flashcard({ word, language, onNext }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [gifUrl, setGifUrl] = useState<string | null>(null)
  const [imageError, setImageError] = useState(false)

  // Load the GIF when the component mounts
  useEffect(() => {
    const loadGif = async () => {
      setImageError(false)
      const url = await getSignGif(word, language)
      setGifUrl(url)
    }
    loadGif()
  }, [word, language])

  return (
    <Card className="w-full max-w-2xl mx-auto border-2 shadow-xl">
      <CardHeader className="text-center space-y-2">
        <CardTitle className="text-3xl font-bold">
          {isFlipped ? "✅ This is the sign for:" : "🤔 Try to guess this sign"}
        </CardTitle>
        <CardDescription className="text-lg">
          {isFlipped ? "Did you get it right?" : "Watch the sign carefully"}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-6">
        <div className="relative aspect-video w-full max-w-lg bg-gradient-to-br from-muted/50 to-muted rounded-xl flex items-center justify-center border-2 overflow-hidden">
          {gifUrl ? (
            imageError ? (
              <div className="text-center p-8 space-y-3">
                <div className="text-6xl">🖼️</div>
                <p className="text-lg font-semibold">Image not available</p>
                <p className="text-sm text-muted-foreground">Sign: {word}</p>
              </div>
            ) : (
              <img
                src={gifUrl}
                alt={`Sign for ${word}`}
                className="max-h-full max-w-full object-contain p-4"
                onError={() => setImageError(true)}
                loading="eager"
              />
            )
          ) : (
            <div className="text-center p-8">
              <div className="animate-pulse space-y-2">
                <div className="h-4 w-32 bg-muted-foreground/20 rounded mx-auto"></div>
                <p className="text-muted-foreground">Loading sign...</p>
              </div>
            </div>
          )}
        </div>

        {isFlipped && (
          <div className="text-center space-y-3 animate-in fade-in duration-300">
            <h3 className="text-4xl font-extrabold text-primary">{word}</h3>
            <Badge variant="default" className="text-base px-4 py-2">
              {language === "asl" ? "🇺🇸 American Sign Language" : "🇮🇳 Indian Sign Language"}
            </Badge>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between gap-4">
        {!isFlipped ? (
          <Button 
            className="w-full h-14 text-lg shadow-lg" 
            size="lg"
            onClick={() => setIsFlipped(true)}
          >
            👁️ Reveal Word
          </Button>
        ) : (
          <div className="flex w-full gap-4">
            <Button 
              variant="outline" 
              className="w-1/2 h-14 text-lg border-2" 
              size="lg"
              onClick={onNext}
            >
              ⏭️ Next Sign
            </Button>
            <Button 
              className="w-1/2 h-14 text-lg shadow-lg" 
              size="lg"
              onClick={onNext}
            >
              ✅ I Got It!
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}

interface PracticeProps {
  category: string
  words: string[]
  language: string
}

function Practice({ category, words, language }: PracticeProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [completedWords, setCompletedWords] = useState<string[]>([])

  const currentWord = words[currentIndex]

  const handleNext = () => {
    if (!completedWords.includes(currentWord)) {
      setCompletedWords([...completedWords, currentWord])
    }
    setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length)
  }

  const handleReset = () => {
    setCompletedWords([])
    setCurrentIndex(0)
  }

  const progressPercentage = Math.round((completedWords.length / words.length) * 100)
  const isComplete = completedWords.length === words.length

  return (
    <div className="space-y-8">
      <Card className="border-2 shadow-lg">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div className="flex items-center gap-3">
              {isComplete && <Trophy className="h-8 w-8 text-yellow-500 animate-bounce" />}
              <h2 className="text-3xl font-bold capitalize">{category}</h2>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-base px-4 py-2">
                {completedWords.length} / {words.length} completed
              </Badge>
              {completedWords.length > 0 && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleReset}
                  className="gap-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </Button>
              )}
            </div>
          </div>
          <div className="w-full bg-muted rounded-full h-4 overflow-hidden border">
            <div 
              className="bg-gradient-to-r from-green-500 to-green-600 h-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <p className="text-base font-semibold mt-3 text-center">
            {isComplete ? "🎉 Congratulations! You've completed this category!" : `${progressPercentage}% Complete`}
          </p>
        </CardContent>
      </Card>

      <Flashcard word={currentWord} language={language} onNext={handleNext} />

      <Card className="border-2">
        <CardHeader>
          <CardTitle className="text-xl">Word Progress</CardTitle>
          <CardDescription>Track which words you've learned</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {words.map((word) => (
              <div
                key={word}
                className={`p-3 text-center text-sm rounded-lg border-2 font-medium transition-all ${
                  completedWords.includes(word)
                    ? "bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-500"
                    : "bg-muted border-muted-foreground/20 hover:border-primary/50"
                }`}
              >
                {word}
                {completedWords.includes(word) && <Check className="h-4 w-4 inline-block ml-1" />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export function LearnSigns() {
  const [language, setLanguage] = useState("asl")

  return (
    <div className="max-w-5xl mx-auto">
      <Card className="border-2 shadow-lg mb-8">
        <CardContent className="pt-6 pb-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🎯</div>
              <div>
                <h2 className="text-2xl font-bold">Practice Sign Language</h2>
                <p className="text-sm text-muted-foreground">Choose a category to start learning</p>
              </div>
            </div>
            <Tabs value={language} onValueChange={setLanguage}>
              <TabsList className="h-11">
                <TabsTrigger value="asl" className="text-base px-6">🇺🇸 ASL</TabsTrigger>
                <TabsTrigger value="isl" className="text-base px-6">🇮🇳 ISL</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="greetings">
        <TabsList className="grid grid-cols-2 md:grid-cols-5 mb-8 h-auto gap-2 bg-transparent">
          <TabsTrigger value="greetings" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground h-12 text-base border-2">👋 Greetings</TabsTrigger>
          <TabsTrigger value="basics" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground h-12 text-base border-2">📝 Basics</TabsTrigger>
          <TabsTrigger value="emotions" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground h-12 text-base border-2">😊 Emotions</TabsTrigger>
          <TabsTrigger value="people" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground h-12 text-base border-2">👨‍👩‍👧‍👦 People</TabsTrigger>
          <TabsTrigger value="daily" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground h-12 text-base border-2">🏠 Daily Life</TabsTrigger>
        </TabsList>

        {Object.entries(categories).map(([category, words]) => (
          <TabsContent key={category} value={category}>
            <Practice category={category} words={words} language={language} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
