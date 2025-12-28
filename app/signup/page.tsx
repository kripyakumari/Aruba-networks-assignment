/* ===================================== */
/* SIGNUP PAGE                          */
/* ===================================== */
/* Page for new users to create an account */

"use client"

import Link from "next/link"
import Navbar from "@/components/navbar"
import SignupForm from "@/components/signup-form"

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      {/* Navigation bar */}
      <Navbar />

      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4 sm:px-6 lg:px-8 py-12">
        {/* BACKGROUND DECORATIONS - Blurred orbs for visual interest */}
        {/* Orange orb in top-right corner */}
        <div className="absolute top-32 right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl opacity-40 hidden lg:block"></div>

        {/* Navy orb in bottom-left corner */}
        <div className="absolute bottom-32 left-20 w-64 h-64 bg-secondary/5 rounded-full blur-3xl opacity-40 hidden lg:block"></div>

        {/* FORM CONTAINER - Responsive card with max width */}
        <div className="w-full max-w-md relative z-10">
          {/* GLASSMORPHIC CARD - Frosted glass effect background */}
          <div className="glassmorphism rounded-2xl shadow-2xl p-8 sm:p-10 animate-scale-in">
            {/* HEADER SECTION - Title and description */}
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-bold text-foreground mb-2">Create Account</h1>
              <p className="text-muted-foreground">Join Aruba Networks today</p>
            </div>

            {/* SIGNUP FORM COMPONENT - Imported from components/signup-form.tsx */}
            <SignupForm />

            {/* FOOTER SECTION - Link to login page */}
            <div className="mt-8 text-center border-t border-border pt-6">
              {/* Login link for existing users */}
              <p className="text-muted-foreground text-sm">
                Already have an account?{" "}
                <Link href="/login" className="text-primary font-semibold hover:text-primary/80">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
