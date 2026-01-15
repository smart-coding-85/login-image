import { RegisterForm } from "@/components/ui/register-form"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { useNavigate } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { cn } from "@/utils/theme"

export default function RegisterPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-svh w-full flex flex-col">
      {/* Background with subtle pattern */}
      <div className="fixed inset-0 bg-gradient-to-br from-background via-muted/50 to-background">
        <div 
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/login')}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl",
              "bg-card/80 backdrop-blur-sm border shadow-sm",
              "hover:bg-card hover:shadow-md transition-all duration-300",
              "text-sm font-medium"
            )}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Login</span>
            <span className="sm:hidden">Back</span>
          </button>
          <ThemeToggle />
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6 md:p-10">
        <div className="w-full max-w-sm md:max-w-5xl">
          <RegisterForm />
        </div>
      </main>

    </div>
  )
}
