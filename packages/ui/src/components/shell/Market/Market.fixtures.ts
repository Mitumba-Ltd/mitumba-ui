import type { MarketOption } from './Market.types'

export const kenya: MarketOption = { code: 'KE', name: 'Kenya', servedLabel: 'KSh · +254 · Mobile money, card', orderable: true }
export const testland: MarketOption = { code: 'XX', name: 'Testland (sample)', servedLabel: 'XT$ · +999 · Mobile money', orderable: true }
export const sampleland: MarketOption = { code: 'SL', name: 'Sampleland (sample)', servedLabel: 'Not open yet', orderable: false }
export const markets = [kenya, testland, sampleland]
export const chooserLabels = { title: 'Choose your market', search: 'Search markets', notOrderable: 'Not orderable', current: 'Current market', none: 'No market matches', close: 'Close' }
