import {
  type JSX, useEffect, useState
} from 'react'

import type { Board as BoardModel } from '../../models/chess/board.ts'

import Board from './Board.tsx'
import Timeline from './Timeline.tsx'
import Controls from './Controls.tsx'
import PgnInput from './PgnInput.tsx'
import parsePng, {
  type ParsePngError, type PngMetadata, type PngMove
} from '../../models/pgn/parse.ts'
import defaultPgn from './data/defaultPgn.ts'


interface ViewerParams {
  board: BoardModel
}

export default function Viewer({ board }: ViewerParams): JSX.Element {
  const [pgn, setPgn] = useState(defaultPgn)
  const [parseError, setParseError] = useState<ParsePngError | null>(null)
  const [metadata, setMetadata] = useState<PngMetadata>({})
  const [moves, setMoves] = useState<PngMove[]>([])
  const [moveIndex, setMoveIndex] = useState(0)

  useEffect(() => {
    const parseResult = parsePng(pgn)

    if ('error' in parseResult) {
      setParseError(parseResult)
    } else {
      setMetadata(parseResult.metadata)
      setMoves(parseResult.moves)
    }
  }, [pgn])

  const setFirstMove = () => {
    setMoveIndex(0)
  }

  const setPreviousMove = () => {
    setMoveIndex(prevMoveIndex => Math.max(prevMoveIndex - 1, 1))
  }

  const setNextMove = () => {
    setMoveIndex(prevMoveIndex =>
      Math.min(
        prevMoveIndex + 1,
        moves.length - 1
      )
    )
  }

  const setLastMove = () => {
    setMoveIndex(moves.length - 1)
  }

  const onPgnChange = (newPgn: string) => {
    const parseResult = parsePng(newPgn)

    if ('error' in parseResult) {
      setParseError(parseResult)
    } else {
      setMetadata(parseResult.metadata)
    }

    setPgn(newPgn)
  }

  return (
    <div className="flex gap-4 mx-auto">
      <div className="flex flex-col">
        <Board board={board} moves={moves}/>
        <Controls
          moveIndex={moveIndex}
          onFirst={setFirstMove}
          onPrevious={setPreviousMove}
          onNext={setNextMove}
          onLast={setLastMove}
        />
      </div>
      <div className="flex flex-col">
        <Timeline parseError={parseError} metadata={metadata}/>
        <PgnInput onPgnChange={onPgnChange}/>
      </div>
    </div>
  )
}