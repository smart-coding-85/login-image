import { cn } from "@/lib/utils"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react"

// Floating shape component using Tailwind animations
function FloatingShape({ 
  className, 
  size = "w-16 h-16"
}: { 
  className?: string
  size?: string
}) {
  return (
    <div 
      className={cn(
        "absolute rounded-2xl opacity-60 blur-[1px] animate-bounce",
        size,
        className
      )}
    />
  )
}

// Feature card component
function FeatureCard({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 bg-blue-500/30 rounded-xl flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <div className="text-white font-semibold text-sm">{title}</div>
        <div className="text-blue-200/70 text-xs">{description}</div>
      </div>
    </div>
  )
}

export function RegisterForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const passwordsMatch = password && confirmPassword && password === confirmPassword

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0 shadow-2xl border-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          {/* Left side - Awesome Visual */}
          <div className="relative hidden md:flex overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 order-1">
            {/* Overlay pattern */}
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: '32px 32px',
              }}
            />
            
            {/* Pulsing blob background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
            
            {/* Floating shapes with Tailwind animations */}
            <FloatingShape 
              className="bg-blue-400/30 top-[10%] right-[10%]" 
              size="w-20 h-20"
            />
            <FloatingShape 
              className="bg-indigo-400/40 top-[60%] right-[15%] rounded-full animate-pulse" 
              size="w-14 h-14"
            />
            <FloatingShape 
              className="bg-sky-400/30 top-[20%] left-[15%] rounded-full" 
              size="w-24 h-24"
            />
            <FloatingShape 
              className="bg-cyan-400/40 bottom-[20%] left-[20%] animate-pulse" 
              size="w-16 h-16"
            />
            <FloatingShape 
              className="bg-white/20 top-[40%] right-[40%] rotate-45" 
              size="w-12 h-12"
            />
            
            {/* Spinning ring */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-white/20 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white/10 rounded-full animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
            
            {/* Content overlay */}
            <div className="relative z-10 flex flex-col items-center justify-center w-full p-10">
              {/* Glass card with content */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl max-w-sm">
                {/* Icon */}
                <div className="w-16 h-16 bg-blue-500/30 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className="w-8 h-8 text-white"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                
                {/* Text content */}
                <h2 className="text-2xl font-bold text-white text-center mb-3">
                  Join Our Community
                </h2>
                <p className="text-blue-100/80 text-center text-sm leading-relaxed mb-6">
                  Create your account and get access to all features. 
                  Start your journey with us today.
                </p>
                
                {/* Features */}
                <div className="space-y-4">
                  <FeatureCard 
                    icon={
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    }
                    title="Free Forever"
                    description="No credit card required"
                  />
                  <FeatureCard 
                    icon={
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    }
                    title="Instant Access"
                    description="Get started in seconds"
                  />
                  <FeatureCard 
                    icon={
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    }
                    title="Secure & Private"
                    description="Your data is protected"
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Right side - Register Form */}
          <form className="p-8 md:p-10 flex flex-col justify-center order-2">
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Create an account</h1>
                <p className="text-muted-foreground text-balance text-sm">
                  Sign up to get started with your account
                </p>
              </div>
              
              <Field>
                <FieldLabel htmlFor="name" className="text-sm font-medium mb-1.5">
                  Full Name
                </FieldLabel>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                    <User className="w-5 h-5" />
                  </div>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="h-12 pl-11 pr-4 rounded-xl bg-muted/50 dark:bg-white/10 border-2 border-border/50 dark:border-white/20 focus:border-primary focus:bg-background dark:focus:bg-white/5 transition-all duration-200 placeholder:text-muted-foreground/60"
                  />
                  {name && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </Field>
              
              <Field>
                <FieldLabel htmlFor="email" className="text-sm font-medium mb-1.5">
                  Email Address
                </FieldLabel>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 pl-11 pr-4 rounded-xl bg-muted/50 dark:bg-white/10 border-2 border-border/50 dark:border-white/20 focus:border-primary focus:bg-background dark:focus:bg-white/5 transition-all duration-200 placeholder:text-muted-foreground/60"
                  />
                  {email && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </Field>
              
              <Field>
                <FieldLabel htmlFor="password" className="text-sm font-medium mb-1.5">
                  Password
                </FieldLabel>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                    <Lock className="w-5 h-5" />
                  </div>
                  <Input 
                    id="password" 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    required 
                    className="h-12 pl-11 pr-12 rounded-xl bg-muted/50 dark:bg-white/10 border-2 border-border/50 dark:border-white/20 focus:border-primary focus:bg-background dark:focus:bg-white/5 transition-all duration-200 placeholder:text-muted-foreground/60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </Field>
              
              <Field>
                <FieldLabel htmlFor="confirmPassword" className="text-sm font-medium mb-1.5">
                  Confirm Password
                </FieldLabel>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                    <Lock className="w-5 h-5" />
                  </div>
                  <Input 
                    id="confirmPassword" 
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    required 
                    className={cn(
                      "h-12 pl-11 pr-12 rounded-xl bg-muted/50 dark:bg-white/10 border-2 border-border/50 dark:border-white/20 focus:border-primary focus:bg-background dark:focus:bg-white/5 transition-all duration-200 placeholder:text-muted-foreground/60",
                      confirmPassword && !passwordsMatch && "border-red-500/50 focus:border-red-500"
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {confirmPassword && !passwordsMatch && (
                  <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Passwords do not match
                  </p>
                )}
                {passwordsMatch && (
                  <p className="text-xs text-emerald-500 mt-1.5 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    Passwords match
                  </p>
                )}
              </Field>
              
              <Field className="pt-2">
                <Button 
                  type="submit" 
                  className="w-full h-12 rounded-xl text-sm font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  Create Account
                </Button>
              </Field>
              
              <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card text-xs">
                Or continue with
              </FieldSeparator>
              
              <Field className="grid grid-cols-3 gap-3">
                <Button 
                  variant="outline" 
                  type="button"
                  className="group h-11 rounded-xl border-2 hover:border-gray-900 dark:hover:border-white hover:bg-gray-900 dark:hover:bg-white hover:scale-105 hover:shadow-lg hover:shadow-gray-900/25 dark:hover:shadow-white/25 transition-all duration-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 transition-transform duration-300 group-hover:scale-110 group-hover:text-white dark:group-hover:text-gray-900">
                    <path
                      d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="sr-only">Apple</span>
                </Button>
                <Button 
                  variant="outline" 
                  type="button"
                  className="group h-11 rounded-xl border-2 hover:border-[#4285F4] hover:bg-[#4285F4] hover:scale-105 hover:shadow-lg hover:shadow-[#4285F4]/25 transition-all duration-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 transition-transform duration-300 group-hover:scale-110 group-hover:text-white">
                    <path
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="sr-only">Google</span>
                </Button>
                <Button 
                  variant="outline" 
                  type="button"
                  className="group h-11 rounded-xl border-2 hover:border-[#333] dark:hover:border-white hover:bg-[#333] dark:hover:bg-white hover:scale-105 hover:shadow-lg hover:shadow-[#333]/25 dark:hover:shadow-white/25 transition-all duration-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 transition-transform duration-300 group-hover:scale-110 group-hover:text-white dark:group-hover:text-[#333]">
                    <path
                      d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="sr-only">GitHub</span>
                </Button>
              </Field>
              
              <FieldDescription className="text-center text-sm pt-2">
                Already have an account?{" "}
                <Link to="/login" className="text-primary font-semibold hover:text-primary/80 transition-colors">
                  Sign in
                </Link>
              </FieldDescription>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
