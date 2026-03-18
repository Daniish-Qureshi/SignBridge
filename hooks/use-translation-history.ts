"use client"

import { useState, useEffect } from "react"
import { TranslationHistory } from "@/lib/types"

const STORAGE_KEY = "translation-history"
const MAX_HISTORY_ITEMS = 20

export function useTranslationHistory() {
  const [history, setHistory] = useState<TranslationHistory[]>([])

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setHistory(JSON.parse(stored))
      }
    } catch (error) {
      console.error("Failed to load translation history:", error)
    }
  }, [])

  // Save to localStorage whenever history changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
    } catch (error) {
      console.error("Failed to save translation history:", error)
    }
  }, [history])

  const addToHistory = (text: string, signs: string[], language: string) => {
    const newEntry: TranslationHistory = {
      id: Date.now().toString(),
      text,
      signs,
      language,
      timestamp: Date.now(),
    }

    setHistory((prev) => {
      const updated = [newEntry, ...prev]
      // Keep only the most recent items
      return updated.slice(0, MAX_HISTORY_ITEMS)
    })
  }

  const removeFromHistory = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id))
  }

  const clearHistory = () => {
    setHistory([])
  }

  return {
    history,
    addToHistory,
    removeFromHistory,
    clearHistory,
  }
}
