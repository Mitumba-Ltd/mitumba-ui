import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import InventoryIcon from '@mui/icons-material/Inventory';
import { EmptyState } from './EmptyState';
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton';

const meta: Meta<typeof EmptyState> = {
  title: 'Feedback/EmptyState',
  component: EmptyState,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof EmptyState>;

export const Cart: Story = {
  args: {
    icon: <ShoppingCartIcon />,
    title: 'Your cart is empty',
    subtitle: 'Browse listings and add items you love. They\'ll show up here when you\'re ready to checkout.',
    action: { label: 'Browse listings', onClick: () => {} },
  },
};

export const SearchNoResults: Story = {
  args: {
    icon: <SearchOffIcon />,
    title: 'No results found',
    subtitle: 'Try different keywords or remove some filters to see more listings.',
    action: { label: 'Clear filters', onClick: () => {}, variant: 'outline' },
  },
};

export const Orders: Story = {
  args: {
    icon: <LocalShippingIcon />,
    title: 'No orders yet',
    subtitle: 'When you purchase items, your orders and tracking info will appear here.',
    action: { label: 'Start shopping', onClick: () => {}, variant: 'earth' },
  },
};

export const Notifications: Story = {
  args: {
    icon: <NotificationsNoneIcon />,
    title: 'You\'re all caught up',
    subtitle: 'No new notifications. We\'ll let you know when something needs your attention.',
  },
};

export const Wishlist: Story = {
  args: {
    icon: <FavoriteBorderIcon />,
    title: 'Your wishlist is empty',
    subtitle: 'Tap the heart on any listing to save it here for later.',
    action: { label: 'Explore trending', onClick: () => {} },
  },
};

export const SellerInventory: Story = {
  args: {
    icon: <InventoryIcon />,
    title: 'No listings yet',
    subtitle: 'Create your first listing and start reaching buyers across Kenya.',
    action: { label: 'Create listing', onClick: () => {} },
  },
};

export const Elevated: Story = {
  args: {
    ...Cart.args,
    variant: 'elevated',
  },
};

export const Compact: Story = {
  args: {
    icon: <NotificationsNoneIcon />,
    title: 'No updates',
    subtitle: 'Check back later for new activity.',
    variant: 'compact',
  },
};

export const GridOfStates: Story = {
  render: () => (
    <Stack direction="row" spacing={3} sx={{ flexWrap: 'wrap', gap: 3, maxWidth: 900 }}>
      <Box sx={{ width: 260 }}>
        <EmptyState variant="elevated" icon={<ShoppingCartIcon />} title="Empty cart" subtitle="Add items to get started." action={{ label: 'Shop now', onClick: () => {} }} />
      </Box>
      <Box sx={{ width: 260 }}>
        <EmptyState variant="elevated" icon={<FavoriteBorderIcon />} title="No favorites" subtitle="Save listings you love." />
      </Box>
      <Box sx={{ width: 260 }}>
        <EmptyState variant="elevated" icon={<LocalShippingIcon />} title="No orders" subtitle="Your purchases appear here." />
      </Box>
    </Stack>
  ),
};

export const Mobile: Story = {
  args: Cart.args,
  parameters: { viewport: { defaultViewport: 'mobile' } },
};

export const MobileWithHeading: Story = {
  args: { ...Cart.args, titleLevel: 2 },
  parameters: { viewport: { defaultViewport: 'mobile' } },
};

export const DesktopWithHeading: Story = {
  args: { ...Cart.args, titleLevel: 2 },
  parameters: { viewport: { defaultViewport: 'desktop' } },
};

// The console looks: a card or a plain panel with a picture and up to two of the caller's pill buttons.
const photo = (seed: string) => `https://picsum.photos/seed/${seed}/168/208`;
const consolePhotos = [photo('dress'), photo('shoes'), photo('bag')];
const noop = () => {};

/** "List your first piece": a card with fanned photos, a 21 px title and two actions. */
export const ConsoleListYourFirstPiece: Story = {
  render: () => (
    <Box sx={{ width: 1100 }}>
      <EmptyState
        variant="card"
        media={{ kind: 'photos', srcs: consolePhotos }}
        titleSize="lg"
        title="List your first piece"
        subtitle="Take three photos in daylight, add a price, and it’s live in your shop. Buyers see it within minutes."
        action={<MitumbaPrimaryButton variant="greenDark" height={44} startIcon="add_a_photo" label="New listing" onClick={noop} />}
        secondaryAction={<MitumbaPrimaryButton variant="outline" height={44} startIcon="upload_file" label="Import from a spreadsheet" onClick={noop} />}
      />
    </Box>
  ),
};

/** The same card on a phone: 28 x 20 px padding and 64 x 80 px photos. */
export const ConsolePhonePadding: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <Box sx={{ width: 347 }}>
      <EmptyState
        variant="card"
        cardPadding="phone"
        media={{ kind: 'photos', srcs: consolePhotos }}
        titleSize="lg"
        title="List your first piece"
        subtitle="Take three photos in daylight, add a price, and it’s live in your shop."
        action={<MitumbaPrimaryButton variant="greenDark" height={44} startIcon="add_a_photo" label="New listing" onClick={noop} />}
        secondaryAction={<MitumbaPrimaryButton variant="outline" height={44} startIcon="upload_file" label="Import" onClick={noop} />}
      />
    </Box>
  ),
};

/** "All caught up": a card with a tinted tile, the snug padding, 42 px actions. */
export const ConsoleAllCaughtUp: Story = {
  render: () => (
    <Box sx={{ width: 1100 }}>
      <EmptyState
        variant="card"
        cardPadding="snug"
        lineMaxWidth={420}
        media={{ kind: 'tile', icon: 'task_alt' }}
        title="Nothing needs you"
        subtitle="3 orders are on their way and 1 is being checked. We’ll tell you the moment a buyer pays."
        action={<MitumbaPrimaryButton variant="greenDark" height={42} startIcon="add" label="New listing" onClick={noop} />}
        secondaryAction={<MitumbaPrimaryButton variant="outline" height={42} startIcon="ios_share" label="Share your store" onClick={noop} />}
      />
    </Box>
  ),
};

/** The empty inbox: the plain look inside the list panel, one action. */
export const ConsoleEmptyInbox: Story = {
  render: () => (
    <Box sx={{ width: 760, height: 420, display: 'grid', placeItems: 'center', bgcolor: 'common.white' }}>
      <EmptyState
        variant="plain"
        media={{ kind: 'tile', icon: 'forum' }}
        title="No messages yet"
        subtitle="When a buyer asks about a piece or an order, it lands here. Share your store link to get the first one."
        action={<MitumbaPrimaryButton variant="greenDark" height={42} startIcon="ios_share" label="Share your store" onClick={noop} />}
      />
    </Box>
  ),
};

/** A card with a tile and no actions. */
export const ConsoleCardWithTile: Story = {
  render: () => (
    <Box sx={{ width: 600 }}>
      <EmptyState variant="card" media={{ kind: 'tile', icon: 'inventory_2' }} title="No bales yet" subtitle="Bales you list appear here." />
    </Box>
  ),
};
