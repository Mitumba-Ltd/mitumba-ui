import React from 'react';
import Box from '@mui/material/Box';
import Popover from '@mui/material/Popover';
import { tokens } from '@mitumba/tokens';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import type { SentenceBlankPart, SentenceFieldProps } from './SentenceField.types';

const { colors, spacing, radius, shadows } = tokens;
const { fontFamilies } = tokens.typography;

const visuallyHidden = { position: 'absolute', width: '1px', height: '1px', p: 0, m: '-1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 } as const;

interface BlankProps {
  part: SentenceBlankPart;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  errorId: string;
  tint?: boolean;
}

function Blank({ part, open, onOpen, onClose, errorId, tint = false }: BlankProps) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const empty = part.display.trim() === '';
  const bad = Boolean(part.error);
  const name = empty ? part.label : `${part.label}: ${part.display}`;
  return (
    <>
      <Box
        ref={ref}
        component="button"
        type="button"
        aria-label={name}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-describedby={bad ? errorId : undefined}
        aria-invalid={bad || undefined}
        onClick={onOpen}
        sx={tint ? {
          position: 'relative',
          display: 'inline',
          m: 0,
          px: '10px',
          py: '2px',
          border: 0,
          borderRadius: '8px',
          bgcolor: bad ? colors.errorLight : colors.greenLight,
          color: bad ? colors.errorDark : colors.greenDark,
          cursor: 'pointer',
          font: 'inherit',
          fontWeight: 800,
          '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' },
          '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 },
        } : {
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          verticalAlign: 'middle',
          height: 44,
          p: `0 ${spacing.basePlus}px`,
          m: `0 ${spacing.xs}px`,
          boxSizing: 'border-box',
          border: 0,
          borderRadius: `${radius.lg}px`,
          bgcolor: bad ? colors.errorLight : colors.greenLight,
          color: bad ? colors.errorDark : colors.greenDark,
          boxShadow: `inset 0 -2px 0 ${bad ? colors.error : colors.green}`,
          outline: open ? `2px solid ${colors.greenDark}` : 'none',
          cursor: 'pointer',
          font: 'inherit',
          lineHeight: 1,
          whiteSpace: 'nowrap',
          '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' },
          '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 },
        }}
      >
        <Box component="span" sx={{ color: empty ? colors.textSecondary : 'inherit' }}>{empty ? part.label : part.display}</Box>
        {!tint && <Box aria-hidden component="span" sx={{ display: 'inline-flex', ml: `${spacing.xs}px` }}><MaterialSymbol name="expand_more" size={22} /></Box>}
      </Box>
      <Popover
        open={open}
        onClose={onClose}
        anchorEl={ref.current}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        slotProps={{ paper: { role: 'dialog', 'aria-label': part.label, sx: { mt: `${spacing.sm}px`, borderRadius: `${radius.lg}px`, boxShadow: shadows.popover, backgroundImage: 'none' } } as object }}
      >
        {part.renderPicker(onClose)}
      </Popover>
    </>
  );
}

/** A form written as one sentence: words with inline blanks, each a pill that shows its value and opens the caller's picker. */
export function SentenceField({ parts, size = 'laptop', label, appearance = 'underline' }: SentenceFieldProps): React.ReactElement {
  const [openId, setOpenId] = React.useState<string | null>(null);
  const base = React.useId();
  const phone = size === 'phone';
  const tint = appearance === 'tint';
  const errors = parts.filter((p): p is SentenceBlankPart => p.kind === 'blank' && Boolean(p.error));
  return (
    <Box component="fieldset" sx={{ m: 0, p: 0, border: 0, minWidth: 0 }}>
      <Box component="legend" sx={visuallyHidden}>{label}</Box>
      <Box sx={tint ? { fontFamily: fontFamilies.heading, fontSize: phone ? 21 : 26, fontWeight: 600, lineHeight: 1.9, color: colors.textPrimary } : { fontFamily: fontFamilies.heading, fontSize: phone ? 20 : 28, fontWeight: 700, lineHeight: phone ? 1.8 : 1.75, letterSpacing: '-0.01em', color: colors.textPrimary }}>
        {parts.map((part, index) => {
          // eslint-disable-next-line react/no-array-index-key
          if (part.kind === 'text') return <React.Fragment key={`t-${index}`}>{part.text}</React.Fragment>;
          return (
            <Blank
              key={part.id}
              part={part}
              open={openId === part.id}
              onOpen={() => setOpenId(part.id)}
              onClose={() => setOpenId(null)}
              errorId={`${base}-${part.id}-error`}
              tint={tint}
            />
          );
        })}
      </Box>
      {errors.map((p) => (
        <Box key={p.id} id={`${base}-${p.id}-error`} role="alert" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, mt: `${spacing.md}px`, fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 600, lineHeight: 1.4, color: colors.errorDark }}>
          <MaterialSymbol name="error" size={16} filled />
          {p.error}
        </Box>
      ))}
    </Box>
  );
}

export default SentenceField;
