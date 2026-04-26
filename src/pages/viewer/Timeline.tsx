import type { JSX } from 'react'

import type { ParsePngError, PngMetadata } from '../../models/pgn/parse.ts'


interface TimelineParams {
  parseError: ParsePngError | null
  metadata: PngMetadata
}

export default function Timeline({ metadata }: TimelineParams): JSX.Element {
  const metadataKeys = Object.keys(metadata)
  const metadataEntries = metadataKeys.map(key =>
    [key, metadata[key]]
  )

  return (
    <div className="w-full h-auto bg-red">
      <div className="">
        {
          metadataEntries.map(([key, value], i) =>
            <div className="w-full flex justify-between" key={i}>
              <span>{key}</span>
              <span>{value}</span>
            </div>
          )
        }
      </div>
      <div className="">
        {}
      </div>
    </div>
  )
}