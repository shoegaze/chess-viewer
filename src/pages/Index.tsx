import { useState } from 'react'

import Viewer from './viewer/Viewer.tsx'
import { initialBoardState } from '../models/chess/board.ts'


export function Index() {
  const [board, _setBoard] = useState(initialBoardState)

  return (
    <>
      <h2>Chess Game Viewer</h2>
      <Viewer board={board}/>
    </>
  )
}
