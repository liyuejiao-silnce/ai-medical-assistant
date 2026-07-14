import { useState, useEffect, useRef } from 'react'

export function useVoicePlayer(text, onStart, onEnd) {
  const [playing, setPlaying] = useState(false)
  const synthRef = useRef(null)

  useEffect(() => {
    if (!text) return

    const synth = window.speechSynthesis
    if (!synth) {
      console.warn('[语音] 浏览器不支持 SpeechSynthesis')
      return
    }

    // 取消之前的播放
    synth.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'zh-CN'
    utterance.rate = 1.0
    utterance.pitch = 1.1
    utterance.volume = 0.9

    utterance.onstart = () => {
      setPlaying(true)
      onStart && onStart()
    }

    utterance.onend = () => {
      setPlaying(false)
      onEnd && onEnd()
    }

    utterance.onerror = (e) => {
      console.warn('[语音] 播放错误:', e.error)
      setPlaying(false)
      onEnd && onEnd()
    }

    synthRef.current = synth
    synth.speak(utterance)

    return () => {
      synth.cancel()
    }
  }, [text])

  // 停止播放
  const stop = () => {
    if (synthRef.current) {
      synthRef.current.cancel()
    }
    setPlaying(false)
  }

  return { playing, stop }
}
