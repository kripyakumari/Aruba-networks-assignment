/* ===================================== */
/* LOGIN PAGE                           */
/* ===================================== */
/* Page for existing users to sign in with email and password */

"use client"

import Link from "next/link"
import Navbar from "@/components/navbar"
import LoginForm from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      {/* Navigation bar */}
      <Navbar />

      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4 sm:px-6 lg:px-8 py-12">
        {/* BACKGROUND DECORATIONS - Blurred orbs for visual interest (desktop only) */}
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
              <h1 className="text-3xl font-bold text-foreground mb-2">Welcome Back</h1>
              <p className="text-muted-foreground">Sign in to your Aruba Networks account</p>
            </div>

            {/* LOGIN FORM COMPONENT - Imported from components/login-form.tsx */}
            <LoginForm />

            {/* FOOTER SECTION - Links to signup and forgot password */}
            <div className="mt-8 text-center border-t border-border pt-6">
              {/* Sign up link for new users */}
              <p className="text-muted-foreground text-sm mb-2">
                Don't have an account?{" "}
                <Link href="/signup" className="text-primary font-semibold hover:text-primary/80">
                  Sign up
                </Link>
              </p>

              {/* Forgot password link */}
              <Link href="#" className="text-primary text-sm hover:text-primary/80 font-medium">
                Forgot your password?
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
