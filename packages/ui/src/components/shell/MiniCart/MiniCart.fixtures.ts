import type { MiniCartGroup, MiniCartLabels } from './MiniCart.types'

export const miniCartLabels: MiniCartLabels = {
  title: 'Your cart',
  count: '3 pieces',
  close: 'Close',
  viewCart: 'View full cart',
  empty: 'Your cart is empty.',
  added: 'Added to your cart',
  justAdded: 'Just added',
  keepBrowsing: 'Keep browsing',
  quantity: (n) => `Qty ${n}`,
  remove: (title) => `Remove ${title}`,
  retry: 'Try again',
  loading: 'Loading your cart',
}

export const kenyaGroup: MiniCartGroup = {
  marketCode: 'KE',
  marketLabel: 'From Kenya',
  noteLabel: 'Pay in KSh',
  checkoutLabel: 'Checkout Kenya items · KSh 3,800',
  checkoutHref: '/checkout?market=KE',
  lines: [
    { id: 'l1', title: 'Rust wrap dress', shopName: 'Wanjiru Vintage', optionsLabel: 'Size M · Good', quantity: 1, priceLabel: 'KSh 2,400' },
    { id: 'l2', title: 'Leather sneakers', shopName: 'Achieng Thrift House', optionsLabel: 'Size 40 · Like new', quantity: 1, priceLabel: 'KSh 1,400' },
  ],
}

export const testlandGroup: MiniCartGroup = {
  marketCode: 'XX',
  marketLabel: 'From Testland',
  noteLabel: 'Sample market · paid separately',
  tone: 'other',
  icon: 'science',
  checkoutLabel: 'Checkout Testland items',
  checkoutHref: '/checkout?market=XX',
  lines: [
    { id: 'l3', title: 'Batik wrap skirt', shopName: 'Sample Shop', optionsLabel: 'Size M · Good', quantity: 1, priceLabel: 'KSh 1,240', sellerPriceLabel: 'seller price XT$ 38.4' },
  ],
}
