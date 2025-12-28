/* ===================================== */
/* LOGIN FORM COMPONENT                 */
/* ===================================== */
/* Form for user authentication with email and password */
/* Features: Real-time validation, password visibility toggle, custom success modal */

"use client"

import type React from "react"
import { useState } from "react"
import SuccessModal from "./success-modal"

export default function LoginForm() {
  /* Added comprehensive comments for state management and form logic */

  /* FORM STATE - Email and password inputs */
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  /* UI STATE */
  const [showPassword, setShowPassword] = useState(false) /* Toggle password visibility */
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({}) /* Form validation errors */
  const [loading, setLoading] = useState(false) /* Loading state during submission */
  const [rememberMe, setRememberMe] = useState(false) /* Remember me checkbox state */
  const [showSuccess, setShowSuccess] = useState(false) /* Custom success modal state */
  const [successMessage, setSuccessMessage] = useState("") /* Success message for the modal */

  /* VALIDATION FUNCTION - Checks form inputs before submission */
  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {}

    /* Email validation - check if field is empty and format is valid */
    if (!email) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email"
    }

    /* Password validation - check if field is empty and meets minimum length */
    if (!password) {
      newErrors.password = "Password is required"
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0 /* Return true if no errors */
  }

  /* FORM SUBMISSION HANDLER */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault() /* Prevent page reload on form submission */

    /* Validate before submitting */
    if (!validateForm()) return

    /* Show loading state and simulate API call */
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      /* Show custom success modal instead of alert */
      setSuccessMessage(`Welcome back, ${email}!`)
      setShowSuccess(true)
      /* Reset form after successful submission */
      setEmail("")
      setPassword("")
    }, 1500)
  }

  /* CHECK IF FORM IS VALID FOR BUTTON STATE */
  const isFormValid = email && password && password.length >= 6 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* EMAIL INPUT FIELD */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-semibold text-foreground">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            autoComplete="off" /* Added autocomplete="off" to prevent browser from showing saved emails */
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              /* Clear error when user starts typing */
              if (errors.email) setErrors({ ...errors, email: "" })
            }}
            placeholder="your@email.com"
            className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder-muted-foreground transition-all"
          />
          {/* Show email error message if validation fails */}
          {errors.email && <p className="text-destructive text-xs font-medium animate-slide-up-fade">{errors.email}</p>}
        </div>

        {/* PASSWORD INPUT FIELD */}
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-semibold text-foreground">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"} /* Toggle between text and password type */
              id="password"
              autoComplete="new-password" /* Added autocomplete="new-password" to prevent browser password manager from showing */
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                /* Clear error when user starts typing */
                if (errors.password) setErrors({ ...errors, password: "" })
              }}
              placeholder="Enter your password"
              className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder-muted-foreground transition-all pr-10"
            />

            {/* PASSWORD VISIBILITY TOGGLE BUTTON */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle password visibility"
            >
              {showPassword ? (
                /* Eye icon - shown when password is visible */
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path
                    fillRule="evenodd"
                    d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                /* Eye-slash icon - shown when password is hidden */
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-14-14zM10 4.5a8.973 8.973 0 00-4.843 1.369l1.396 1.396A7 7 0 0110 5.5zm0 9a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
          </div>
          {/* Show password error message if validation fails */}
          {errors.password && (
            <p className="text-destructive text-xs font-medium animate-slide-up-fade">{errors.password}</p>
          )}
        </div>

        {/* REMEMBER ME CHECKBOX */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="remember"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="w-4 h-4 rounded border-border bg-input cursor-pointer accent-primary"
          />
          <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
            Remember me
          </label>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          disabled={!isFormValid || loading} /* Disable button if form invalid or loading */
          className={`w-full py-3 font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 ${
            isFormValid && !loading
              ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg active:scale-95 cursor-pointer" /* Enabled state */
              : "bg-muted text-muted-foreground cursor-not-allowed opacity-60" /* Disabled state */
          }`}
        >
          {loading ? (
            /* Loading state - show spinner and text */
            <>
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Signing In...
            </>
          ) : (
            /* Normal state - show button text */
            "Sign In"
          )}
        </button>
      </form>

      <SuccessModal
        isOpen={showSuccess}
        message={successMessage}
        subMessage="You have successfully signed in!"
        onClose={() => setShowSuccess(false)}
      />
    </>
  )
}
