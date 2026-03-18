import { LearnSigns } from "@/components/learn-signs"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function LearnPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="text-center mb-12 space-y-4">
            <div className="inline-block">
              <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                📚 Learn Sign Language
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Practice common signs and phrases to improve your
              <span className="font-semibold text-foreground"> sign language skills</span>.
            </p>
            <div className="flex items-center justify-center gap-4 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="inline-block w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
                <span>Interactive Flashcards</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="inline-block w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                <span>Track Progress</span>
              </div>
            </div>
          </div>
          <LearnSigns />
        </section>
      </main>
      <Footer />
    </div>
  )
}
