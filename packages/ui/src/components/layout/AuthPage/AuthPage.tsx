import React from 'react';
import { Box, TextField, Typography, Checkbox, FormControlLabel, Backdrop, Snackbar, Alert, Divider, IconButton, ButtonBase } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import GitHubIcon from '@mui/icons-material/GitHub';
import { tokens } from '@mitumba/tokens';
import { AuthPageProps, AuthPagePhoneLabels } from './AuthPage.types';
import { AuthSubmitButton } from '../../foundation/AuthSubmitButton';
import { PhoneInput } from '../../forms/PhoneInput';
import { OTPInput } from '../../forms/OTPInput';
import { LegalLinks } from '../../navigation/LegalLinks';
import { useMitumbaFormat, type PhoneFormat } from '../../../format';

const DEFAULT_PHONE_LABELS: AuthPagePhoneLabels = {
  usePhone: 'Use phone number instead',
  useEmail: 'Use email instead',
  phoneLabel: 'Phone number',
  sendCode: 'Send code',
  sending: 'Sending...',
  codeAriaLabel: '6-digit code',
  codeHelp: 'Enter the code we sent to {phone}',
  resendCountdown: 'Send a new code in {time}',
  resend: 'Send a new code',
  changeNumber: 'Change number',
};

export function AuthPage({
  onLogin,
  onSignUp,
  onForgotPassword,
  onResetPassword,
  onSocialAuth,
  onViewChange,
  loading = false,
  error,
  success,
  info,
  warning,
  view = 'signin',
  socialProviders,
  theme = 'mitumba-light',
  illustrationUrl,
  heroImageUrl,
  footerActions,
  titleLevel,
  phoneAuth = false,
  dialCode,
  phoneStep = 'number',
  onPhoneSubmit,
  onPhoneVerify,
  phoneResendIn,
  onPhoneResend,
  onPhoneChangeNumber,
  phoneLabels,
  legalLinks,
  legalLinksLabel = 'Legal',
}: AuthPageProps): React.ReactElement {
  // Preserve the existing <h4> heading element when no explicit level is set.
  const headingComponent = (titleLevel ? `h${titleLevel}` : 'h4') as React.ElementType;
  const [currentView, setCurrentView] = React.useState<'signin' | 'signup' | 'forgot' | 'reset'>(view);
  const [isTransitioning, setIsTransitioning] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [remember, setRemember] = React.useState(false);
  const [method, setMethod] = React.useState<'email' | 'phone'>('email');
  const [nationalPhone, setNationalPhone] = React.useState('');
  const [otp, setOtp] = React.useState('');
  const activePanelRef = React.useRef<HTMLDivElement>(null);
  const formatContext = useMitumbaFormat();
  const labels: AuthPagePhoneLabels = { ...DEFAULT_PHONE_LABELS, ...phoneLabels };
  const previousViewRef = React.useRef(currentView);

  React.useEffect(() => { setCurrentView(view); }, [view]);

  React.useEffect(() => {
    if (isTransitioning || previousViewRef.current === currentView) return;

    previousViewRef.current = currentView;
    const focusTarget = activePanelRef.current?.querySelector<HTMLElement>(
      'input:not([disabled]), button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
    );
    focusTarget?.focus();
  }, [currentView, isTransitioning]);

  // Phone path: the calling code can be overridden; the example follows it so the placeholder stays right.
  const phoneFormat: PhoneFormat = (() => {
    const base = formatContext.phone;
    if (!dialCode || dialCode === base.callingCode) return base;
    const baseDigits = base.callingCode.replace(/\D/g, '');
    const national = base.example.replace(/\D/g, '').slice(baseDigits.length);
    return { ...base, callingCode: dialCode, example: `${dialCode}${national}` };
  })();
  const minPhoneDigits = Math.min(...phoneFormat.nationalLength);
  const phoneActive = phoneAuth && method === 'phone' && (currentView === 'signin' || currentView === 'signup');

  // Move focus into the first field when the phone path opens, closes or changes step.
  const previousPhoneRef = React.useRef({ method, phoneStep });
  React.useEffect(() => {
    const previous = previousPhoneRef.current;
    previousPhoneRef.current = { method, phoneStep };
    if (previous.method === method && previous.phoneStep === phoneStep) return;
    activePanelRef.current
      ?.querySelector<HTMLElement>('input:not([disabled])')
      ?.focus();
  }, [method, phoneStep]);

  const handleViewChange = (newView: 'signin' | 'signup' | 'forgot' | 'reset') => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentView(newView);
      onViewChange?.(newView);
      setTimeout(() => setIsTransitioning(false), 800);
    }, 0);
  };

  const isSignUp = currentView === 'signup';
  const isForgot = currentView === 'forgot';
  const isDark = theme === 'mitumba-dark';

  const handleLoginSubmit = (e?: React.FormEvent | React.MouseEvent) => {
    e?.preventDefault();
    onLogin?.(email, password, remember);
  };

  const handleSignUpSubmit = (e?: React.FormEvent | React.MouseEvent) => {
    e?.preventDefault();
    onSignUp?.(email, password);
  };

  const handleForgotPasswordSubmit = (e?: React.FormEvent | React.MouseEvent) => {
    e?.preventDefault();
    onForgotPassword?.(email);
  };

  const handleResetPasswordSubmit = (e?: React.FormEvent | React.MouseEvent) => {
    e?.preventDefault();
    onResetPassword?.(password, confirmPassword);
  };

  // Gradient panel side logic — no nested ternary
  const gradientLeft = isSignUp || isForgot;
  const gradientClipPath = (() => {
    if (isTransitioning) return 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
    if (gradientLeft) return 'polygon(0% 0%, 40% 0%, 55% 100%, 0% 100%)';
    return 'polygon(60% 0%, 100% 0%, 100% 100%, 45% 100%)';
  })();

  const snackbarSeverity = (() => {
    if (error) return 'error' as const;
    if (success) return 'success' as const;
    if (info) return 'info' as const;
    return 'warning' as const;
  })();

  const textColor = isDark ? tokens.colors.white : tokens.colors.textPrimary;
  const subtitleColor = isDark ? tokens.colors.divider : tokens.colors.textSecondary;

  const socialButtons = (mode: 'login' | 'signup') => (
    <>
      <Divider sx={{ my: `${tokens.spacing.lg}px`, color: subtitleColor }}>OR</Divider>
      <Box sx={{ display: 'flex', gap: `${tokens.spacing.lg}px`, justifyContent: 'center', mb: `${tokens.spacing.lg}px` }}>
        {socialProviders ? (
          socialProviders.map((provider) => (
            <IconButton
              key={provider.name}
              onClick={() => onSocialAuth?.(provider.name, mode)}
              disabled={loading}
              sx={{ border: 1, borderColor: tokens.colors.border, color: textColor, '&:hover': { borderColor: tokens.colors.green, bgcolor: tokens.colors.green, color: tokens.colors.white } }}
            >
              {provider.icon}
            </IconButton>
          ))
        ) : (
          <>
            <IconButton aria-label="Sign in with Google" onClick={() => onSocialAuth?.('google', mode)} disabled={loading} sx={{ border: 1, borderColor: tokens.colors.border, '&:hover': { borderColor: tokens.colors.green, bgcolor: tokens.colors.green, color: tokens.colors.white } }}>
              <GoogleIcon />
            </IconButton>
            <IconButton aria-label="Sign in with GitHub" onClick={() => onSocialAuth?.('github', mode)} disabled={loading} sx={{ border: 1, borderColor: tokens.colors.border, '&:hover': { borderColor: tokens.colors.green, bgcolor: tokens.colors.green, color: tokens.colors.white } }}>
              <GitHubIcon />
            </IconButton>
          </>
        )}
      </Box>
    </>
  );

  const formPadding = { xs: `${tokens.spacing.xl}px`, md: `${tokens.spacing.giant}px` };
  // A form panel is in normal flow, so the card grows with its content and never scrolls inside.
  // MIN heights (the old fixed 600px / 100vh were the cause of the inner scrollbar) keep a short view
  // vertically centred exactly as before. The panel takes its half of the card: the left views sit at
  // the start, the right views are pushed to the end.
  const panelSx = (side: 'left' | 'right') => ({
    position: 'relative' as const,
    width: { xs: '100%', md: '50%' },
    minHeight: { xs: '100vh', md: 600 },
    ml: side === 'right' ? { md: 'auto' } : 0,
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'center',
    p: formPadding,
  });

  // Inline link-as-button style — satisfies jsx-a11y/anchor-is-valid
  const linkBtnSx = { color: tokens.colors.green, fontWeight: 'bold', cursor: 'pointer', background: 'none', border: 'none', padding: 0, font: 'inherit', textDecoration: 'underline', '&:hover': { color: tokens.colors.greenDark } };

  // Explicit white background on all inputs — prevents grey bleed-through from overlapping panels
  const tfSx = { '& .MuiInputBase-root': { bgcolor: tokens.colors.surface } };

  const handlePhoneSubmit = (mode: 'signin' | 'signup') => (e?: React.FormEvent | React.MouseEvent) => {
    e?.preventDefault();
    if (nationalPhone.length < minPhoneDigits) return;
    onPhoneSubmit?.(nationalPhone, phoneFormat.callingCode, mode);
  };

  React.useEffect(() => { if (phoneStep === 'number') setOtp(''); }, [phoneStep]);

  const methodSwitch = (to: 'email' | 'phone') => (
    <Box sx={{ textAlign: 'center', mt: `${tokens.spacing.lg}px` }}>
      <ButtonBase onClick={() => setMethod(to)} sx={{ ...linkBtnSx, minHeight: 48 }}>
        {to === 'phone' ? labels.usePhone : labels.useEmail}
      </ButtonBase>
    </Box>
  );

  // The phone path of the sign-in and sign-up views: the number step, then the six-box code step.
  const phoneBlock = (mode: 'signin' | 'signup') => {
    const formName = mode === 'signin' ? 'sign-in' : 'sign-up';
    return (
      <Box>
        {phoneStep === 'code' ? (
          <Box component="form" aria-label={`${formName}-phone-code-form`} onSubmit={(e: React.FormEvent) => e.preventDefault()}>
            <Typography variant="body2" sx={{ mb: `${tokens.spacing.lg}px`, color: subtitleColor }}>
              {labels.codeHelp.replace('{phone}', `${phoneFormat.callingCode} ${nationalPhone}`)}
            </Typography>
            <OTPInput
              variant="boxes"
              value={otp}
              onChange={setOtp}
              onComplete={(code) => onPhoneVerify?.(nationalPhone, code, mode)}
              error={!!error}
              loading={loading}
              aria-label={labels.codeAriaLabel}
              autoFocus
              resendIn={phoneResendIn}
              resendCountdownLabel={labels.resendCountdown}
              resendLabel={labels.resend}
              onResend={onPhoneResend}
              changeNumberLabel={labels.changeNumber}
              onChangeNumber={() => { setOtp(''); onPhoneChangeNumber?.(); }}
            />
          </Box>
        ) : (
          <Box component="form" aria-label={`${formName}-phone-form`} onSubmit={handlePhoneSubmit(mode)}>
            <PhoneInput
              label={labels.phoneLabel}
              value={nationalPhone}
              onChange={setNationalPhone}
              phone={phoneFormat}
            />
            <AuthSubmitButton
              fullWidth
              loading={loading}
              disabled={nationalPhone.length < minPhoneDigits}
              label={loading ? labels.sending : labels.sendCode}
              sx={{ py: 1.5, mt: `${tokens.spacing.xl}px`, mb: `${tokens.spacing.lg}px` }}
            />
          </Box>
        )}
        {methodSwitch('email')}
        {(onSocialAuth || socialProviders) && socialButtons(mode === 'signin' ? 'login' : 'signup')}
        <Box sx={{ textAlign: 'center', mt: `${tokens.spacing.lg}px` }}>
          <Typography variant="body2" color={subtitleColor} component="span">
            {mode === 'signin' ? 'Don\'t have an account? ' : 'Already have an account? '}
            <ButtonBase onClick={() => handleViewChange(mode === 'signin' ? 'signup' : 'signin')} sx={linkBtnSx}>{mode === 'signin' ? 'Sign Up' : 'Sign In'}</ButtonBase>
          </Typography>
        </Box>
        {mode === 'signin' && footerActions && <Box sx={{ textAlign: 'center', mt: `${tokens.spacing.lg}px` }}>{footerActions}</Box>}
      </Box>
    );
  };

  const legal = legalLinks && legalLinks.length > 0
    ? <Box sx={{ mt: `${tokens.spacing.xl}px` }}><LegalLinks links={legalLinks} aria-label={legalLinksLabel} /></Box>
    : null;

  return (    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: isDark ? tokens.colors.backgroundDark : tokens.colors.background, p: { xs: 0, md: `${tokens.spacing.lg}px` } }}>
      <Backdrop open={loading} sx={{ zIndex: 1000, color: tokens.colors.white }} />

      <Box sx={{ position: 'relative', width: '100%', maxWidth: { xs: '100%', md: 1000 }, minHeight: { xs: '100vh', md: 600 }, display: 'flex', bgcolor: isDark ? tokens.colors.surfaceDark : tokens.colors.surface, borderRadius: { xs: 0, md: `${tokens.radius.xl}px` }, boxShadow: { xs: 'none', md: tokens.shadows.elevated }, overflow: 'hidden' }}>

        {/* Gradient panel */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: heroImageUrl ? `linear-gradient(135deg, ${tokens.colors.green}cc, ${tokens.colors.earth}99), url(${heroImageUrl})` : `linear-gradient(135deg, ${tokens.colors.green}, ${tokens.colors.earth})`, backgroundSize: 'cover', backgroundPosition: 'center', clipPath: gradientClipPath, transition: 'clip-path 0.8s cubic-bezier(0.65, 0, 0.35, 1)', flexDirection: 'column', alignItems: gradientLeft ? 'flex-start' : 'flex-end', justifyContent: 'center', color: tokens.colors.white, p: `${tokens.spacing.giant}px`, pl: gradientLeft ? `${tokens.spacing.xxxl}px` : `${tokens.spacing.giant}px`, pr: gradientLeft ? `${tokens.spacing.giant}px` : `${tokens.spacing.xxxl}px`, zIndex: 10 }}>
          <Box sx={{ opacity: isTransitioning ? 0 : 1, transition: 'opacity 0.3s', textAlign: 'center', maxWidth: 400 }}>
            <Typography variant="h3" fontWeight="bold" gutterBottom sx={{ color: tokens.colors.white }}>Mitumba</Typography>
            <Typography component="p" variant="h6" sx={{ opacity: 0.9, mt: `${tokens.spacing.lg}px`, color: tokens.colors.white }}>Your ultimate marketplace for sustainable fashion.</Typography>
            {illustrationUrl && <Box component="img" src={illustrationUrl} alt="Mitumba Illustration" sx={{ mt: `${tokens.spacing.xxxl}px`, maxWidth: '100%', maxHeight: '200px', objectFit: 'contain' }} />}
          </Box>
        </Box>

        {/* Sign In — left */}
        {currentView === 'signin' && (
          <Box ref={activePanelRef} sx={panelSx('left')}>
          <Typography component={headingComponent} variant="h4" fontWeight="bold" gutterBottom color={textColor}>Sign In</Typography>
          <Typography variant="body2" sx={{ mb: `${tokens.spacing.xxxl}px`, color: subtitleColor }}>Welcome back! Please login to your account.</Typography>
          {phoneActive ? phoneBlock('signin') : (
          <Box component="form" aria-label="sign-in-form" onSubmit={handleLoginSubmit}>
            <TextField sx={tfSx} fullWidth label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} margin="normal" required />
            <TextField sx={tfSx} fullWidth label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} margin="normal" required />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: `${tokens.spacing.md}px`, mb: `${tokens.spacing.xxl}px` }}>
              <FormControlLabel control={<Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} color="primary" />} label={<Typography variant="body2" color={textColor}>Remember me</Typography>} />
              <ButtonBase onClick={() => handleViewChange('forgot')} sx={{ ...linkBtnSx, fontWeight: 'normal' }}>Forgot password?</ButtonBase>
            </Box>
            <AuthSubmitButton fullWidth loading={loading} label={loading ? 'Signing in...' : 'Sign In'} sx={{ py: 1.5, mb: `${tokens.spacing.lg}px` }} onClick={() => handleLoginSubmit()} />
            {phoneAuth && methodSwitch('phone')}
            {(onSocialAuth || socialProviders) && socialButtons('login')}
            <Box sx={{ textAlign: 'center', mt: `${tokens.spacing.lg}px` }}>
              <Typography variant="body2" color={subtitleColor} component="span">
                {'Don\'t have an account? '}
                <ButtonBase onClick={() => handleViewChange('signup')} sx={linkBtnSx}>Sign Up</ButtonBase>
              </Typography>
            </Box>
            {footerActions && <Box sx={{ textAlign: 'center', mt: `${tokens.spacing.lg}px` }}>{footerActions}</Box>}
          </Box>
          )}
          {legal}
          </Box>
        )}

        {/* Sign Up — right */}
        {currentView === 'signup' && (
          <Box ref={activePanelRef} sx={panelSx('right')}>
          <Typography component={headingComponent} variant="h4" fontWeight="bold" gutterBottom color={textColor}>Sign Up</Typography>
          <Typography variant="body2" sx={{ mb: `${tokens.spacing.xxxl}px`, color: subtitleColor }}>Create your account to get started.</Typography>
          {phoneActive ? phoneBlock('signup') : (
          <Box component="form" aria-label="sign-up-form" onSubmit={handleSignUpSubmit}>
            <TextField sx={tfSx} fullWidth label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} margin="normal" required />
            <TextField sx={tfSx} fullWidth label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} margin="normal" required />
            <AuthSubmitButton fullWidth loading={loading} label={loading ? 'Creating account...' : 'Sign Up'} sx={{ py: 1.5, mt: `${tokens.spacing.xl}px`, mb: `${tokens.spacing.lg}px` }} />
            {phoneAuth && methodSwitch('phone')}
            {(onSocialAuth || socialProviders) && socialButtons('signup')}
            <Box sx={{ textAlign: 'center', mt: `${tokens.spacing.lg}px` }}>
              <Typography variant="body2" color={subtitleColor} component="span">
                Already have an account?{' '}
                <ButtonBase onClick={() => handleViewChange('signin')} sx={linkBtnSx}>Sign In</ButtonBase>
              </Typography>
            </Box>
          </Box>
          )}
          {legal}
          </Box>
        )}

        {/* Forgot Password — right */}
        {currentView === 'forgot' && (
          <Box ref={activePanelRef} sx={panelSx('right')}>
          <Typography component={headingComponent} variant="h4" fontWeight="bold" gutterBottom color={textColor}>Forgot Password</Typography>
          <Typography variant="body2" sx={{ mb: `${tokens.spacing.xxxl}px`, color: subtitleColor }}>Enter your email and we&apos;ll send you a reset link.</Typography>
          <Box component="form" aria-label="forgot-password-form" onSubmit={handleForgotPasswordSubmit}>
            <TextField sx={tfSx} fullWidth label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} margin="normal" required />
            <AuthSubmitButton fullWidth loading={loading} label={loading ? 'Sending...' : 'Send Reset Link'} sx={{ py: 1.5, mt: `${tokens.spacing.xl}px`, mb: `${tokens.spacing.lg}px` }} />
            <Box sx={{ textAlign: 'center', mt: `${tokens.spacing.lg}px` }}>
              <Typography variant="body2" color={subtitleColor} component="span">
                Remember your password?{' '}
                <ButtonBase onClick={() => handleViewChange('signin')} sx={linkBtnSx}>Sign In</ButtonBase>
              </Typography>
            </Box>
          </Box>
          </Box>
        )}

        {/* Reset Password — left */}
        {currentView === 'reset' && (
          <Box ref={activePanelRef} sx={panelSx('left')}>
          <Typography component={headingComponent} variant="h4" fontWeight="bold" gutterBottom color={textColor}>Reset Password</Typography>
          <Typography variant="body2" sx={{ mb: `${tokens.spacing.xxxl}px`, color: subtitleColor }}>Enter your new password below.</Typography>
          <Box component="form" aria-label="reset-password-form" onSubmit={handleResetPasswordSubmit}>
            <TextField sx={tfSx} fullWidth label="New Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} margin="normal" required />
            <TextField sx={tfSx} fullWidth label="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} margin="normal" required />
            <AuthSubmitButton fullWidth loading={loading} label={loading ? 'Resetting...' : 'Reset Password'} sx={{ py: 1.5, mt: `${tokens.spacing.xl}px`, mb: `${tokens.spacing.lg}px` }} />
            <Box sx={{ textAlign: 'center', mt: `${tokens.spacing.lg}px` }}>
              <Typography variant="body2" color={subtitleColor} component="span">
                Back to{' '}
                <ButtonBase onClick={() => handleViewChange('signin')} sx={linkBtnSx}>Sign In</ButtonBase>
              </Typography>
            </Box>
          </Box>
          </Box>
        )}

      </Box>

      <Snackbar open={!!(error || success || info || warning)} autoHideDuration={6000} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert
          severity={snackbarSeverity}
          role={snackbarSeverity === 'error' || snackbarSeverity === 'warning' ? 'alert' : 'status'}
        >
          {error || success || info || warning}
        </Alert>
      </Snackbar>
    </Box>
  );
}
