import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"

export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Left: Logo + Name */}
        <div className="flex flex-col">
          <span className="text-2xl font-bold leading-tight">SignBridge</span>
          {/* <span className="text-sm text-muted-foreground">by Danish Qureshi</span> */}
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="font-medium hover:underline">
            Home
          </Link>
          <Link href="/learn" className="font-medium hover:underline">
            Learn Signs
          </Link>
          <Link href="/about" className="font-medium hover:underline">
            About
          </Link>
        </nav>

        {/* Right: Mode Toggle + Practice Button */}
        <div className="flex items-center gap-4">
          <ModeToggle />
          <Button asChild>
            <Link href="/learn">Practice Signs</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
