import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">SignBridge</h3>
            <p className="text-muted-foreground">
              Bridging communication gaps between hearing individuals and the deaf or hard-of-hearing community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/learn" className="text-muted-foreground hover:underline">
                  Learn Signs
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:underline">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Supported Languages */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Supported Languages</h3>
            <ul className="space-y-2">
              <li className="text-muted-foreground">American Sign Language (ASL)</li>
              <li className="text-muted-foreground">Indian Sign Language (ISL)</li>
            </ul>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-8 pt-8 border-t text-center text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} SignBridge. All rights reserved. — Created by{" "}
            <a
              href="https://www.linkedin.com/in/danishqureshi786/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline text-primary font-medium"
            >
              Danish Qureshi
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
