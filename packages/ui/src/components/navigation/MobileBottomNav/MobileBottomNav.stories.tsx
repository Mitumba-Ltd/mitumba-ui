import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { MobileBottomNav } from './MobileBottomNav';

const meta: Meta<typeof MobileBottomNav> = {
  title: 'Navigation/MobileBottomNav',
  component: MobileBottomNav,
  parameters: { layout: 'fullscreen', viewport: { defaultViewport: 'mobile' } },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof MobileBottomNav>;

function Interactive({ variant }: { variant: string }) {
  const [active, setActive] = useState('home');
  return (
    <Box sx={{ height: '100vh', bgcolor: '#f8f8f8', pt: 4, px: 2 }}>
      <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>Variant: {variant}</Typography>
      <Typography variant="body2" color="text.secondary">Tap the nav items below</Typography>
      <MobileBottomNav activeTab={active} onTabChange={setActive} variant={variant as never} />
    </Box>
  );
}

export const Indicator: Story = { render: () => <Interactive variant="indicator" /> };
export const M3: Story = { render: () => <Interactive variant="m3" /> };
export const Expansive: Story = { render: () => <Interactive variant="expansive" /> };
export const Bubble: Story = { render: () => <Interactive variant="bubble" /> };
export const Pill: Story = { render: () => <Interactive variant="pill" /> };
export const PillHorizontal: Story = { render: () => <Interactive variant="pill-horizontal" /> };

export const AllVariants: Story = {
  parameters: { viewport: { defaultViewport: 'responsive' } },
  render: () => {
    const variants = ['indicator', 'm3', 'expansive', 'bubble', 'pill', 'pill-horizontal'];
    return (
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2, p: 3, maxWidth: 800, mx: 'auto' }}>
        {variants.map((v) => (
          <Box key={v} sx={{ position: 'relative', height: 120, border: '1px solid #eee', borderRadius: 2, overflow: 'hidden' }}>
            <Typography sx={{ position: 'absolute', top: 8, left: 12, fontSize: 11, fontWeight: 700, color: '#888' }}>{v}</Typography>
            <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
              <MobileBottomNav activeTab="home" onTabChange={() => {}} variant={v as never} sx={{ position: 'relative' }} />
            </Box>
          </Box>
        ))}
      </Box>
    );
  },
};

export const AllVariantsMobile: Story = {
  parameters: { viewport: { defaultViewport: 'mobile' } },
  render: () => {
    const variants = ['indicator', 'm3', 'expansive', 'bubble', 'pill', 'pill-horizontal'];
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2 }}>
        {variants.map((v) => (
          <Box key={v} sx={{ position: 'relative', height: 100, border: '1px solid #eee', borderRadius: 2, overflow: 'hidden' }}>
            <Typography sx={{ position: 'absolute', top: 8, left: 12, fontSize: 11, fontWeight: 700, color: '#888' }}>{v}</Typography>
            <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
              <MobileBottomNav activeTab="home" onTabChange={() => {}} variant={v as never} sx={{ position: 'relative' }} />
            </Box>
          </Box>
        ))}
      </Box>
    );
  },
};

export const AllVariantsDesktop: Story = {
  parameters: { viewport: { defaultViewport: 'desktop' } },
  render: () => {
    const variants = ['indicator', 'm3', 'expansive', 'bubble', 'pill', 'pill-horizontal'];
    return (
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, p: 3 }}>
        {variants.map((v) => (
          <Box key={v} sx={{ position: 'relative', height: 120, border: '1px solid #eee', borderRadius: 2, overflow: 'hidden' }}>
            <Typography sx={{ position: 'absolute', top: 8, left: 12, fontSize: 11, fontWeight: 700, color: '#888' }}>{v}</Typography>
            <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
              <MobileBottomNav activeTab="home" onTabChange={() => {}} variant={v as never} sx={{ position: 'relative' }} />
            </Box>
          </Box>
        ))}
      </Box>
    );
  },
};

export const AsLinksWithBadge: Story = {
  parameters: { viewport: { defaultViewport: 'mobile' } },
  render: () => (
    <Box sx={{ height: '100vh', bgcolor: '#f8f8f8' }}>
      <MobileBottomNav
        activeTab="home"
        onTabChange={() => {}}
        variant="indicator"
        items={[
          { id: 'home', label: 'Home', icon: <Typography component="span">H</Typography>, href: '/home' },
          { id: 'orders', label: 'Orders', icon: <Typography component="span">O</Typography>, href: '/orders', badgeCount: 3 },
          { id: 'profile', label: 'Profile', icon: <Typography component="span">P</Typography>, href: '/profile' },
        ]}
      />
    </Box>
  ),
};

function AccountOpensSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Box sx={{ height: '100vh', bgcolor: '#f8f8f8', p: 2 }}>
      <Typography variant="body2" color="text.secondary">{open ? 'The account sheet is open.' : 'Tap Account to open the sheet.'}</Typography>
      <MobileBottomNav
        activeTab={open ? 'account' : 'home'}
        onTabChange={() => {}}
        variant="indicator"
        items={[
          { id: 'home', label: 'Home', icon: <Typography component="span">H</Typography>, href: '/home' },
          { id: 'saved', label: 'Saved', icon: <Typography component="span">S</Typography>, href: '/saved' },
          { id: 'account', label: 'Account', icon: <Typography component="span">A</Typography>, onClick: () => setOpen((v) => !v), 'aria-expanded': open },
        ]}
      />
    </Box>
  );
}

/** An item with `onClick` and no `href` is a button with `aria-haspopup="dialog"`, for a tab that opens a sheet. */
export const AccountTabOpensSheet: Story = {
  parameters: { viewport: { defaultViewport: 'mobile' } },
  render: () => <AccountOpensSheet />,
};
