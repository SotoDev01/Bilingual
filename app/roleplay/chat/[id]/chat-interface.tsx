// Marcamos este componente como cliente (interactividad del lado del navegador)
'use client'

// Importamos hooks de React
import { useState, useRef, useEffect } from 'react'
// Importamos la función servidor para enviar mensajes
import { sendMessage } from '@/app/actions/chat'
// Importamos componentes de UI
import { Button } from '@/components/ui/button'
// Importamos íconos
import { ArrowLeft, Mic, ChevronUp, ChevronDown, CheckCircle, Lightbulb, PlusCircle, Smile } from 'lucide-react'
// Importamos hook de navegación
import { useRouter } from 'next/navigation'
// Importamos función para finalizar la sesión
import { finishChatSession } from '@/app/actions/roleplay'

// Interfaz para tipificar los mensajes
interface Message {
  id: string
  role: string
  content: string
}

// Componente de interfaz de chat
export default function ChatInterface({ 
  sessionId, 
  initialMessages,
  scenarioTitle,
  aiRole
}: { 
  sessionId: string
  initialMessages: Message[]
  scenarioTitle: string
  aiRole: string
}) {
  // Estado para el input del usuario
  const [input, setInput] = useState('')
  // Estado para almacenar los mensajes del chat
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  // Estado para indicar si se está cargando la respuesta de la IA
  const [isLoading, setIsLoading] = useState(false)
  // Estado para mostrar/ocultar hints
  const [showHints, setShowHints] = useState(false)
  // Referencia al último mensaje para scroll automático
  const bottomRef = useRef<HTMLDivElement>(null)
  // Hook para navegación
  const router = useRouter()
  // Estado para indicar si se está analizando la sesión
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Array con sugerencias de frases útiles
  const hints = [
    "Could you repeat that?",
    "I agree with you.",
    "That sounds interesting.",
    "What do you mean?"
  ]

  // Efecto: actualizar mensajes cuando cambian los iniciales
  useEffect(() => {
    setMessages(initialMessages)
    setIsLoading(false)
  }, [initialMessages])

  // Efecto: hacer scroll automático al último mensaje
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

 // 1. Añade un estado nuevo al principio del componente:
const [error, setError] = useState("");

// 2. Reemplaza la función handleSend por esta:
const handleSend = async (text = input) => {
    if (!text.trim() || isLoading) return
    setError(""); // Limpiar errores

    const userMsg = { id: Date.now().toString(), role: 'user', content: text }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsLoading(true)

    try {
        await sendMessage(sessionId, userMsg.content)
        router.refresh()
    } catch (err) {
        console.error(err);
        setError("Failed to send message. Please check your connection.");
        setIsLoading(false); // Quitar estado de carga
        // Opcional: Podrías eliminar el mensaje optimista aquí si quisieras ser muy estricto
    }
}

  // Función para finalizar la sesión de chat
  const handleFinish = async () => {
    setIsAnalyzing(true);
    try {
      // Llamar acción para finalizar la sesión
      await finishChatSession(sessionId);
      // Redirigir a la página de evaluación
      router.push(`/roleplay/evaluation/${sessionId}`);
    } catch (error) {
      console.error('Error al finalizar la sesión:', error);
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    // Contenedor principal
    <div className="flex flex-col h-screen bg-[#101922] text-white font-sans overflow-hidden">
      {/* Encabezado del chat */}
      <header className="flex items-center justify-between p-4 bg-[#101922] border-b border-white/5 z-20 sticky top-0 backdrop-blur-md">
        {/* Botón atrás */}
        <button onClick={() => router.back()} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors">
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        {/* Información del escenario */}
        <div className="flex flex-col items-center">
          <h1 className="text-sm font-bold tracking-wide">{scenarioTitle}</h1>
          <span className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">Talking with {aiRole}</span>
        </div>
        {/* Botón para finalizar */}
        <Button 
            onClick={handleFinish}
            disabled={isAnalyzing}
            variant="ghost" 
            className="text-[#137fec] hover:text-blue-400 hover:bg-blue-500/10 font-bold text-xs"
        >
            {isAnalyzing ? 'Analyzing...' : 'FINISH'}
        </Button>
      </header>

      {error && (
          <div className="bg-red-500/90 text-white text-xs text-center py-2 px-4 animate-in slide-in-from-top-1 absolute w-full z-10 top-[73px]">
              {error}
          </div>
      )}

      {/* Área principal de mensajes */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6 pb-40">
        {/* Separador de fecha */}
        <div className="flex justify-center my-4">
            <span className="text-xs font-medium text-slate-500 bg-white/5 px-3 py-1 rounded-full border border-white/5">
                Today
            </span>
        </div>

        {/* Mapear y mostrar cada mensaje */}
        {messages.map((msg) => (
          <div key={msg.id} className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
            <div className={`flex max-w-[85%] gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row items-end'}`}>
              
              {/* Avatar del AI (solo para mensajes del AI) */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-lg
                ${msg.role === 'user' ? 'hidden' : 'bg-gradient-to-br from-indigo-500 to-purple-600 border border-white/10'}`}>
                {msg.role === 'user' ? '' : aiRole.charAt(0)}
              </div>

              {/* Contenido del mensaje */}
              <div className="flex flex-col gap-1">
                 {/* Nombre del remitente */}
                 <span className={`text-[10px] text-slate-400 font-medium px-1 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.role === 'user' ? 'You' : aiRole}
                </span>
                {/* Burbuja del mensaje con estilos diferentes para usuario e IA */}
                <div className={`px-5 py-3 text-[15px] leading-relaxed shadow-sm
                  ${msg.role === 'user' 
                    ? 'bg-[#137fec] text-white rounded-[1.2rem] rounded-tr-none shadow-blue-900/20' 
                    : 'bg-[#18181b] text-slate-100 rounded-[1.2rem] rounded-tl-none border border-white/10 shadow-black/20'
                  }`}>
                  {msg.content}
                </div>

                {/* Indicador de "Enviado" (solo para mensajes del usuario) */}
                {msg.role === 'user' && (
                   <div className="flex items-center gap-1 justify-end mr-1 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        <span className="text-[10px] text-green-500 font-medium">Sent</span>
                   </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Indicador de que la IA está escribiendo */}
        {isLoading && (
          <div className="flex items-center gap-2 text-slate-500 text-xs ml-12 animate-pulse">
            <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
            <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
            <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
          </div>
        )}
        {/* Referencia para scroll automático */}
        <div ref={bottomRef} />
      </main>

      {/* Área inferior fija con input y hints */}
      <div className="fixed bottom-0 left-0 w-full z-30">
        
        {/* Botón para mostrar/ocultar hints */}
        <div className="w-full flex justify-center -mb-px relative z-40">
            <button 
                onClick={() => setShowHints(!showHints)}
                className="bg-[#18181b] border-t border-x border-white/10 text-slate-400 hover:text-white shadow-[0_-4px_20px_rgba(0,0,0,0.5)] rounded-t-xl px-6 py-1.5 flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase transition-transform hover:-translate-y-0.5"
            >
                {showHints ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                <span>Hints & Vocabulary</span>
            </button>
        </div>

        {/* Contenedor del input y hints */}
        <div className={`bg-[#101922]/95 backdrop-blur-xl border-t border-white/10 transition-all duration-300 ease-in-out ${showHints ? 'pb-6 pt-2' : 'pb-6 pt-4'}`}>
            
            {/* Sección de hints (se muestra/oculta según showHints) */}
            <div className={`overflow-hidden transition-all duration-300 ${showHints ? 'max-h-20 opacity-100 mb-4' : 'max-h-0 opacity-0'}`}>
                <div className="flex gap-2 overflow-x-auto px-4 pb-2 no-scrollbar">
                    {/* Mapear cada hint como botón */}
                    {hints.map((hint, idx) => (
                        <button 
                            key={idx}
                            onClick={() => setInput(hint)}
                            className="bg-[#18181b] hover:bg-white/10 border border-white/10 text-slate-300 text-xs px-4 py-2 rounded-full whitespace-nowrap transition-colors flex items-center gap-2"
                        >
                            <Lightbulb className="w-3 h-3 text-yellow-500" />
                            {hint}
                        </button>
                    ))}
                </div>
            </div>

            {/* Input de mensaje y botones de acción */}
            <div className="flex items-end gap-2 px-4 max-w-3xl mx-auto">
                {/* Campo de input */}
                <div className="flex-1 bg-[#18181b] rounded-[1.5rem] flex items-center border border-white/10 focus-within:border-[#137fec] transition-colors min-h-[3rem] px-1 shadow-inner">
                    {/* Botón de más opciones */}
                    <button className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors ml-1">
                        <PlusCircle className="w-5 h-5" />
                    </button>
                    {/* Input de texto */}
                    <input 
                        className="bg-transparent border-none text-white placeholder-slate-500 focus:ring-0 flex-1 h-full text-[15px] px-2 outline-none" 
                        placeholder="Type a message..." 
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    {/* Botón de emoji */}
                    <button className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors mr-1">
                        <Smile className="w-5 h-5" />
                    </button>
                </div>
                
                {/* Botón enviar o micrófono según si hay texto */}
                {input.trim() ? (
                    <button 
                        onClick={() => handleSend()}
                        className="w-12 h-12 bg-[#137fec] hover:bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-900/20 active:scale-95 transition-all"
                    >
                        <ArrowLeft className="w-5 h-5 rotate-90" />
                    </button>
                ) : (
                    <button className="w-12 h-12 bg-[#18181b] hover:bg-white/10 border border-white/10 rounded-full flex items-center justify-center text-white shadow-lg active:scale-95 transition-all">
                        <Mic className="w-5 h-5" />
                    </button>
                )}
            </div>
        </div>
      </div>
    </div>
  )
}
