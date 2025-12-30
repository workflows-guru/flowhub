"use client"

import Link from "next/link"
import { Search, Menu, GitCompare } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useSession, signIn, signOut } from "next-auth/react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

type AppHeaderProps = {
  searchValue?: string
  onSearchChange?: (value: string) => void
  showSearch?: boolean
}

export default function AppHeader({ searchValue, onSearchChange, showSearch = false }: AppHeaderProps) {
  const { data: session, status } = useSession()

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative w-8 h-8 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                <path d="M13 5v14" />
              </svg>
            </div>
            <span className="inline-block font-bold text-xl bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
              FlowHub
            </span>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link href="/" className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Home
            </Link>
            <Link href="/categories" className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Categories
            </Link>
            <Link href="/compare" className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              <GitCompare className="h-4 w-4 mr-1" />
              Compare
            </Link>
            <Link href="/submit" className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Submit
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <SheetHeader>
                <SheetTitle>FlowHub</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 grid gap-3">
                <Link href="/" className="text-sm font-medium text-gray-700 hover:text-gray-900">Home</Link>
                <Link href="/categories" className="text-sm font-medium text-gray-700 hover:text-gray-900">Categories</Link>
                <Link href="/compare" className="text-sm font-medium text-gray-700 hover:text-gray-900">Compare</Link>
                <Link href="/submit" className="text-sm font-medium text-gray-700 hover:text-gray-900">Submit</Link>
              </nav>
              <div className="mt-6 border-t pt-4">
                {status === "authenticated" ? (
                  <div className="grid gap-2">
                    <span className="text-xs text-gray-600 truncate">{session?.user?.email}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      className="justify-start"
                      onClick={() => signOut({ callbackUrl: "/" })}
                    >
                      Sign out
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="default"
                    size="sm"
                    className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600"
                    onClick={() => signIn("google", { callbackUrl: "/submit" })}
                  >
                    Sign In with Google
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>

          {showSearch && (
            <div className="relative w-full max-w-sm md:max-w-md lg:max-w-lg">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="search"
                placeholder="Search workflow tools..."
                className="w-full rounded-full border border-gray-200 bg-white/70 pl-10 pr-4 h-10 backdrop-blur-sm focus:border-orange-300 focus:ring focus:ring-orange-200 transition-all"
                value={searchValue ?? ""}
                onChange={(e) => onSearchChange?.(e.target.value)}
              />
            </div>
          )}
          {status === "authenticated" ? (
            <div className="hidden md:flex items-center gap-3">
              <span className="text-sm text-gray-700">{session?.user?.email}</span>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() => signOut({ callbackUrl: "/" })}
              >
                Sign out
              </Button>
            </div>
          ) : (
            <Button
              variant="default"
              size="sm"
              className="hidden md:flex rounded-full px-4 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 transition-all duration-300 shadow-md hover:shadow-lg"
              onClick={() => signIn("google", { callbackUrl: "/submit" })}
            >
              Sign In with Google
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
