/* ===================================== */
/* HOME PAGE                            */
/* ===================================== */
/* Landing page with hero section, CTA buttons, and company stats */

"use client"

import Link from "next/link"
import { useState } from "react"
import Navbar from "@/components/navbar"

export default function HomePage() {
  /* State to track button hover for visual feedback */
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      {/* Navigation bar - sticky at top */}
      <Navbar />

      {/* Main content area - centered with min height */}
      <main className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl w-full mx-auto text-center animate-slide-up-fade">
          {/* DECORATIVE BACKGROUND ELEMENTS */}
          {/* Blurred orange orb in top-right - visible only on large screens */}
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-40 hidden lg:block"></div>

          {/* Blurred navy orb in bottom-left - visible only on large screens */}
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-40 hidden lg:block"></div>

          {/* MAIN CONTENT CONTAINER - positioned above background decorations */}
          <div className="relative z-10">
            {/* BADGE - Shows enterprise category */}
            <div className="inline-block mb-6 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full backdrop-blur-sm">
              <p className="text-sm font-medium text-primary">Enterprise Networking Solutions</p>
            </div>

            {/* MAIN HEADING - Large typography for impact */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-foreground leading-tight text-balance">
              Welcome to <span className="text-primary">Aruba Networks</span>
            </h1>

            {/* SUBHEADING - Company tagline */}
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
              Secure. Scalable. Smart Networking Solutions.
            </p>

            {/* DESCRIPTION - Longer explanation of product value */}
            <p className="text-base sm:text-lg text-muted-foreground mb-12 text-balance max-w-2xl mx-auto">
              Experience a seamless and secure authentication system built with modern UI principles and
              enterprise-grade security.
            </p>

            {/* CTA BUTTONS - Primary and secondary action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {/* Login button - Primary action */}
              <Link href="/login">
                <button
                  className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/90 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 cursor-pointer"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  Login
                </button>
              </Link>

              {/* Sign Up button - Secondary action (outlined style) */}
              <Link href="/signup">
                <button className="px-8 py-4 bg-transparent border-2 border-secondary text-secondary font-semibold rounded-full hover:bg-secondary/10 hover:scale-105 active:scale-95 cursor-pointer">
                  Sign Up
                </button>
              </Link>
            </div>

            {/* STATS SECTION - Trust indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-20 pt-20 border-t border-border">
              {/* Stat 1 - Uptime guarantee */}
              <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
                <p className="text-muted-foreground">Uptime Guarantee</p>
              </div>

              {/* Stat 2 - Encryption strength */}
              <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
                <div className="text-3xl font-bold text-primary mb-2">256-bit</div>
                <p className="text-muted-foreground">Encryption</p>
              </div>

              {/* Stat 3 - Support availability */}
              <div className="animate-fade-in" style={{ animationDelay: "0.6s" }}>
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <p className="text-muted-foreground">Support</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
