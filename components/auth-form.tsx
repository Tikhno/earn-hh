"use client"

import { useState } from "react"
import { Phone, Lock, Key, Gift, Eye, EyeOff, Send, Headphones } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type TabType = "signin" | "signup"

export function AuthForm() {
  const [activeTab, setActiveTab] = useState<TabType>("signin")
  const [showPassword, setShowPassword] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [otpCountdown, setOtpCountdown] = useState(0)

  const handleSendOtp = () => {
    setOtpSent(true)
    setOtpCountdown(60)
    const interval = setInterval(() => {
      setOtpCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleTelegramSupport = () => {
    window.open("https://t.me/your_support_channel", "_blank")
  }

  return (
    <div className="min-h-screen flex flex-col bg-background px-6 py-8 pb-24">
      {/* Logo and Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 mb-4">
          <span className="text-2xl font-bold text-primary">EP</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">EarnPro</h1>
        <p className="text-muted-foreground text-sm mt-1">Your Premium Earning Platform</p>
      </div>

      {/* Tab Switcher */}
      <div className="flex bg-secondary rounded-xl p-1 mb-8">
        <button
          onClick={() => setActiveTab("signin")}
          className={cn(
            "flex-1 py-3 text-sm font-medium rounded-lg transition-all duration-300",
            activeTab === "signin"
              ? "bg-primary text-primary-foreground shadow-lg"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Sign In
        </button>
        <button
          onClick={() => setActiveTab("signup")}
          className={cn(
            "flex-1 py-3 text-sm font-medium rounded-lg transition-all duration-300",
            activeTab === "signup"
              ? "bg-primary text-primary-foreground shadow-lg"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Sign Up
        </button>
      </div>

      {/* Form Container */}
      <div className="flex-1">
        <div
          className={cn(
            "transition-all duration-300 ease-in-out",
            activeTab === "signin" ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4 absolute pointer-events-none"
          )}
        >
          {activeTab === "signin" && <SignInForm showPassword={showPassword} setShowPassword={setShowPassword} />}
        </div>
        <div
          className={cn(
            "transition-all duration-300 ease-in-out",
            activeTab === "signup" ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 absolute pointer-events-none"
          )}
        >
          {activeTab === "signup" && (
            <SignUpForm
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              otpSent={otpSent}
              otpCountdown={otpCountdown}
              onSendOtp={handleSendOtp}
            />
          )}
        </div>
      </div>

      {/* Customer Support Button */}
      <button
        onClick={handleTelegramSupport}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-card border border-border px-5 py-3 rounded-full shadow-xl hover:bg-secondary transition-colors"
      >
        <Headphones className="w-5 h-5 text-primary" />
        <span className="text-sm font-medium text-foreground">Customer Support</span>
      </button>
    </div>
  )
}

function SignInForm({
  showPassword,
  setShowPassword,
}: {
  showPassword: boolean
  setShowPassword: (show: boolean) => void
}) {
  return (
    <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
      {/* Mobile Number */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Mobile Number</label>
        <div className="relative">
          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="tel"
            placeholder="Enter your mobile number"
            className="pl-12 h-12 bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
          />
        </div>
      </div>

      {/* Password */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Password</label>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="pl-12 pr-12 h-12 bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Forgot Password */}
      <div className="text-right">
        <button type="button" className="text-sm text-primary hover:underline">
          Forgot Password?
        </button>
      </div>

      {/* Login Button */}
      <Button
        type="submit"
        className="w-full h-12 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
      >
        Login
      </Button>
    </form>
  )
}

function SignUpForm({
  showPassword,
  setShowPassword,
  otpSent,
  otpCountdown,
  onSendOtp,
}: {
  showPassword: boolean
  setShowPassword: (show: boolean) => void
  otpSent: boolean
  otpCountdown: number
  onSendOtp: () => void
}) {
  return (
    <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
      {/* Mobile Number */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Mobile Number</label>
        <div className="relative">
          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="tel"
            placeholder="Enter your mobile number"
            className="pl-12 h-12 bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
          />
        </div>
      </div>

      {/* OTP */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">OTP Verification</label>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Enter OTP"
              maxLength={6}
              className="pl-12 h-12 bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
            />
          </div>
          <Button
            type="button"
            onClick={onSendOtp}
            disabled={otpCountdown > 0}
            className="h-12 px-4 bg-secondary text-secondary-foreground border border-primary/30 hover:bg-primary/20 disabled:opacity-50 transition-colors"
          >
            <Send className="w-4 h-4 mr-2" />
            {otpCountdown > 0 ? `${otpCountdown}s` : "Send"}
          </Button>
        </div>
      </div>

      {/* Password */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Password</label>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Create a strong password"
            className="pl-12 pr-12 h-12 bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Referral Code */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">
          Referral Code <span className="text-xs">(Optional)</span>
        </label>
        <div className="relative">
          <Gift className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Enter referral code"
            className="pl-12 h-12 bg-input border-border/50 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
          />
        </div>
      </div>

      {/* Sign Up Button */}
      <Button
        type="submit"
        className="w-full h-12 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
      >
        Sign Up
      </Button>

      {/* Terms */}
      <p className="text-xs text-center text-muted-foreground">
        By signing up, you agree to our{" "}
        <button type="button" className="text-primary hover:underline">
          Terms of Service
        </button>{" "}
        and{" "}
        <button type="button" className="text-primary hover:underline">
          Privacy Policy
        </button>
      </p>
    </form>
  )
}
