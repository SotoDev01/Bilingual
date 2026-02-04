import { login, signup } from '@/app/actions/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertCircle } from 'lucide-react'

export default async function LoginPage(props: { searchParams: Promise<{ error?: string }> }) {
  // En Next.js 15 los searchParams son una promesa
  const searchParams = await props.searchParams;
  const error = searchParams.error;

  // Diccionario de errores para mensajes amigables
  let errorMessage = "";
  if (error === 'invalid_credentials') errorMessage = "Invalid email or password. Please try again.";
  else if (error === 'signup_failed') errorMessage = "Sign up failed. This email might be already taken.";
  else if (error) errorMessage = "An unexpected error occurred. Please try again.";

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-sm bg-zinc-900 border-zinc-800 text-white">
        <CardHeader className="space-y-1">
          <div className="w-20 h-20 bg-zinc-800 rounded-lg mx-auto mb-4 flex items-center justify-center text-4xl">
            🇬🇧
          </div>
          <CardTitle className="text-2xl text-center font-bold">Welcome</CardTitle>
          <CardDescription className="text-center text-zinc-400">
            Enter your email to start learning
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form className="space-y-4">
            {/* 🔴 ZONA DE ERROR: Solo se muestra si hay error */}
            {errorMessage && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-md p-3 flex items-start gap-3 text-red-400 text-sm animate-in slide-in-from-top-2">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                placeholder="student@example.com" 
                required 
                className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                name="password" 
                type="password" 
                required 
                className="bg-zinc-800 border-zinc-700 text-white focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div className="flex flex-col gap-3 pt-4">
              <Button formAction={login} className="w-full bg-white text-black hover:bg-zinc-200 font-semibold">
                Login
              </Button>
              <Button formAction={signup} variant="outline" className="w-full border-zinc-700 hover:bg-zinc-800 hover:text-white">
                Create Account
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}