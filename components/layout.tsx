import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-background sticky top-0 z-10 border-b">
        <nav className="container mx-auto px-4 py-3 flex flex-wrap justify-between items-center gap-y-2">
          <Link href="/" className="text-xl sm:text-2xl font-bold whitespace-nowrap">
            Nguyen Huy Hieu
            <span className="hidden md:inline text-sm font-normal text-gray-600 ml-2">Software Engineer</span>
          </Link>
          <div className="flex flex-wrap -mx-2 sm:mx-0">
            <Button variant="ghost" size="sm" asChild className="px-2 sm:px-3">
              <Link href="/#about">About</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild className="px-2 sm:px-3">
              <Link href="/#resume">Resume</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild className="px-2 sm:px-3">
              <Link href="/#contact">Contact</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild className="px-2 sm:px-3">
              <Link href="/work-with-me">Work with me</Link>
            </Button>
          </div>
        </nav>
      </header>
      <main className="flex-grow">{children}</main>
      <footer className="bg-background border-t py-4 text-center">
        <p>&copy; {new Date().getFullYear()} Nguyen Huy Hieu. All rights reserved.</p>
      </footer>
    </div>
  )
}

