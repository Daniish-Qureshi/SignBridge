"use client"

import { TranslationHistory } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Trash2, Clock, Download } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface TranslationHistoryProps {
  history: TranslationHistory[]
  onRemove: (id: string) => void
  onClear: () => void
  onRestore: (item: TranslationHistory) => void
  onDownload: (item: TranslationHistory) => void
}

export function TranslationHistoryPanel({
  history,
  onRemove,
  onClear,
  onRestore,
  onDownload,
}: TranslationHistoryProps) {
  if (history.length === 0) {
    return (
      <Card className="border-2 shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">📜 Translation History</CardTitle>
          <CardDescription className="text-base mt-1">Your recent translations will appear here</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 space-y-3">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-lg font-medium">No translations yet</p>
            <p className="text-sm text-muted-foreground">Start translating to see your history here</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-2 shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl">📜 Translation History</CardTitle>
            <CardDescription className="text-base mt-1">
              {history.length} recent {history.length === 1 ? "translation" : "translations"}
            </CardDescription>
          </div>
          <Button variant="destructive" size="sm" onClick={onClear} className="shadow-md">
            Clear All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-4">
            {history.map((item) => (
              <Card 
                key={item.id} 
                className="cursor-pointer hover:shadow-md hover:border-primary/50 transition-all border-2"
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1" onClick={() => onRestore(item)}>
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <Badge variant="default" className="font-semibold">
                          {item.language === "asl" ? "🇺🇸 ASL" : "🇮🇳 ISL"}
                        </Badge>
                        <Badge variant="secondary">
                          {item.signs.length} {item.signs.length === 1 ? "sign" : "signs"}
                        </Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatDistanceToNow(item.timestamp, { addSuffix: true })}
                        </span>
                      </div>
                      <p className="text-base font-semibold mb-2">{item.text}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.signs.slice(0, 5).join(" • ")}
                        {item.signs.length > 5 && " • ..."}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 hover:bg-primary/10"
                        onClick={(e) => {
                          e.stopPropagation()
                          onDownload(item)
                        }}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 hover:bg-destructive/10 hover:text-destructive"
                        onClick={(e) => {
                          e.stopPropagation()
                          onRemove(item.id)
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
