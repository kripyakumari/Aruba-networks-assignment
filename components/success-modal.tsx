/* ===================================== */
/* SUCCESS MODAL COMPONENT               */
/* ===================================== */
/* Beautiful custom modal that displays success message after login/signup */
/* Features: Auto-close animation, smooth transitions, attractive design */

"use client"
import { useEffect } from "react"

interface SuccessModalProps {
  isOpen: boolean /* Controls whether modal is visible */
  message: string /* Success message to display */
  subMessage?: string /* Optional additional message */
  onClose: () => void /* Callback when modal closes */
}

export default function SuccessModal({ isOpen, message, subMessage, onClose }: SuccessModalProps) {
  /* AUTO-CLOSE MODAL AFTER 3 SECONDS */
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose()
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    /* MODAL BACKDROP - Blurred dark overlay */
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
      {/* MODAL CARD - Container with beautiful glass morphism effect */}
      <div className="bg-card border border-border rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 animate-scale-in">
        {/* SUCCESS ICON - Large checkmark in circle */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center animate-bounce">
            <svg className="w-10 h-10 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              {/* Checkmark icon */}
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        {/* SUCCESS MESSAGE - Main text */}
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">Success!</h2>

        {/* MESSAGE TEXT - Detailed message */}
        <p className="text-center text-foreground mb-1">{message}</p>

        {/* OPTIONAL SUB-MESSAGE */}
        {subMessage && <p className="text-center text-muted-foreground text-sm">{subMessage}</p>}

        {/* PROGRESS BAR - Visual countdown to auto-close */}
        <div className="mt-6 h-1 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-green-500 to-green-400 animate-progress-bar"></div>
        </div>

        {/* CLOSE BUTTON - Allow manual close */}
        <button
          onClick={onClose}
          className="w-full mt-4 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300"
        >
          Continue
        </button>
      </div>
    </div>
  )
}
