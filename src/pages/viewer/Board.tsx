import type { JSX } from 'react'

import type { PngMove } from '../../models/pgn/parse.ts'

import type {
  Board, BoardCell, BoardRow
} from '../../models/chess/board.ts'


interface BoardCellParams {
  file: number,
  rank: number,
  cell: BoardCell
}

function BoardCell({
  file, rank, cell
}: BoardCellParams): JSX.Element {
  const [piece, team] = cell ?? [null, null]
  const [imagePath, imageAltText] = [
    piece !== null ?
      `public/images/pieces/${piece}.${team}.svg` :
      'public/images/pieces/empty.svg',
    `${team} ${piece}`
  ]

  const parity = (file + rank) % 2

  return (
    <span className={`w-20 h-20 ${parity === 0 ? 'bg-yellow-100' : 'bg-green-700'}`}>
      <img src={imagePath} alt={imageAltText}/>
      {/*{cell}*/}
    </span>
  )
}


interface BoardRowParams {
  file: number,
  row: BoardRow
}

function BoardRow({ file, row }: BoardRowParams): JSX.Element {
  const cells = row.map((cell, rank) =>
    <BoardCell file={file} rank={rank} cell={cell} key={rank}/>
  )

  return (
    <div className="flex">
      {cells}
    </div>
  )
}


interface BoardParams {
  board: Board
  moves: PngMove[]
}

export default function Board({ board }: BoardParams): JSX.Element {
  const rows = board.map((row, file) =>
    <BoardRow file={file} row={row} key={file}/>
  )

  return (
    <div className="flex flex-col">
      {rows}
    </div>
  )
}