// Importamos las funciones de autenticación (login y signup)
import { login, signup } from '@/app/actions/auth'
// Importamos componentes de UI reutilizables
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'


// Componente de la página de login
export default function LoginPage() {
  return (
    // Contenedor principal con fondo oscuro
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4">
      
      {/* Tarjeta principal del formulario de login */}
      <Card className="w-full max-w-sm bg-zinc-900 border-zinc-800 text-white">
        {/* Encabezado de la tarjeta */}
        <CardHeader className="space-y-1">
          {/* Placeholder del logo */}
          <div className="w-20 h-20 bg-zinc-800 rounded-lg mx-auto mb-4 flex items-center justify-center text-zinc-500">
            Logo
          </div>
          {/* Título principal */}
          <CardTitle className="text-2xl text-center font-bold">Login</CardTitle>
          {/* Descripción o subtítulo */}
          <CardDescription className="text-center text-zinc-400">
            Enter your email to start learning
          </CardDescription>
        </CardHeader>
        
        {/* Contenido con el formulario */}
        <CardContent>
          {/* Formulario de login */}
          <form className="space-y-4">
            {/* Campo de email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                placeholder="m@example.com" 
                required 
                className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
              />
            </div>
            
            {/* Campo de contraseña */}
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                name="password" 
                type="password" 
                required 
                className="bg-zinc-800 border-zinc-700 text-white"
              />
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col gap-3 pt-4">
              {/* Botón de login que ejecuta la función login */}
              <Button formAction={login} className="w-full bg-white text-black hover:bg-zinc-200">
                Login
              </Button>
              
              {/* Botón de signup que ejecuta la función signup */}
              <Button formAction={signup} variant="outline" className="w-full border-zinc-700 hover:bg-zinc-800 hover:text-white">
                Sign Up (Crear cuenta)
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
