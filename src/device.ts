import { useEffect, useState } from 'react'

// iPhone 17 is 402 wide, iPad 10.2" is 810 portrait / 1080 landscape, MacBook Air 13.6" is 1470.
export type Device = 'phone' | 'tablet-portrait' | 'tablet-landscape' | 'desktop'

function detect(): Device {
  const w = window.innerWidth
  if (w < 768) return 'phone'
  if (w < 1024) return 'tablet-portrait'
  if (w < 1280) return 'tablet-landscape'
  return 'desktop'
}

export function useDevice(): Device {
  const [device, setDevice] = useState<Device>(detect)
  useEffect(() => {
    const onResize = () => setDevice(detect())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.device = device
  }, [device])
  return device
}
