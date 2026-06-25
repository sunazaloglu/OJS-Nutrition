import { useEffect, useRef } from 'react'
import BlazeSlider, { type BlazeConfig } from 'blaze-slider'

export function useBlazeSlider(config?: BlazeConfig) {
  const sliderRef = useRef<BlazeSlider | null>(null)
  const sliderElRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    // if not already initialized
    if (typeof window !== 'undefined' && !sliderRef.current && sliderElRef.current) {
      sliderRef.current = new BlazeSlider(sliderElRef.current, config)
    }

    return () => {
      sliderRef.current?.destroy?.()
      sliderRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { sliderElRef, sliderRef }
}

