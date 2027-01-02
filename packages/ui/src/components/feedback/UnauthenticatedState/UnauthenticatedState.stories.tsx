/* eslint-disable react/jsx-props-no-spreading */
import type { Meta, StoryObj } from '@storybook/react';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { UnauthenticatedState } from './UnauthenticatedState';

const meta: Meta<typeof UnauthenticatedState> = {
  title: 'Feedback/UnauthenticatedState',
  component: UnauthenticatedState,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    onSignIn: { action: 'onSignIn' },
  },
};

export default meta;
type Story = StoryObj<typeof UnauthenticatedState>;

export const Orders: Story = {
  args: {
    title: 'Sign in to view your orders',
    subtitle: 'Track your purchases, manage returns, and see your order history.',
    signInLabel: 'Sign In',
    secondaryAction: { label: 'Create Account', onClick: () => {} },
  },
};

export const Wishlist: Story = {
  args: {
    title: 'Sign in to see your wishlist',
    subtitle: 'Save items you love and get notified when prices drop.',
    icon: <FavoriteBorderIcon />,
    secondaryAction: { label: 'Create Account', onClick: () => {} },
  },
};

export const Cart: Story = {
  args: {
    title: 'Sign in to view your cart',
    subtitle: 'Your saved items are waiting for you.',
    icon: <ShoppingCartOutlinedIcon />,
  },
};

export const Inbox: Story = {
  args: {
    title: 'Sign in to view messages',
    subtitle: 'Chat with sellers, negotiate prices, and track deliveries.',
    icon: <InboxOutlinedIcon />,
    secondaryAction: { label: 'Create Account', onClick: () => {} },
  },
};

export const Notifications: Story = {
  args: {
    title: 'Sign in to see notifications',
    subtitle: 'Stay updated on price drops, new listings, and order updates.',
    icon: <NotificationsNoneIcon />,
  },
};

export const CustomLabel: Story = {
  args: {
    title: 'Welcome to Mitumba',
    subtitle: 'Sign in or create an account to start shopping.',
    signInLabel: 'Get Started',
    secondaryAction: { label: 'I already have an account', onClick: () => {} },
  },
};

export const AllVariants: Story = {
  render: () => (
    <Stack spacing={4} sx={{ maxWidth: 500, mx: 'auto', py: 4 }}>
      <Box sx={{ border: '1px dashed #ddd', borderRadius: 2 }}>
        <UnauthenticatedState title="Sign in to view orders" subtitle="Track purchases and manage returns." onSignIn={() => {}} />
      </Box>
      <Box sx={{ border: '1px dashed #ddd', borderRadius: 2 }}>
        <UnauthenticatedState title="Sign in for wishlist" subtitle="Save items you love." icon={<FavoriteBorderIcon />} onSignIn={() => {}} secondaryAction={{ label: 'Create Account', onClick: () => {} }} />
      </Box>
    </Stack>
  ),
};

export const Mobile: Story = {
  args: Orders.args,
  parameters: { viewport: { defaultViewport: 'mobile' } },
};

export const MobileWithHeading: Story = {
  args: { ...Orders.args, titleLevel: 1 },
  parameters: { viewport: { defaultViewport: 'mobile' } },
};

export const DesktopWithHeading: Story = {
  args: { ...Orders.args, titleLevel: 1 },
  parameters: { viewport: { defaultViewport: 'desktop' } },
};

/** The chosen gate: one line on what signing in gives, a short benefits list, Sign in and Create an account. */
export const WithBenefits: StoryObj<typeof UnauthenticatedState> = {
  args: {
    title: 'Sign in to see your cart',
    subtitle: 'Your cart is saved to your account, so it is here on every device.',
    titleLevel: 1,
    benefits: [{ icon: 'favorite', text: 'Save pieces and follow shops' }, { icon: 'local_shipping', text: 'Track every order' }, { icon: 'chat_bubble', text: 'Message sellers' }],
    primary: { label: 'Sign in', onClick: () => {} },
    secondary: { label: 'Create an account', onClick: () => {} },
  },
}
/** The card variant: the Following page's sign-in card inside the page. */
export const Card: StoryObj<typeof UnauthenticatedState> = { args: { ...WithBenefits.args, variant: 'card', title: 'Sign in to follow shops', titleLevel: 2 } }
/** The inline variant: sits over a dimmed page. */
export const Inline: StoryObj<typeof UnauthenticatedState> = {
  args: { ...WithBenefits.args, variant: 'inline' },
  render: (args) => <div style={{ background: 'rgba(0,0,0,0.35)', padding: 48 }}><UnauthenticatedState {...args} /></div>,
}
/** Without benefits, on a phone. */
export const WithoutBenefitsPhone: StoryObj<typeof UnauthenticatedState> = { args: { ...WithBenefits.args, benefits: undefined }, parameters: { viewport: { defaultViewport: 'mobile1' } } }

/** The chosen Following prompt (`home-following-out` V1): a green band, a round icon, the line and both actions. */
export const ChosenFollowingBanner: StoryObj<typeof UnauthenticatedState> = {
  args: {
    variant: 'banner', titleLevel: 2, title: 'Follow shops, see their new pieces here', subtitle: 'Sign in to follow shops and get their latest listings first.',
    primary: { label: 'Sign in', href: '#' }, secondary: { label: 'Create account', href: '#' },
  },
}

/** The chosen signed-out page of the marketplace (`cart-st-signed`, `checkout-st-signed`, `orders-st-signed`, `review-st-signed`, `notif-st-signed`). */
export const ChosenSignedOutPage: StoryObj<typeof UnauthenticatedState> = {
  args: {
    look: 'marketplace',
    title: 'Sign in to view your cart',
    subtitle: 'Add items and checkout when you’re ready.',
    titleLevel: 1,
    icon: <ShoppingBagIcon />,
    benefits: [{ text: 'Your cart waits for you' }, { text: 'Pieces from each market stay grouped' }, { text: 'One checkout for each market' }],
    primary: { label: 'Sign in', href: '#' },
    secondary: { label: 'Create account', href: '#' },
  },
}
