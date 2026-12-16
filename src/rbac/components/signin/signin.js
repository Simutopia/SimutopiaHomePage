import React, { useEffect, useState } from "react";
import {
  Alert,
  AppBar,
  Box,
  Button,
  Container,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  ThemeProvider,
  Toolbar,
  Typography,
} from "@mui/material";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import NavbarScrollButtons from "../../../components/NavbarScrollButtons";
import Footer from "../../../components/Footer";
import { buttonLabelSx, colors, fonts } from "../../../theme/tokens";
import { useSnackbar } from "../snackbar";
import API from "../../constants";

const HEADER_HEIGHT = 56;

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [twoFactorState, setTwoFactorState] = useState(null);
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const showSnackbar = useSnackbar();
  const navigate = useNavigate();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 28);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const handleGoBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  const getSsoReturnUrl = () => {
    const returnTo = new URLSearchParams(window.location.search).get("returnTo");
    if (!returnTo) {
      return null;
    }

    try {
      const target = new URL(returnTo);
      const api = new URL(API.DATA_URL);
      if (
        target.origin !== api.origin ||
        target.pathname !== "/api/sso/authorize" ||
        target.protocol !== api.protocol
      ) {
        return null;
      }
      return target.toString();
    } catch {
      return null;
    }
  };

  const completeSignIn = (user) => {
    const ssoReturnUrl = getSsoReturnUrl();
    if (ssoReturnUrl) {
      window.location.assign(ssoReturnUrl);
      return;
    }
    showSnackbar("Welcome back.", 2500, "success");
    navigate(
      user.roleId?.permissions?.role_management
        ? "/workspace/admin"
        : "/workspace/dashboard",
      { replace: true }
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      if (twoFactorState) {
        const response = await fetch(
          API.DATA_URL + API.DATA_ENDPOINTS.signinTwoFactor,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              mfaToken: twoFactorState.mfaToken,
              code: twoFactorCode.trim(),
            }),
          }
        );
        const data = await response.json();
        if (!response.ok) {
          setErrorMessage(
            data.message || "Invalid verification code. Please try again."
          );
          return;
        }
        if (!data.user) {
          throw new Error("The server returned an invalid sign-in response.");
        }
        completeSignIn(data.user);
        return;
      }

      const response = await fetch(API.DATA_URL + API.DATA_ENDPOINTS.signin, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      });
      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.message || "Unable to sign in. Please try again.");
        return;
      }

      if (data.requiresTwoFactor) {
        setTwoFactorState({
          mfaToken: data.mfaToken,
          setupRequired: Boolean(data.twoFactorSetupRequired),
          qrCodeDataUrl: data.qrCodeDataUrl || "",
          manualEntryKey: data.manualEntryKey || "",
        });
        setTwoFactorCode("");
        return;
      }

      if (!data.user) {
        throw new Error("The server returned an invalid sign-in response.");
      }

      completeSignIn(data.user);
    } catch (error) {
      console.error("Sign-in failed:", error);
      setErrorMessage(
        error.message || "Unable to connect. Please try again shortly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box className="signin-page">
      <ThemeProvider
        theme={(outer) => ({
          ...outer,
          shape: { ...outer.shape, borderRadius: 4 },
        })}
      >
        <AppBar
          id="mainNavbar"
        position="sticky"
        elevation={0}
        sx={{
          color: colors.ink,
          fontFamily: fonts.sans,
          bgcolor: "rgba(255,255,255,0.42)",
          backgroundImage:
            "linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 100%)",
          backdropFilter: "blur(28px) saturate(1.45)",
          WebkitBackdropFilter: "blur(28px) saturate(1.45)",
          borderBottom: "1px solid rgba(255,255,255,0.55)",
          boxShadow: scrolled
            ? "0 8px 28px rgba(33, 37, 41, 0.05)"
            : "0 1px 0 rgba(255,255,255,0.35) inset",
          transition:
            "background-color 200ms ease, border-color 200ms ease, box-shadow 200ms ease",
          "& .MuiTypography-root, & .MuiButton-root, & .MuiIconButton-root": {
            fontFamily: fonts.sans,
          },
        }}
      >
        <Toolbar
          sx={{
            minHeight: { xs: HEADER_HEIGHT, sm: HEADER_HEIGHT },
            height: HEADER_HEIGHT,
            gap: { xs: 0.5, sm: 1 },
            px: { xs: 1.5, sm: 2.5 },
          }}
        >
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              color: "inherit",
              textDecoration: "none",
              mr: { xs: 0, lg: 1.5 },
              flexShrink: 0,
            }}
          >
            <Box
              component="img"
              src="/images/logoSFullRes.png"
              alt=""
              sx={{ height: 40, width: { xs: 18, sm: 22 }, objectFit: "contain" }}
            />
            <Typography
              component="span"
              sx={{
                fontFamily: fonts.sans,
                fontSize: { xs: "1.25rem", sm: "1.65rem" },
                fontWeight: 300,
                letterSpacing: "0.04em",
                whiteSpace: "nowrap",
                color: colors.logoWordmark,
                lineHeight: 1,
              }}
            >
              <Box component="strong" sx={{ fontWeight: 700, color: "inherit" }}>
                SIM
              </Box>
              UTOPIA
            </Typography>
          </Box>
          <NavbarScrollButtons />
          <Button
            onClick={handleGoBack}
            variant="outlined"
            sx={{
              ...buttonLabelSx,
              ml: { xs: "auto", lg: 1 },
              flexShrink: 0,
              color: colors.body,
              borderColor: "rgba(43, 46, 50, 0.22)",
              fontWeight: 600,
              letterSpacing: "0.02em",
              px: 1.75,
              py: 0.45,
              borderRadius: 1.25,
              "&:hover": {
                borderColor: colors.ink,
                bgcolor: "rgba(43, 46, 50, 0.04)",
                color: colors.ink,
              },
            }}
          >
            Go back
          </Button>
        </Toolbar>
      </AppBar>
      </ThemeProvider>

      <Container maxWidth="sm" className="signin-container">
        <Paper
          component="form"
          onSubmit={handleSubmit}
          elevation={0}
          className="signin-card"
        >
          <Stack spacing={2.5} alignItems="stretch">
            <Box className="signin-icon">
              <Box component="img" src="/images/simutopia-mark.png" alt="" />
            </Box>
            <Box textAlign="center">
              <Typography variant="h4" fontWeight={800} letterSpacing="-0.05em">
                Simutopia workspace
              </Typography>
              <Typography color="text.secondary" mt={1}>
                Sign in to securely access your team workspace.
              </Typography>
            </Box>

            {errorMessage && (
              <Alert severity="error" role="alert">
                {errorMessage}
              </Alert>
            )}

            {!twoFactorState ? (
              <>
                <TextField
                  label="Email"
                  type="email"
                  autoComplete="email"
                  required
                  fullWidth
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailRoundedIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  label="Password"
                  type="password"
                  autoComplete="current-password"
                  required
                  fullWidth
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockRoundedIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </>
            ) : (
              <Stack spacing={2} alignItems="stretch">
                {twoFactorState.setupRequired ? (
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      bgcolor: "#f8fafb",
                      border: `1px solid ${colors.borderCard}`,
                      textAlign: "center",
                    }}
                  >
                    <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                      Set up Google Authenticator (Simutopia)
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block" mb={1.5}>
                      Scan this QR code in Google Authenticator, then enter the 6-digit code below.
                    </Typography>
                    {twoFactorState.qrCodeDataUrl && (
                      <Box
                        component="img"
                        src={twoFactorState.qrCodeDataUrl}
                        alt="Google Authenticator QR Code"
                        sx={{
                          width: 180,
                          height: 180,
                          mx: "auto",
                          display: "block",
                          borderRadius: 1.5,
                          border: `1px solid ${colors.borderStrong}`,
                          bgcolor: colors.white,
                          p: 1,
                        }}
                      />
                    )}
                    {twoFactorState.manualEntryKey && (
                      <Typography
                        variant="caption"
                        sx={{
                          mt: 1.5,
                          display: "block",
                          fontFamily: "monospace",
                          wordBreak: "break-all",
                          color: colors.body,
                        }}
                      >
                        Manual key: <strong>{twoFactorState.manualEntryKey}</strong>
                      </Typography>
                    )}
                  </Box>
                ) : (
                  <Typography variant="body2" color="text.secondary" textAlign="center">
                    Enter the 6-digit code from Google Authenticator (or a single-use recovery code from your administrator).
                  </Typography>
                )}

                <TextField
                  label={
                    twoFactorState.setupRequired
                      ? "6-Digit Authenticator Code"
                      : "Authenticator or Recovery Code"
                  }
                  type="text"
                  autoFocus
                  required
                  fullWidth
                  value={twoFactorCode}
                  onChange={(event) => setTwoFactorCode(event.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SecurityRoundedIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                <Button
                  type="button"
                  variant="text"
                  size="small"
                  onClick={() => {
                    setTwoFactorState(null);
                    setTwoFactorCode("");
                    setErrorMessage("");
                  }}
                >
                  Back to password sign-in
                </Button>
              </Stack>
            )}
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={isSubmitting}
              className="signin-submit"
            >
              {isSubmitting
                ? twoFactorState
                  ? "Verifying..."
                  : "Signing in..."
                : twoFactorState
                ? "Verify & Sign in"
                : "Sign in"}
            </Button>
            <Typography variant="caption" textAlign="center" color="text.secondary">
              Access is available to authorized workspace members.
            </Typography>
          </Stack>
        </Paper>
      </Container>
      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Footer />
      </Box>
    </Box>
  );
};

export default Signin;
