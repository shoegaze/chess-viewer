import type { Piece } from './piece.ts'
import type { Team } from './team.ts'


export type BoardCell = [Piece, Team] | null

export type BoardRow = [
  BoardCell, BoardCell, BoardCell, BoardCell,
  BoardCell, BoardCell, BoardCell, BoardCell
]

// Dimensions are 8x8
export type Board = [
  BoardRow, BoardRow, BoardRow, BoardRow,
  BoardRow, BoardRow, BoardRow, BoardRow
]

export const initialBoardState: Board = [
  [
    ['rook', 'black'],
    ['knight', 'black'],
    ['bishop', 'black'],
    ['queen', 'black'],
    ['king', 'black'],
    ['bishop', 'black'],
    ['knight', 'black'],
    ['rook', 'black']
  ],
  [
    ['pawn', 'black'],
    ['pawn', 'black'],
    ['pawn', 'black'],
    ['pawn', 'black'],
    ['pawn', 'black'],
    ['pawn', 'black'],
    ['pawn', 'black'],
    ['pawn', 'black']
  ],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [
    ['pawn', 'white'],
    ['pawn', 'white'],
    ['pawn', 'white'],
    ['pawn', 'white'],
    ['pawn', 'white'],
    ['pawn', 'white'],
    ['pawn', 'white'],
    ['pawn', 'white']
  ],
  [
    ['rook', 'white'],
    ['knight', 'white'],
    ['bishop', 'white'],
    ['queen', 'white'],
    ['king', 'white'],
    ['bishop', 'white'],
    ['knight', 'white'],
    ['rook', 'white']
  ]
]
