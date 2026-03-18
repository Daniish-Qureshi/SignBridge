"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Play, Pause, Gauge } from "lucide-react"
import { getSignGif } from "@/lib/sign-database"

interface SignDisplayProps {
  signs: string[]
  signLanguage: string
}

export function SignDisplay({ signs, signLanguage }: SignDisplayProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentGif, setCurrentGif] = useState<string>("")
  const [playbackSpeed, setPlaybackSpeed] = useState(2000) // milliseconds per sign
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    if (signs.length > 0) {
      loadCurrentGif()
    }
  }, [currentIndex, signs, signLanguage])

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentIndex((prevIndex) => {
          const nextIndex = prevIndex + 1
          if (nextIndex >= signs.length) {
            setIsPlaying(false)
            return prevIndex
          }
          return nextIndex
        })
      }, playbackSpeed)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isPlaying, signs.length, playbackSpeed])

  const loadCurrentGif = async () => {
    if (signs[currentIndex]) {
      setImageError(false)
      const gifUrl = await getSignGif(signs[currentIndex], signLanguage)
      setCurrentGif(gifUrl)
    }
  }

  const goToPrevious = () => {
    setIsPlaying(false)
    setCurrentIndex((prevIndex) => Math.max(0, prevIndex - 1))
  }

  const goToNext = () => {
    setIsPlaying(false)
    setCurrentIndex((prevIndex) => Math.min(signs.length - 1, prevIndex + 1))
  }

  const togglePlayback = () => {
    setIsPlaying(!isPlaying)
  }

  if (signs.length === 0) {
    return null
  }

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border-2 shadow-lg">
        <CardContent className="p-0">
          <div className="relative aspect-video max-h-[500px] flex items-center justify-center bg-gradient-to-br from-muted/50 to-muted">
            {currentGif ? (
              imageError ? (
                <div className="text-center p-8 space-y-3">
                  <div className="text-6xl">🖼️</div>
                  <p className="text-lg font-semibold">Image not available</p>
                  <p className="text-sm text-muted-foreground">Sign: {signs[currentIndex]}</p>
                  <p className="text-xs text-muted-foreground">Path: /signs/{signLanguage}/{signs[currentIndex]}.gif</p>
                </div>
              ) : (
                <img
                  src={currentGif}
                  alt={`Sign for ${signs[currentIndex]}`}
                  className="max-h-full max-w-full object-contain rounded-lg p-4"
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
        </CardContent>
      </Card>

      <div className="flex flex-col items-center space-y-6">
        <Card className="w-full max-w-md border-2">
          <CardContent className="pt-6 pb-4">
            <div className="text-center space-y-2">
              <p className="text-2xl font-bold text-primary">{signs[currentIndex]}</p>
              <div className="flex items-center justify-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  Sign {currentIndex + 1} of {signs.length}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="w-full max-w-md border-2">
          <CardContent className="pt-4 pb-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Gauge className="h-4 w-4 text-primary" />
                  <span>Playback Speed</span>
                </div>
                <Badge variant="outline" className="font-semibold">
                  {playbackSpeed === 1000 ? "⚡ Fast" : playbackSpeed === 1500 ? "🚀 Medium" : playbackSpeed === 2000 ? "✓ Normal" : playbackSpeed === 2500 ? "🐢 Slow" : "🐌 Very Slow"}
                </Badge>
              </div>
              <Slider
                value={[playbackSpeed]}
                onValueChange={(value) => setPlaybackSpeed(value[0])}
                min={1000}
                max={3000}
                step={500}
                className="w-full"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-center gap-3">
          <Button 
            variant="outline" 
            size="lg" 
            onClick={goToPrevious} 
            disabled={currentIndex === 0}
            className="h-12 w-12 rounded-full border-2"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <Button 
            onClick={togglePlayback}
            size="lg"
            className="h-12 px-8 rounded-full shadow-lg"
          >
            {isPlaying ? (
              <>
                <Pause className="mr-2 h-5 w-5" />
                Pause
              </>
            ) : (
              <>
                <Play className="mr-2 h-5 w-5" />
                Play All
              </>
            )}
          </Button>

          <Button 
            variant="outline" 
            size="lg" 
            onClick={goToNext} 
            disabled={currentIndex === signs.length - 1}
            className="h-12 w-12 rounded-full border-2"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
