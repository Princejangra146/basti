"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Sun, PenTool, Menu } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/volunteer", label: "Volunteer" },
    { href: "/donate", label: "Donate" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full bg-orange-50/95 backdrop-blur supports-[backdrop-filter]:bg-orange-50/90 border-b border-orange-100">
      <div className="container flex h-16 sm:h-18 md:h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center space-x-2 sm:space-x-3 group">
          <div className="relative">
            {/* Sun rays background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Sun className="h-8 w-8 sm:h-10 md:h-12 text-orange-400 animate-pulse" />
            </div>
            {/* Pen/pencil in center */}
            <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12">
              <PenTool className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-orange-800 z-10" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm sm:text-base md:text-lg font-bold text-orange-900">Basti Ki Pathshala</span>
            <span className="text-xs sm:text-sm text-orange-700 -mt-1">Foundation</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-4 lg:space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-gray-700 transition-colors hover:text-orange-600 relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-gray-700">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-orange-50">
            <div className="flex flex-col space-y-6 mt-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-lg font-medium text-gray-700 transition-colors hover:text-orange-600"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
