import type { JSX } from 'react'

import defaultPgn from './data/defaultPgn.ts'


interface PgnInputParams {
  onPgnChange: (pgn: string) => void
}

export default function PgnInput({ onPgnChange }: PgnInputParams): JSX.Element {
  return (
    <div>
      <h3>Enter PGN data here:</h3>
      <textarea
        className="h-40 bg-white text-black text-xs"
        onChange={e => onPgnChange(e.target.value)}
        defaultValue={defaultPgn}
      />
    </div>
  )
}