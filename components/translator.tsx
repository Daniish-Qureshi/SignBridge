"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Mic, MicOff, Play, RefreshCw, Download, Copy, History } from "lucide-react"
import { SignDisplay } from "@/components/sign-display"
import { translateText } from "@/lib/translator"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useTranslationHistory } from "@/hooks/use-translation-history"
import { TranslationHistoryPanel } from "@/components/translation-history"
import { downloadTranslationAsText, copyTranslationToClipboard } from "@/lib/download-utils"
import { TranslationHistory as TranslationHistoryType } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

export function Translator() {
  const [inputText, setInputText] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [signLanguage, setSignLanguage] = useState("asl")
  const [translatedSigns, setTranslatedSigns] = useState<string[]>([])
  const [isTranslating, setIsTranslating] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [micPermission, setMicPermission] = useState<boolean | null>(null)
  const recognitionRef = useRef<any>(null)
  const isListeningRef = useRef(false)
  const { history, addToHistory, removeFromHistory, clearHistory } = useTranslationHistory()
  const { toast } = useToast()
  
  // Keep ref in sync with state
  useEffect(() => {
    isListeningRef.current = isListening
  }, [isListening])

  useEffect(() => {
    // Check if browser supports speech recognition
    if (typeof window === "undefined") return

    const hasSpeechRecognition = "SpeechRecognition" in window || "webkitSpeechRecognition" in window
    
    if (!hasSpeechRecognition) {
      setMicPermission(false)
      return
    }

    const initializeSpeechRecognition = () => {
      if (recognitionRef.current) return // Already initialized

      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = "en-US"

      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result) => result.transcript)
          .join("")
        setInputText(transcript)
      }

      recognitionRef.current.onerror = (event: any) => {
        const errorType = event?.error || "Unknown error"
        console.error("Speech recognition error:", errorType)

        setIsListening(false)

        if (errorType === "not-allowed") {
          setMicPermission(false)
          toast({
            title: "Microphone Access Denied",
            description: "Please allow microphone access in your browser settings.",
            variant: "destructive",
          })
        } else if (errorType === "no-speech") {
          toast({
            title: "No Speech Detected",
            description: "Please try speaking again.",
          })
        } else if (errorType === "aborted") {
          // Ignore aborted errors (happens on stop)
        } else {
          toast({
            title: "Speech Recognition Error",
            description: `Error: ${errorType}`,
            variant: "destructive",
          })
        }
      }

      recognitionRef.current.onend = () => {
        // Auto-restart if still supposed to be listening
        if (isListeningRef.current) {
          try {
            recognitionRef.current?.start()
          } catch (e) {
            setIsListening(false)
          }
        }
      }
    }

    // Request mic permission
    navigator.mediaDevices?.getUserMedia?.({ audio: true })
      .then(() => {
        setMicPermission(true)
        initializeSpeechRecognition()
      })
      .catch((error) => {
        console.error("Microphone permission denied:", error)
        setMicPermission(false)
        toast({
          title: "Microphone Access Denied",
          description: "Please allow microphone access in your browser settings.",
          variant: "destructive",
        })
      })

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop()
        } catch (e) {
          // Ignore errors on cleanup
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleListening = async () => {
    // Check if speech recognition is available
    if (!recognitionRef.current) {
      toast({
        title: "Speech Recognition Not Ready",
        description: "Please wait for initialization or refresh the page.",
        variant: "destructive",
      })
      return
    }

    if (isListening) {
      try {
        recognitionRef.current.stop()
        setIsListening(false)
      } catch (error) {
        console.error("Failed to stop speech recognition:", error)
        setIsListening(false)
      }
    } else {
      try {
        await recognitionRef.current.start()
        setIsListening(true)
        toast({
          title: "Listening...",
          description: "Speak now to translate your speech.",
        })
      } catch (error: any) {
        console.error("Failed to start speech recognition:", error)
        
        // Handle "already started" error
        if (error.message?.includes("already started")) {
          setIsListening(true)
        } else {
          toast({
            title: "Unable to Start",
            description: "Failed to start voice recognition. Please try again.",
            variant: "destructive",
          })
        }
      }
    }
  }

  const handleTranslate = async () => {
    if (!inputText.trim()) return

    setIsTranslating(true)
    try {
      const signs = await translateText(inputText, signLanguage)
      setTranslatedSigns(signs)
      
      // Add to history
      addToHistory(inputText, signs, signLanguage)
    } catch (error) {
      console.error("Translation error:", error)
    } finally {
      setIsTranslating(false)
    }
  }

  const handleDownload = () => {
    if (translatedSigns.length === 0) return
    
    const item: TranslationHistoryType = {
      id: Date.now().toString(),
      text: inputText,
      signs: translatedSigns,
      language: signLanguage,
      timestamp: Date.now(),
    }
    
    downloadTranslationAsText(item)
    toast({
      title: "Downloaded",
      description: "Translation saved as text file",
    })
  }

  const handleCopy = () => {
    if (translatedSigns.length === 0) return
    
    const item: TranslationHistoryType = {
      id: Date.now().toString(),
      text: inputText,
      signs: translatedSigns,
      language: signLanguage,
      timestamp: Date.now(),
    }
    
    copyTranslationToClipboard(item)
    toast({
      title: "Copied",
      description: "Translation copied to clipboard",
    })
  }

  const handleRestoreFromHistory = (item: TranslationHistoryType) => {
    setInputText(item.text)
    setSignLanguage(item.language)
    setTranslatedSigns(item.signs)
    setShowHistory(false)
  }

  const handleDownloadFromHistory = (item: TranslationHistoryType) => {
    downloadTranslationAsText(item)
    toast({
      title: "Downloaded",
      description: "Translation saved as text file",
    })
  }

  const clearInput = () => {
    setInputText("")
    setTranslatedSigns([])
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-end mb-6">
        <Button
          variant={showHistory ? "default" : "outline"}
          onClick={() => setShowHistory(!showHistory)}
          className="gap-2 shadow-md border-2"
          size="lg"
        >
          <History className="h-5 w-5" />
          {showHistory ? "Hide History" : "📜 View History"}
        </Button>
      </div>

      {showHistory && (
        <div className="mb-6">
          <TranslationHistoryPanel
            history={history}
            onRemove={removeFromHistory}
            onClear={clearHistory}
            onRestore={handleRestoreFromHistory}
            onDownload={handleDownloadFromHistory}
          />
        </div>
      )}

      <Tabs defaultValue="text" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6 h-12">
          <TabsTrigger value="text" className="text-base">📝 Text Input</TabsTrigger>
          <TabsTrigger value="voice" className="text-base">🎤 Voice Input</TabsTrigger>
        </TabsList>

        <TabsContent value="text">
          <Card className="border-2 shadow-lg">
            <CardContent className="pt-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Enter text to translate</h3>
                  <Select value={signLanguage} onValueChange={setSignLanguage}>
                    <SelectTrigger className="w-[200px] border-2">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="asl">🇺🇸 ASL</SelectItem>
                      <SelectItem value="isl">🇮🇳 ISL</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Textarea
                  placeholder="Type your message here... (e.g., 'hello', 'thank you', 'what is your name')"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="min-h-[140px] text-base border-2 focus:ring-2"
                />
                <div className="flex justify-between gap-3">
                  <Button variant="outline" onClick={clearInput} className="border-2">
                    Clear
                  </Button>
                  <Button 
                    onClick={handleTranslate} 
                    disabled={!inputText.trim() || isTranslating}
                    className="shadow-lg px-8"
                    size="lg"
                  >
                    {isTranslating ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Translating...
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-4 w-4" />
                        Translate
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="voice">
          <Card className="border-2 shadow-lg">
            <CardContent className="pt-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Speak to translate</h3>
                  <Select value={signLanguage} onValueChange={setSignLanguage}>
                    <SelectTrigger className="w-[200px] border-2">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="asl">🇺🇸 ASL</SelectItem>
                      <SelectItem value="isl">🇮🇳 ISL</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col items-center justify-center py-10 space-y-5">
                  <div className="relative">
                    <Button
                      onClick={toggleListening}
                      variant={isListening ? "destructive" : "default"}
                      size="lg"
                      disabled={micPermission === false}
                      className={`h-20 w-20 rounded-full shadow-xl transition-all ${
                        isListening ? "animate-pulse" : "hover:scale-105"
                      }`}
                    >
                      {isListening ? <MicOff className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
                    </Button>
                    {isListening && (
                      <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
                      </span>
                    )}
                  </div>
                  <div className="text-center space-y-1">
                    <p className="text-base font-medium">
                      {micPermission === false 
                        ? "❌ Microphone Not Available" 
                        : isListening 
                        ? "🎙️ Listening..." 
                        : "Click microphone to start"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {micPermission === false
                        ? "Please enable microphone in browser settings"
                        : isListening 
                        ? "Speak clearly into your microphone" 
                        : "Make sure your microphone is enabled"}
                    </p>
                  </div>
                </div>
                {inputText && (
                  <div className="bg-gradient-to-r from-muted/50 to-muted p-4 rounded-lg border-2">
                    <p className="text-sm font-semibold mb-2 text-muted-foreground">Recognized speech:</p>
                    <p className="text-base font-medium">{inputText}</p>
                  </div>
                )}
                <div className="flex justify-between gap-3">
                  <Button variant="outline" onClick={clearInput} className="border-2">
                    Clear
                  </Button>
                  <Button 
                    onClick={handleTranslate} 
                    disabled={!inputText.trim() || isTranslating}
                    className="shadow-lg px-8"
                    size="lg"
                  >
                    {isTranslating ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Translating...
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-4 w-4" />
                        Translate
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {translatedSigns.length > 0 && (
        <div className="mt-8 space-y-6">
          <Card className="border-2">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Sign Language Translation</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleCopy} className="gap-2 shadow-sm">
                    <Copy className="h-4 w-4" />
                    Copy
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleDownload} className="gap-2 shadow-sm">
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-muted/50 to-muted p-4 rounded-lg border">
                  <p className="text-sm font-semibold mb-2 text-muted-foreground">Original Text:</p>
                  <p className="text-base font-medium">{inputText}</p>
                </div>
                
                <div className="flex items-center gap-3 flex-wrap">
                  <Badge variant="default" className="text-sm px-3 py-1">
                    {signLanguage === "asl" ? "🇺🇸 American Sign Language" : "🇮🇳 Indian Sign Language"}
                  </Badge>
                  <Badge variant="secondary" className="text-sm px-3 py-1">
                    {translatedSigns.length} {translatedSigns.length === 1 ? "Sign" : "Signs"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <SignDisplay signs={translatedSigns} signLanguage={signLanguage} />
        </div>
      )}
    </div>
  )
}