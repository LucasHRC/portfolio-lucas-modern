import { useState, useEffect } from 'react'

export default function WebGPUIndicator() {
  const [webGPUSupported, setWebGPUSupported] = useState<boolean | null>(null)

  useEffect(() => {
    async function checkWebGPU() {
      try {
        if ('gpu' in navigator) {
          const adapter = await (navigator as any).gpu.requestAdapter()
          setWebGPUSupported(adapter !== null)
        } else {
          setWebGPUSupported(false)
        }
      } catch (error) {
        setWebGPUSupported(false)
      }
    }
    checkWebGPU()
  }, [])

  if (webGPUSupported === null) {
    return (
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-slate-400 animate-pulse"></div>
        <span className="text-xs text-slate-300">Vérification WebGPU...</span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <div
        className={`w-2 h-2 rounded-full ${
          webGPUSupported ? 'bg-green-400' : 'bg-red-400'
        }`}
        title={webGPUSupported ? 'WebGPU disponible' : 'WebGPU non disponible'}
      ></div>
      <span className="text-xs text-slate-300">
        {webGPUSupported ? 'WebGPU' : 'WebGPU indisponible'}
      </span>
    </div>
  )
}






