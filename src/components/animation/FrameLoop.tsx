import { useEffect, useState, type CSSProperties } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface FrameLoopProps {
  frames: string[]
  interval?: number
  className?: string
}

const FADE_MS = 1500

function toBackgroundImage(frame: string): string {
  return frame.includes('gradient(') ? frame : `url("${frame}")`
}

export default function FrameLoop({ frames, interval = 4000, className = '' }: FrameLoopProps) {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const count = frames.length
  const looping = !reduced && count > 1
  const current = reduced || active >= count ? 0 : active
  const visibleFrames = reduced ? frames.slice(0, 1) : frames

  useEffect(() => {
    if (!looping) return
    const id = window.setInterval(() => {
      setActive((value) => (value + 1) % count)
    }, interval)
    return () => window.clearInterval(id)
  }, [looping, count, interval])

  return (
    <div aria-hidden="true" className={`relative h-full w-full overflow-hidden ${className}`}>
      {visibleFrames.map((frame, index) => {
        const isActive = index === current
        const style: CSSProperties = {
          backgroundImage: toBackgroundImage(frame),
          opacity: isActive ? 1 : 0,
          transition: `opacity ${FADE_MS}ms ease-in-out`,
          animation: looping && isActive ? `ken-burns ${interval}ms linear both` : undefined,
        }
        return <div key={index} className="absolute inset-0 bg-cover bg-center" style={style} />
      })}
    </div>
  )
}
