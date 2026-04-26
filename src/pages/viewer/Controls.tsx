import type { JSX } from 'react'


interface ControlsParams {
  moveIndex: number
  onFirst: () => void
  onLast: () => void
  onPrevious: () => void
  onNext: () => void
}

export default function Controls({
  moveIndex, onFirst, onPrevious, onNext, onLast
}: ControlsParams): JSX.Element {
  return (
    <div className="w-full flex gap-2 justify-center mx-auto text-3xl">
      <div className="" onClick={onFirst}>⏪︎</div>
      <button className="" onClick={onPrevious}>◀</button>
      <div className="text-lg">Move: {moveIndex + 1}</div>
      <button className="" onClick={onNext}>▶</button>
      <div className="" onClick={onLast}>⏩︎</div>
    </div>
  )
}