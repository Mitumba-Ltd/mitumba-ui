import { describe, expect, it } from 'vitest'
import * as ui from '../../../index'

// The package entry lists its exports by name, so a component exported only from its folder never
// reaches consumers. This guards the seller console components' place in the public API.
describe('console components public exports', () => {
  it.each(['FilterChips', 'SegmentedTabs', 'MetricTile', 'MetricTileGroup', 'Sparkline', 'SegmentMeter', 'EmptyState', 'MitumbaTabs'])(
    '%s is exported from the @mitumba/ui entry point',
    (name) => {
      expect(typeof (ui as Record<string, unknown>)[name]).toBe('function')
    },
  )
})
