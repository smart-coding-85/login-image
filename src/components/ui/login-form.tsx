import { cn } from "@/lib/utils"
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
import { useState, useEffect } from "react"
import { Eye, EyeOff, Mail, Lock } from "lucide-react"

// Testimonials data
const testimonials = [
  {
    initials: "JD",
    name: "Jane Doe",
    role: "Product Manager",
    quote: "The best platform I've ever used. Intuitive, fast, and secure!",
    rating: 5,
    gradient: "from-blue-400 to-indigo-500"
  },
  {
    initials: "MS",
    name: "Mike Smith",
    role: "Software Engineer",
    quote: "Incredible security features. I trust this platform with all my data.",
    rating: 5,
    gradient: "from-emerald-400 to-cyan-500"
  },
  {
    initials: "AK",
    name: "Anna Kim",
    role: "CEO, TechStart",
    quote: "Switched our entire team here. Best decision we've made this year!",
    rating: 5,
    gradient: "from-purple-400 to-pink-500"
  },
  {
    initials: "RJ",
    name: "Robert Johnson",
    role: "Data Analyst",
    quote: "Lightning fast and the UI is absolutely beautiful. Highly recommend!",
    rating: 5,
    gradient: "from-orange-400 to-red-500"
  }
]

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

// Stats card component
function StatsCard({ 
  value, 
  label
}: { 
  value: string
  label: string
}) {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-white/70 text-sm">{label}</div>
    </div>
  )
}

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0 shadow-2xl border-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          {/* Left side - Login Form */}
          <form className="p-8 md:p-10 flex flex-col justify-center">
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
                <p className="text-muted-foreground text-balance text-sm">
                  Enter your credentials to access your account
                </p>
              </div>
              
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
                <div className="flex items-center mb-1.5">
                  <FieldLabel htmlFor="password" className="text-sm font-medium">
                    Password
                  </FieldLabel>
                  <a
                    href="#"
                    className="ml-auto text-xs text-primary hover:text-primary/80 transition-colors font-medium hover:underline"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                    <Lock className="w-5 h-5" />
                  </div>
                  <Input 
                    id="password" 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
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

              {/* Remember me checkbox */}
              <Field>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative">
                    <input type="checkbox" className="peer sr-only" />
                    <div className="w-5 h-5 border-2 border-muted-foreground/30 rounded-md peer-checked:border-primary peer-checked:bg-primary transition-all duration-200 group-hover:border-primary/50">
                      <svg className="w-full h-full text-white opacity-0 peer-checked:opacity-100 transition-opacity p-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    Remember me for 30 days
                  </span>
                </label>
              </Field>
              
              <Field className="pt-2">
                <Button 
                  type="submit" 
                  className="w-full h-12 rounded-xl text-sm font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  Sign In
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
                Don&apos;t have an account?{" "}
                <a href="/register" className="text-primary font-semibold hover:text-primary/80 transition-colors">
                  Create account
                </a>
              </FieldDescription>
            </FieldGroup>
          </form>
          
          {/* Right side - Awesome Visual */}
          <div className="relative hidden md:flex overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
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
              className="bg-blue-400/30 top-[10%] left-[10%]" 
              size="w-20 h-20"
            />
            <FloatingShape 
              className="bg-indigo-400/40 top-[60%] left-[15%] rounded-full animate-pulse" 
              size="w-14 h-14"
            />
            <FloatingShape 
              className="bg-sky-400/30 top-[20%] right-[15%] rounded-full" 
              size="w-24 h-24"
            />
            <FloatingShape 
              className="bg-cyan-400/40 bottom-[20%] right-[20%] animate-pulse" 
              size="w-16 h-16"
            />
            <FloatingShape 
              className="bg-white/20 top-[40%] left-[40%] rotate-45" 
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
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                
                {/* Text content */}
                <h2 className="text-2xl font-bold text-white text-center mb-3">
                  Secure Platform
                </h2>
                <p className="text-blue-100/80 text-center text-sm leading-relaxed mb-6">
                  Your data is protected with enterprise-grade security. 
                  We use end-to-end encryption to keep your information safe.
                </p>
                
                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <StatsCard value="99.9%" label="Uptime" />
                  <StatsCard value="256-bit" label="Encryption" />
                </div>
              </div>
              
              {/* Testimonials Carousel */}
              <div className="mt-6 max-w-sm">
                <div className="relative overflow-hidden">
                  <div 
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
                  >
                    {testimonials.map((testimonial, index) => (
                      <div 
                        key={index}
                        className="w-full flex-shrink-0 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className={cn(
                            "w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold text-sm",
                            testimonial.gradient
                          )}>
                            {testimonial.initials}
                          </div>
                          <div>
                            <div className="text-white font-semibold text-sm">{testimonial.name}</div>
                            <div className="text-blue-200/60 text-xs">{testimonial.role}</div>
                          </div>
                        </div>
                        <p className="text-blue-50/90 text-sm italic">
                          "{testimonial.quote}"
                        </p>
                        <div className="flex gap-1 mt-2">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
