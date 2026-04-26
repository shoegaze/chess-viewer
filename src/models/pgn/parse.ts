import { isDigit } from './parseHelpers.ts'

export type PngMetadata = Record<string, string>
export type PngMove = [string, string | null]


const PngTokens = Object.freeze({
  MetadataOpenBracket: '[',
  MetadataCloseBracket: ']',
  MoveNumberPeriod: '.',
  CommentOpenBracket: '{',
  CommentCloseBracket: '}'
})

export interface ParsePngOkResult {
  metadata: PngMetadata
  moves: PngMove[]
}

export interface ParsePngError {
  error: string
  line: number
}

export type ParsePngResult = ParsePngOkResult | ParsePngError

export default function parsePng(pgnText: string): ParsePngResult {
  const text = pgnText.trim()

  const metadata: PngMetadata = {}
  const moves: PngMove[] = []

  let scanIndex = 0
  let line = 0

  while (scanIndex < text.length) {
    const scanCharacter = text[scanIndex]

    if (scanCharacter === '\n') {
      line++
    }

    // Character is whitespace
    if (scanCharacter.trim() === '') {
      scanIndex++
      continue
    }

    if (scanCharacter === PngTokens.MetadataOpenBracket) {
      const metadataEntry = scanMetadataEntry(text, scanIndex)

      if (metadataEntry === null) {
        return {
          error: 'Unterminated metadata entry',
          line
        }
      }

      const parseResult = parseMetadataEntry(
        metadataEntry.scannedText
      )

      if (parseResult === null) {
        return {
          error: 'Invalid metadata format',
          line
        }
      }

      const [key, value] = parseResult
      metadata[key] = value

      scanIndex += metadataEntry.totalScanLength - 1
    } else if (isDigit(scanCharacter)) {
      const moveEntry = scanMoveEntry(text, scanIndex)

      if (moveEntry === null) {
        return {
          error: 'Unterminated move entry',
          line
        }
      }

      console.log(moveEntry)

      const parseResult = parseMoveEntry(moveEntry.scannedText)

      if (parseResult === null) {
        return {
          error: 'Invalid move format',
          line
        }
      }

      const { whiteMove, blackMove } = parseResult
      moves.push([whiteMove, blackMove])

      scanIndex += moveEntry.totalScanLength - 1
    }

    scanIndex++
  }

  return {
    metadata,
    moves
  }
}


export function scanMetadataEntry(text: string, fromIndex: number): {
  totalScanLength: number,
  scannedText: string
} | null {
  for (let scanAheadIndex = fromIndex; scanAheadIndex < text.length; scanAheadIndex++) {
    const scanAheadCharacter = text[scanAheadIndex]

    if (scanAheadCharacter === PngTokens.MetadataCloseBracket) {
      const scannedText = text.substring(fromIndex, scanAheadIndex + 1)

      return {
        totalScanLength: scannedText.length,
        scannedText
      }
    }
  }

  return null
}

export function parseMetadataEntry(metadataText: string): [string, string] | null {
  const innerText = metadataText.substring(1, metadataText.length - 1)
  const splitIndex = innerText.indexOf(' ')

  if (splitIndex === -1) {
    return null
  }

  const rawKey = innerText.substring(0, splitIndex)
  const rawValue = innerText.substring(splitIndex + 1)

  if (rawKey === undefined || rawValue === undefined) {
    return null
  }

  // Metadata value must be surrounded by quotes
  if (rawValue[0] !== '"' || rawValue[rawValue.length - 1] !== '"') {
    return null
  }

  const key = rawKey
  const value = rawValue.substring(1, rawValue.length - 1)

  return [key, value]
}


// Scan for move entry
//  Move entries contain a move number and at least one move:
//   1.e4
//   1.e4 e5
//   12.cxb5 axb5
export function scanMoveEntry(text: string, fromIndex: number): {
  totalScanLength: number,
  scannedText: string
} | null {
  let newText = ''
  let whitespaceScanned = 0

  for (let scanAheadIndex = fromIndex; scanAheadIndex < text.length; scanAheadIndex++) {
    const scanAheadCharacter = text[scanAheadIndex]

    if (scanAheadCharacter === PngTokens.CommentOpenBracket) {
      // Ignore scans until comment closed
      while (scanAheadIndex < text.length) {
        const ignoreScanCharacter = text[scanAheadIndex]

        scanAheadIndex++

        if (ignoreScanCharacter === PngTokens.CommentCloseBracket) {
          break
        }
      }
    } else if (scanAheadCharacter === ' ') {
      whitespaceScanned++
    }

    newText += scanAheadCharacter

    // There can only be at most 2 whitespace characters, so we halt the scan
    if (whitespaceScanned == 2) {
      return {
        totalScanLength: scanAheadIndex - fromIndex + 1,
        scannedText: newText
      }
    }
  }

  return {
    totalScanLength: text.length - fromIndex + 1,
    scannedText: newText
  }
}

export function parseMoveEntry(moveText: string): {
  moveNumber: number,
  whiteMove: string,
  blackMove: string | null
} | null {
  const regexMatchMoveNumber = /(\d+)\./
  const moveNumberMatch = regexMatchMoveNumber.exec(moveText)

  if (moveNumberMatch === null) {
    return null
  }

  const [moveNumberFull, moveNumberRaw] = moveNumberMatch
  const movesRaw = moveText.substring(moveNumberFull.length)

  if (movesRaw === '') {
    return null
  }

  const [whiteMoveRaw, blackMoveRaw] = movesRaw.split(' ')

  const moveNumber = parseInt(moveNumberRaw, 10)
  const whiteMove = whiteMoveRaw
  const blackMove = blackMoveRaw ?? null

  return {
    moveNumber,
    whiteMove,
    blackMove
  }
}
