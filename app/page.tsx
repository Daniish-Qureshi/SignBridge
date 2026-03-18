import { Translator } from "@/components/translator"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="text-center mb-12 space-y-4">
            <div className="inline-block">
              <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Language-to-Sign Translator
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Bridge the communication gap between hearing individuals and the deaf or hard-of-hearing community with
              <span className="font-semibold text-foreground"> real-time translation</span> to sign language.
            </p>
            <div className="flex items-center justify-center gap-4 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span>Live Translation</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="inline-block w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                <span>Voice & Text Support</span>
              </div>
            </div>
          </div>
          <Translator />
        </section>
      </main>
      <Footer />
    </div>
  )
}
