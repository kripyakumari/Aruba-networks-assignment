/* ===================================== */
/* SIGNUP FORM COMPONENT                */
/* ===================================== */
/* Form for new user registration with email, password, and confirmation */
/* Features: Real-time validation, password strength indicator, password visibility toggle, custom success modal */

"use client"

import type React from "react"
import { useState } from "react"
import SuccessModal from "./success-modal"

export default function SignupForm() {
  /* Added comprehensive comments explaining all state and logic */

  /* FORM STATE - All input fields for signup */
  const [formData, setFormData] = useState({
    fullName: "" /* User's full name */,
    email: "" /* User's email address */,
    password: "" /* Password to create */,
    confirmPassword: "" /* Password confirmation */,
  })

  /* UI STATE */
  const [showPasswords, setShowPasswords] = useState({
    password: false /* Toggle password field visibility */,
    confirmPassword: false /* Toggle confirm password field visibility */,
  })
  const [errors, setErrors] = useState<Record<string, string>>({}) /* Validation error messages */
  const [loading, setLoading] = useState(false) /* Form submission loading state */
  const [passwordStrength, setPasswordStrength] = useState(0) /* Password strength score (0-5) */
  const [showSuccess, setShowSuccess] = useState(false) /* Custom success modal state */
  const [successMessage, setSuccessMessage] = useState("") /* Success message for modal */

  /* CALCULATE PASSWORD STRENGTH */
  /* Evaluates password complexity on a scale of 0-5 */
  const calculatePasswordStrength = (pwd: string) => {
    let strength = 0
    if (pwd.length >= 6) strength++ /* At least 6 characters */
    if (pwd.length >= 10) strength++ /* At least 10 characters */
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength++ /* Mix of uppercase and lowercase */
    if (/\d/.test(pwd)) strength++ /* Contains numbers */
    if (/[^a-zA-Z\d]/.test(pwd)) strength++ /* Contains special characters */
    return strength
  }

  /* HANDLE INPUT CHANGES */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    /* Update form data */
    setFormData((prev) => ({ ...prev, [name]: value }))

    /* Update password strength when password field changes */
    if (name === "password") {
      setPasswordStrength(calculatePasswordStrength(value))
    }

    /* Clear error message when user starts typing in field */
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  /* VALIDATE FORM BEFORE SUBMISSION */
  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    /* Full name validation - cannot be empty or just whitespace */
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required"
    }

    /* Email validation - check if empty and format is valid */
    if (!formData.email) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }

    /* Password validation - check if empty and meets minimum length */
    if (!formData.password) {
      newErrors.password = "Password is required"
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters"
    }

    /* Confirm password validation - check if matches and not empty */
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password"
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match"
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
      setSuccessMessage(`Welcome, ${formData.fullName}!`)
      setShowSuccess(true)
      /* Reset form after successful submission */
      setFormData({ fullName: "", email: "", password: "", confirmPassword: "" })
      setPasswordStrength(0)
    }, 1500)
  }

  /* CHECK IF FORM IS VALID FOR BUTTON STATE */
  const isFormValid =
    formData.fullName &&
    formData.email &&
    formData.password &&
    formData.confirmPassword &&
    formData.password === formData.confirmPassword &&
    formData.password.length >= 6

  /* GET COLOR FOR PASSWORD STRENGTH INDICATOR */
  const getStrengthColor = () => {
    if (passwordStrength <= 2) return "bg-destructive" /* Weak - red */
    if (passwordStrength === 3) return "bg-yellow-500" /* Fair - yellow */
    return "bg-green-500" /* Strong - green */
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* FULL NAME INPUT FIELD */}
        <div className="space-y-2">
          <label htmlFor="fullName" className="text-sm font-semibold text-foreground">
            Full Name
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            autoComplete="off"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder-muted-foreground transition-all"
          />
          {/* Show full name error message if validation fails */}
          {errors.fullName && (
            <p className="text-destructive text-xs font-medium animate-slide-up-fade">{errors.fullName}</p>
          )}
        </div>

        {/* EMAIL INPUT FIELD */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-semibold text-foreground">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="off"
            value={formData.email}
            onChange={handleChange}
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
              type={showPasswords.password ? "text" : "password"} /* Toggle between text and password type */
              id="password"
              name="password"
              autoComplete="new-password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a strong password"
              className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder-muted-foreground transition-all pr-10"
            />

            {/* PASSWORD VISIBILITY TOGGLE BUTTON */}
            <button
              type="button"
              onClick={() => setShowPasswords((prev) => ({ ...prev, password: !prev.password }))}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle password visibility"
            >
              {showPasswords.password ? (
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

          {/* PASSWORD STRENGTH INDICATOR */}
          {formData.password && (
            <div className="mt-2 animate-slide-up-fade">
              {/* Five visual bars showing password strength */}
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full transition-all ${
                      i < passwordStrength ? getStrengthColor() : "bg-muted"
                    }`}
                  />
                ))}
              </div>
              {/* Text description of password strength */}
              <p className="text-xs text-muted-foreground">
                {passwordStrength <= 2 && "Weak password"}
                {passwordStrength === 3 && "Fair password"}
                {passwordStrength >= 4 && "Strong password"}
              </p>
            </div>
          )}

          {/* Show password error message if validation fails */}
          {errors.password && (
            <p className="text-destructive text-xs font-medium animate-slide-up-fade">{errors.password}</p>
          )}
        </div>

        {/* CONFIRM PASSWORD INPUT FIELD */}
        <div className="space-y-2">
          <label htmlFor="confirmPassword" className="text-sm font-semibold text-foreground">
            Confirm Password
          </label>
          <div className="relative">
            <input
              type={showPasswords.confirmPassword ? "text" : "password"} /* Toggle between text and password type */
              id="confirmPassword"
              name="confirmPassword"
              autoComplete="new-password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder-muted-foreground transition-all pr-10"
            />

            {/* PASSWORD VISIBILITY TOGGLE BUTTON */}
            <button
              type="button"
              onClick={() => setShowPasswords((prev) => ({ ...prev, confirmPassword: !prev.confirmPassword }))}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle confirm password visibility"
            >
              {showPasswords.confirmPassword ? (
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
          {/* Show confirm password error message if validation fails */}
          {errors.confirmPassword && (
            <p className="text-destructive text-xs font-medium animate-slide-up-fade">{errors.confirmPassword}</p>
          )}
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
              Creating Account...
            </>
          ) : (
            /* Normal state - show button text */
            "Create Account"
          )}
        </button>
      </form>

      <SuccessModal
        isOpen={showSuccess}
        message={successMessage}
        subMessage="Your account has been created successfully!"
        onClose={() => setShowSuccess(false)}
      />
    </>
  )
}
