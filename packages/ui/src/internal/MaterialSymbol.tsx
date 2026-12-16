import React from 'react'
import Box from '@mui/material/Box'

export interface MaterialSymbolProps {
  /** Material Symbols name, for example `check`. */
  name: string
  /** Size in px. */
  size: number
  /** CSS colour. Defaults to the surrounding text colour. */
  color?: string
  /** Draw the filled glyph. */
  filled?: boolean
}

/** A decorative Material Symbols Rounded icon. The app loads the font; the glyph is hidden from assistive tech. */
export function MaterialSymbol({ name, size, color = 'currentColor', filled = false }: MaterialSymbolProps) {
  return (
    <Box
      component="span"
      aria-hidden
      data-icon={name}
      sx={{
        flex: 'none',
        display: 'inline-block',
        width: size,
        height: size,
        overflow: 'hidden',
        fontFamily: '"Material Symbols Rounded"',
        fontWeight: 400,
        fontStyle: 'normal',
        fontSize: size,
        lineHeight: 1,
        color,
        userSelect: 'none',
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' 400, 'opsz' 24`,
      }}
    >
      {name}
    </Box>
  )
}

export default MaterialSymbol
