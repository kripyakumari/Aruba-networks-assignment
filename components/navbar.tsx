/* ===================================== */
/* NAVIGATION BAR COMPONENT             */
/* ===================================== */
/* Sticky header with logo and navigation links */
/* Mobile responsive with hamburger menu for small screens */

"use client"

import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
  /* State to track if mobile menu is open or closed */
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      {/* NAVBAR CONTAINER - Max width wrapper with padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* NAVBAR ROW - Flexbox container for logo and navigation */}
        <div className="flex justify-between items-center h-20">
          {/* LOGO SECTION - Clickable logo linking to home */}
          <Link href="/" className="flex items-center gap-3 group">
            {/* Logo icon - Aruba 'A' in gradient background */}
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all">
              <span className="text-primary-foreground font-bold text-lg">A</span>
            </div>
            {/* Logo text - hidden on small screens for space */}
            <span className="text-xl font-bold text-foreground hidden sm:inline">Aruba</span>
          </Link>

          {/* DESKTOP NAVIGATION - Hidden on mobile (md breakpoint and up) */}
          <div className="hidden md:flex gap-8">
            {/* Home link */}
            <Link href="/" className="text-foreground hover:text-primary font-medium transition-colors">
              Home
            </Link>
            {/* Login link */}
            <Link href="/login" className="text-foreground hover:text-primary font-medium transition-colors">
              Login
            </Link>
            {/* Sign Up link */}
            <Link href="/signup" className="text-foreground hover:text-primary font-medium transition-colors">
              Sign Up
            </Link>
          </div>

          {/* MOBILE MENU BUTTON - Only visible on mobile (hidden on md and up) */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle mobile menu">
            {/* Hamburger icon SVG - three horizontal lines */}
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* MOBILE NAVIGATION MENU - Dropdown shown only when open on mobile */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            {/* Mobile Home link */}
            <Link href="/" className="block px-4 py-2 text-foreground hover:text-primary font-medium">
              Home
            </Link>
            {/* Mobile Login link */}
            <Link href="/login" className="block px-4 py-2 text-foreground hover:text-primary font-medium">
              Login
            </Link>
            {/* Mobile Sign Up link */}
            <Link href="/signup" className="block px-4 py-2 text-foreground hover:text-primary font-medium">
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
