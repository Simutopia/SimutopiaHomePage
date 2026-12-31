import { useEffect, useRef, useState } from "react";
import { Construction, Handshake, Hub, Public } from "@mui/icons-material";
import { Box, Container, Typography, useMediaQuery } from "@mui/material";
import { alpha } from "@mui/material/styles";
import VDiagram from "./VDiagram";
import { AtmosphereGrid, getLightAtmosphereSx } from "../theme/atmosphere";
import {
  bodyTextSx,
  colors,
  contentItemTitleSx,
  fonts,
  logoAccentCycle,
  sectionIntroMb,
  sectionIntroSx,
  sectionPy,
  sectionTitleSx,
} from "../theme/tokens";

const atmosphere = "blueWash";

const differentiators = [
  {
    icon: Handshake,
    title: "End-to-end partnership",
    text: "Working alongside your team from early-stage concept design through detailed system modeling, testing, and integration.",
  },
  {
    icon: Hub,
    title: "Multi-domain engineering depth",
    text: "Decades of hands-on experience modeling mechanical, electrical, fluid, and thermal systems—along with the control algorithms that drive them.",
  },
  {
    icon: Construction,
    title: "Tool-agnostic expertise",
    text: "Fluent with multiple simulation platforms, we understand their strengths and trade-offs and work with the tools that best fit your workflow.",
  },
  {
    icon: Public,
    title: "Cross-industry perspective",
    text: "Proven experience across diverse industries brings fresh, practical insights to solve your specific engineering challenges.",
  },
];

const WhySimutopia = () => {
  const cardsRef = useRef(null);
  const [cardsVisible, setCardsVisible] = useState(false);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const node = cardsRef.current;
    if (!node) return undefined;

    if (prefersReducedMotion) {
      setCardsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setCardsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <Box
      component="section"
      aria-label="Why Simutopia"
      sx={{
        ...getLightAtmosphereSx(atmosphere),
        py: sectionPy,
        borderTop: `1px solid ${colors.border}`,
      }}
    >
      <AtmosphereGrid variant={atmosphere} />
      <Container maxWidth="lg" sx={{ position: "relative" }}>
        <Box sx={{ maxWidth: 820, mx: "auto", textAlign: "center", mb: sectionIntroMb }}>
          <Typography
            variant="h2"
            component="h2"
            sx={{
              ...sectionTitleSx,
              mb: { xs: 1, md: 1.15 },
            }}
          >
            Why Simutopia?
          </Typography>
          <Typography
            sx={{
              ...sectionIntroSx,
              maxWidth: 760,
            }}
          >
            We believe model-based design paired with the V-model product development framework is
            the best way to deliver complex systems on time and on budget.
          </Typography>
        </Box>

        <Box sx={{ width: "100%", maxWidth: 920, mx: "auto", mb: { xs: 2.5, md: 3 } }}>
          <VDiagram />
        </Box>

        <Typography
          sx={{
            fontFamily: fonts.sans,
            fontSize: { xs: "1.05rem", md: "1.15rem" },
            fontWeight: 500,
            lineHeight: 1.55,
            color: colors.ink,
            textAlign: "center",
            maxWidth: 860,
            mx: "auto",
            mb: { xs: 2.5, md: 3 },
          }}
        >
          We architect system models across both legs of the V, staying with you from concept
          through validation.
        </Typography>

        <Box
          ref={cardsRef}
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
            gap: { xs: 1.75, md: 2.25 },
            maxWidth: 960,
            mx: "auto",
          }}
        >
          {differentiators.map(({ icon: Icon, title, text }, index) => {
            const accent = logoAccentCycle[index % logoAccentCycle.length];
            return (
              <Box
                key={title}
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: { xs: 1.75, md: 2 },
                  bgcolor: "rgba(255, 255, 255, 0.68)",
                  border: `1px solid ${colors.border}`,
                  borderLeft: `3px solid ${accent}`,
                  borderRadius: 1.5,
                  px: { xs: 2, md: 2.5 },
                  py: { xs: 1.85, md: 2.15 },
                  opacity: cardsVisible ? 1 : 0,
                  transform: cardsVisible ? "translateY(0)" : "translateY(24px)",
                  transition:
                    prefersReducedMotion || !cardsVisible
                      ? "none"
                      : `opacity 650ms ease ${index * 110}ms, transform 650ms ease ${index * 110}ms, box-shadow 220ms ease`,
                  "&:hover": prefersReducedMotion
                    ? undefined
                    : {
                        boxShadow: "0 8px 24px rgba(43, 46, 50, 0.06)",
                      },
                }}
              >
                <Box
                  aria-hidden="true"
                  sx={{
                    width: 48,
                    height: 48,
                    mt: 0.25,
                    flexShrink: 0,
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    bgcolor: alpha(accent, 0.14),
                    color: accent,
                    fontSize: 22,
                    boxShadow: `0 0 0 6px ${alpha(accent, 0.07)}`,
                  }}
                >
                  <Icon fontSize="inherit" />
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    component="h3"
                    sx={{
                      ...contentItemTitleSx,
                      fontWeight: 700,
                      mb: 0.45,
                    }}
                  >
                    {title}
                  </Typography>
                  <Typography sx={bodyTextSx}>{text}</Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default WhySimutopia;
