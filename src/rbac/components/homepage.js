import React from "react";
import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import Groups2RoundedIcon from "@mui/icons-material/Groups2Rounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import { Link as RouterLink } from "react-router-dom";
import NavbarScrollButtons from "../../components/NavbarScrollButtons";
import Footer from "../../components/Footer";
import { buttonLabelSx, colors, fonts } from "../../theme/tokens";

const HEADER_HEIGHT = 56;

const highlights = [
  {
    icon: <InsightsRoundedIcon />,
    title: "Built for engineering teams",
    description:
      "A central workspace for the people advancing design, simulation, and analysis.",
  },
  {
    icon: <Groups2RoundedIcon />,
    title: "People and roles, in sync",
    description:
      "Keep Simutopia team accounts and their workspace roles organized together.",
  },
  {
    icon: <AdminPanelSettingsRoundedIcon />,
    title: "Access, thoughtfully managed",
    description:
      "Authorized administrators control membership and permissions from one place.",
  },
];

function HomePage() {
  return (
    <Box className="landing-page">
      <Box className="landing-orb landing-orb-one" />
      <Box className="landing-orb landing-orb-two" />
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
          boxShadow: "0 1px 0 rgba(255,255,255,0.35) inset",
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
            aria-label="Simutopia"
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
            component={RouterLink}
            to="/workspace/signin"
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
            Sign in
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        <Box component="main">
          <Box className="landing-hero">
            <Box className="hero-copy">
              <Chip
                className="hero-badge"
                label="SIMUTOPIA · SECURE WORKSPACE"
                icon={<VerifiedUserRoundedIcon />}
              />
              <Box className="hero-company-logo">
                <Box
                  component="img"
                  src="/images/simutopia-logo.png"
                  alt="Simutopia"
                  className="hero-logo-image"
                />
              </Box>
              <Typography component="h1" className="hero-title">
                ADVANCING DESIGN AND INNOVATION
                <Box component="span" className="hero-title-accent">
                  THROUGH SIMULATION AND ANALYSIS
                </Box>
              </Typography>
              <Typography className="hero-description">
                Welcome to the Simutopia team workspace. Manage people, roles,
                and secure access for the work moving engineering forward.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={4}>
                <Button
                  component={RouterLink}
                  to="/workspace/signin"
                  size="large"
                  variant="contained"
                  endIcon={<ArrowForwardRoundedIcon />}
                  className="hero-cta"
                >
                  Sign in to Simutopia
                </Button>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Box className="trust-dot" />
                  <Typography variant="body2" color="text.secondary">
                    Secure access for Simutopia team members
                  </Typography>
                </Stack>
              </Stack>
              <Stack direction="row" spacing={4} className="hero-stats">
                <Box>
                  <Typography variant="h5" fontWeight={800}>
                    One
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    connected workspace
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="h5" fontWeight={800}>
                    Every
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    roles, clearly managed
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="h5" fontWeight={800}>
                    Always
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    protected by sign-in
                  </Typography>
                </Box>
              </Stack>
            </Box>

            <Box
              className="hero-visual"
              aria-label="Simutopia workspace access overview"
            >
              <Box className="visual-glow" />
              <Card className="workspace-card" elevation={0}>
                <CardContent className="workspace-card-content">
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    mb={3}
                  >
                    <Box>
                      <Typography variant="overline" color="text.secondary">
                        SIMUTOPIA WORKSPACE
                      </Typography>
                      <Typography variant="h6" fontWeight={800}>
                        Team access, in sync
                      </Typography>
                    </Box>
                    <Box className="live-indicator">
                      <Box className="live-dot" />
                      SECURE
                    </Box>
                  </Stack>
                  <Box className="access-chart">
                    <Box className="chart-ring">
                      <Box className="chart-ring-inner">
                        <Typography variant="h4" fontWeight={800}>
                          RBAC
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          access
                        </Typography>
                      </Box>
                    </Box>
                    <Box className="chart-legend">
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          People
                        </Typography>
                        <Typography variant="body2" fontWeight={700}>
                          Teams
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          Roles
                        </Typography>
                        <Typography variant="body2" fontWeight={700}>
                          Access
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          Admin
                        </Typography>
                        <Typography variant="body2" fontWeight={700}>
                          Control
                        </Typography>
                      </Stack>
                    </Box>
                  </Box>
                  <Box className="access-note">
                    <VerifiedUserRoundedIcon fontSize="small" />
                    <Typography variant="caption">
                      Workspace access for authorized members
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
              <Card className="floating-role-card" elevation={0}>
                <CardContent>
                  <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Box className="role-avatar">A</Box>
                    <Box>
                      <Typography variant="body2" fontWeight={800}>
                        Simutopia administrator
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Manage workspace roles
                      </Typography>
                    </Box>
                    <VerifiedUserRoundedIcon
                      className="verified-small"
                      fontSize="small"
                    />
                  </Stack>
                </CardContent>
              </Card>
            </Box>
          </Box>

          <Box component="section" className="highlights-section">
            <Stack
              direction={{ xs: "column", md: "row" }}
              alignItems={{ xs: "flex-start", md: "flex-end" }}
              justifyContent="space-between"
              mb={3}
              gap={1}
              className="highlights-heading"
            >
              <Box>
                <Typography variant="overline" color="primary">
                  SIMULATION · DESIGN · ANALYSIS
                </Typography>
                <Typography variant="h4" fontWeight={800} letterSpacing="-0.04em">
                  One workspace. The right access.
                </Typography>
              </Box>
              <Typography color="text.secondary" maxWidth={380}>
                Simutopia’s engineering work deserves a workspace that is just
                as considered: clear roles, trusted access, and people in sync.
              </Typography>
            </Stack>
            <Box className="highlight-grid">
              {highlights.map((highlight, index) => (
                <Card
                  key={highlight.title}
                  className="highlight-card"
                  elevation={0}
                  style={{ "--card-delay": `${index * 100}ms` }}
                >
                  <CardContent>
                    <Box className="highlight-icon">{highlight.icon}</Box>
                    <Typography variant="h6" fontWeight={800} mb={1}>
                      {highlight.title}
                    </Typography>
                    <Typography color="text.secondary">
                      {highlight.description}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Box>
        </Box>

      </Container>
      <Footer />
    </Box>
  );
}

export default HomePage;
