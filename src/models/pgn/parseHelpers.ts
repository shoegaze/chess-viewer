export function isDigit(character: string): boolean {
  return ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
    .some(digit => digit === character)
}

export function isFile(character: string): boolean {
  return ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
    .some(file => file === character)
}

export function isRank(character: string): boolean {
  return ['1', '2', '3', '4', '5', '6', '7', '8']
    .some(rank => rank === character)
}

export function isPiece(character: string): boolean {
  return ['N', 'B', 'R', 'Q', 'K']
    .some(piece => piece === character)
}
