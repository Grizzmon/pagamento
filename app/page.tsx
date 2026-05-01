"use client"

import { useEffect, useState } from "react"
import { Check } from "lucide-react"
import Script from "next/script"

declare global {
  interface Window {
    fbq: (...args: unknown[]) => void
  }
}

const loadingMessages = [
  "Processando...",
  "Desbloqueando...",
  "Quase pronto..."
]

export default function CheckoutSuccessPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [showContent, setShowContent] = useState(false)
  const [loadingIndex, setLoadingIndex] = useState(0)

  useEffect(() => {
    // Sequencia de mensagens de loading
    const messageInterval = setInterval(() => {
      setLoadingIndex((prev) => {
        if (prev < loadingMessages.length - 1) {
          return prev + 1
        }
        return prev
      })
    }, 1000)

    // Timer principal para terminar o loading
    const timer = setTimeout(() => {
      clearInterval(messageInterval)
      setIsLoading(false)
      setTimeout(() => {
        setShowContent(true)
        // Dispara evento Purchase do Meta Pixel
        if (typeof window !== "undefined" && window.fbq) {
          window.fbq("track", "Purchase")
        }
        // Envia email de notificacao
        fetch("/api/send-email", { method: "POST" }).catch(() => {})
      }, 100)
    }, 3500)

    return () => {
      clearTimeout(timer)
      clearInterval(messageInterval)
    }
  }, [])

  const handleWhatsAppClick = () => {
    const phoneNumber = "258842118909"
    const message = encodeURIComponent("Já fiz a compra")
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <>
      {/* Meta Pixel */}
      <Script id="facebook-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '829061486173119');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src="https://www.facebook.com/tr?id=829061486173119&ev=PageView&noscript=1"
          alt=""
        />
      </noscript>

      <main className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900">
        <div className="w-full max-w-md">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center space-y-6 animate-in fade-in duration-500">
              {/* Spinner */}
              <div className="relative">
                <div className="w-16 h-16 border-4 border-emerald-500/30 rounded-full"></div>
                <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-emerald-500 rounded-full animate-spin"></div>
              </div>
              
              {/* Loading Text com sequencia */}
              <p className="text-white/90 text-lg font-medium tracking-wide transition-all duration-300">
                {loadingMessages[loadingIndex]}
              </p>
              
              {/* Progress Bar */}
              <div className="w-48 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full animate-progress"></div>
              </div>
            </div>
          ) : (
            <div 
              className={`flex flex-col items-center justify-center space-y-8 transition-all duration-700 ${
                showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              {/* Success Circle with Check */}
              <div className="relative">
                <div 
                  className={`w-28 h-28 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-2xl shadow-emerald-500/40 transition-transform duration-500 ${
                    showContent ? "scale-100" : "scale-50"
                  }`}
                >
                  <Check 
                    className={`w-14 h-14 text-white stroke-[3] transition-all duration-700 delay-300 ${
                      showContent ? "opacity-100 scale-100" : "opacity-0 scale-50"
                    }`}
                  />
                </div>
                {/* Glow effect */}
                <div className="absolute inset-0 w-28 h-28 rounded-full bg-emerald-500/20 blur-xl -z-10"></div>
              </div>

              {/* Title */}
              <div className="text-center space-y-3">
                <h1 
                  className={`text-4xl md:text-5xl font-bold text-white transition-all duration-500 delay-200 ${
                    showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  Parabens!
                </h1>
                <p 
                  className={`text-xl text-emerald-300 font-medium transition-all duration-500 delay-300 ${
                    showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  Compra realizada com sucesso
                </p>
              </div>

              {/* WhatsApp Button with Pulse */}
              <button
                onClick={handleWhatsAppClick}
                className={`group relative px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold text-lg rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-300 hover:scale-105 active:scale-95 animate-pulse ${
                  showContent ? "opacity-100 translate-y-0 delay-500" : "opacity-0 translate-y-4"
                }`}
              >
                <span className="flex items-center gap-3">
                  <svg 
                    className="w-6 h-6" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Confirmar no WhatsApp
                </span>
                
                {/* Button glow effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-400 to-emerald-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-sm"></div>
              </button>

              {/* Subtle footer text */}
              <p 
                className={`text-sm text-white/40 text-center transition-all duration-500 delay-700 ${
                  showContent ? "opacity-100" : "opacity-0"
                }`}
              >
                Clique no botao para confirmar sua compra
              </p>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
