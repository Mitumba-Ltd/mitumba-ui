import { defineConfig } from 'tsup'

// `'use client'` on top of both bundles, so a Next server component can import a component without
// its own client wrapper. The library is one file, so the whole package is a client module.
export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  external: ['react', 'react-dom', 'next', '@mui/material', '@mui/icons-material'],
  banner: { js: "'use client'" },
})
