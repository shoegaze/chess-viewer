import {
  describe, expect, it
} from 'vitest'

import parsePng, {
  type ParsePngResult, parseMetadataEntry, parseMoveEntry
} from '../parse.ts'


describe('PGN Parser', () => {
  describe('parseMetadataEntry', () => {
    it('should parse a valid entry', () => {
      expect(parseMetadataEntry('[Event "F/S Return Match"]'))
        .toEqual<[string, string]>(['Event', 'F/S Return Match'])
    })
  })

  describe('parseMoveEntry', () => {
    it('should parse a valid entry', () => {
      expect(parseMoveEntry('1.e4'))
        .toEqual({
          moveNumber: 1,
          whiteMove: 'e4',
          blackMove: null
        })
    })
  })

  describe('parsePng', () => {
    it('should accept an empty string', () => {
      expect(parsePng(''))
        .toEqual<ParsePngResult>({
          metadata: {},
          moves: []
        })
    })

    it('should parse a line of metadata', () => {
      expect(parsePng('[Event "F/S Return Match"]'))
        .toEqual<ParsePngResult>({
          metadata: {
            Event: 'F/S Return Match'
          },
          moves: []
        })
    })

    it('should parse multiple lines of metadata', () => {
      expect(parsePng('[Event "F/S Return Match"]\n[Site "Belgrade, Serbia JUG"]'))
        .toEqual<ParsePngResult>({
          metadata: {
            Event: 'F/S Return Match',
            Site: 'Belgrade, Serbia JUG'
          },
          moves: []
        })
    })

    it('should parse a move', () => {
      expect(parsePng('1.e4'))
        .toEqual<ParsePngResult>({
          metadata: {},
          moves: [['e4', null]]
        })
    })

    it('should parse a ply', () => {
      expect(parsePng('1.e4 e5'))
        .toEqual<ParsePngResult>({
          metadata: {},
          moves: [['e4', 'e5']]
        })
    })

    it('should parse multiple plies', () => {
      expect(parsePng('1.e4 e5 2.Nf3 Nc6'))
        .toEqual<ParsePngResult>({
          metadata: {},
          moves: [['e4', 'e5'], ['Nf3', 'Nc6']]
        })
    })
  })
})