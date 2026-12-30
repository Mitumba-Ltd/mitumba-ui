import type { FilterRailGroup, FilterRailProps } from './FilterRail.types'

export const labels: FilterRailProps['labels'] = {
  title: 'Filters', clearAll: 'Clear all', showMore: 'Show more', showLess: 'Show less', apply: (n) => `Show ${n} pieces`, filters: 'Filters', min: 'lowest', max: 'highest', close: 'Close',
}
const ksh = (n: number) => `KSh ${n.toLocaleString('en-US')}`

export const groups: FilterRailGroup[] = [
  { id: 'price', label: 'Price', type: 'range', range: { min: 0, max: 5000, step: 100, format: ksh } },
  { id: 'size', label: 'Size', type: 'size', options: ['XS', 'S', 'M', 'L', 'XL'].map((s, i) => ({ value: s, label: s, count: i === 4 ? 0 : 20 - i * 3 })) },
  { id: 'condition', label: 'Condition', type: 'checkbox', options: [{ value: 'new', label: 'New with tags', count: 12 }, { value: 'like_new', label: 'Like new', count: 48 }, { value: 'good', label: 'Good', count: 130 }, { value: 'fair', label: 'Fair', count: 0 }] },
  { id: 'colour', label: 'Colour', type: 'swatch', options: [{ value: 'rust', label: 'Rust', count: 9, swatch: '#B7410E' }, { value: 'blue', label: 'Blue', count: 31, swatch: '#2B5BA8' }] },
  { id: 'brand', label: 'Brand', type: 'checkbox', collapsedAfter: 3, options: ['Zara', 'Mango', 'Levi\u2019s', 'Nike', 'Adidas'].map((b, i) => ({ value: b, label: b, count: 30 - i * 4 })) },
]
export const baleGroups: FilterRailGroup[] = [
  { id: 'grade', label: 'Grade', type: 'checkbox', options: [{ value: 'A', label: 'Grade A', count: 8, swatch: '#3D9A52' }, { value: 'B', label: 'Grade B', count: 14, swatch: '#E8A317' }] },
  { id: 'origin', label: 'Origin', type: 'checkbox', options: [{ value: 'UK', label: 'United Kingdom', count: 10 }, { value: 'CA', label: 'Canada', count: 5 }] },
  { id: 'weight', label: 'Weight', type: 'range', range: { min: 20, max: 120, step: 5, format: (n) => `${n} kg` } },
]
