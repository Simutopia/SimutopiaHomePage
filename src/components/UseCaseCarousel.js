import { useEffect, useRef, useState } from "react";
import { Box, Button, IconButton, Typography, useMediaQuery } from "@mui/material";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { Link as RouterLink } from "react-router-dom";
import { buttonLabelSx, colors, fonts } from "../theme/tokens";

const slides = [
  {
    title: "Heavy Equipment",
    subtitle: "System-level machine models, powertrain, and controls",
    image: "/images/excavator-poster.jpg",
    video: "/casestudies/excavator-system-design/excavator-system-design.mp4",
    caseStudyPath: "/case-studies/excavator-system-design",
    caseStudyLabel: "Excavator System Design",
  },
  {
    title: "Themed Entertainment",
    subtitle: "Ride systems, animatronics, and guest-flow analysis",
    image: "/images/human-flow-poster.jpg",
    video: "/casestudies/human-flow-simulations/human-flow-simulations.mp4",
    caseStudyPath: "/case-studies/human-flow-simulations",
    caseStudyLabel: "Human Flow Simulations",
  },
  {
    title: "Animatronics",
    subtitle: "Multi-body dynamics, actuator sizing, and motion control",
    image: "/images/animatronics-poster.jpg",
    video: "/casestudies/animatronics-system-design/animatronics-system-design.mp4",
    caseStudyPath: "/case-studies/animatronics-system-design",
    caseStudyLabel: "Animatronics System Design",
  },
  {
    title: "Bulk Material Handling",
    subtitle: "DEM cosimulation for realistic bulk-material machine loads",
    image: "/images/soil-loads-poster.jpg",
    video: "/casestudies/realistic-soil-loads-using-dem/realistic-soil-loads-using-dem.mp4",
    caseStudyPath: "/case-studies/realistic-soil-loads-using-dem",
    caseStudyLabel: "Realistic Soil Loads Modeling using DEM",
  },
  {
    title: "Heavy Equipment",
    subtitle: "Power-split hydromechanical CVT modeling and shift control",
    image: "/images/wheel-loader-poster.jpg",
    video: "/casestudies/wheel-loader-cvt-design/wheel-loader-cvt-design.mp4",
    caseStudyPath: "/case-studies/wheel-loader-cvt-design",
    caseStudyLabel: "Wheel Loader CVT Design",
  },
  {
    title: "Robotics",
    subtitle: "Quadruped dynamics, whole-body control, and reinforcement learning",
    image: "/images/quadruped-poster.jpg",
    video: "/casestudies/quadruped-motion-control/quadruped-motion-control.mp4",
    caseStudyPath: "/case-studies/quadruped-motion-control",
    caseStudyLabel: "Quadruped Motion Control",
  },
  {
    title: "Forklift Stability",
    subtitle: "Virtual tests across payload, mast height, and steering",
    image: "/images/forklift-poster.jpg",
    video: "/casestudies/forklift-stability-analysis/forklift-stability-analysis.mp4",
    caseStudyPath: "/case-studies/forklift-stability-analysis",
    caseStudyLabel: "Forklift Stability Analysis",
  },
  {
    title: "Mining Loader",
    subtitle: "Digital twin, duty-cycle simulation, and ML stopping-distance sensors",
    image: "/images/mining-loader-poster.jpg",
    video: "/casestudies/mining-loader/mining-loader.mp4",
    caseStudyPath: "/case-studies/mining-loader",
    caseStudyLabel: "Mining Loader System Design",
  },
  {
    title: "Industrial Automation",
    subtitle: "Multi-domain machines, optimization, and predictive AI",
    image: "/images/industrialAutomation.png",
  },
  {
    title: "Hydrogen",
    subtitle: "Electrolyzers, fuel cells, and refueling station models",
    image: "/images/h2-refueling-poster.jpg",
    video: "/casestudies/h2-refueling/h2-refueling.mp4",
    caseStudyPath: "/case-studies/h2-refueling",
    caseStudyLabel: "H₂ Refueling Station System Dynamics Model",
  },
];

const INTERVAL_MS = 4500;

const UseCaseCarousel = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const videoRefs = useRef({});
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (paused || prefersReducedMotion) return undefined;
    const active = slides[index];
    // Don't auto-advance while a video slide is playing in the hero.
    if (active.video) return undefined;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, prefersReducedMotion, index]);

  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([slideIndex, node]) => {
      if (!node) return;
      if (Number(slideIndex) === index && !prefersReducedMotion) {
        node.currentTime = 0;
        const playPromise = node.play();
        if (playPromise?.catch) {
          playPromise.catch(() => {});
        }
      } else {
        node.pause();
      }
    });
  }, [index, prefersReducedMotion]);

  const active = slides[index];

  return (
    <Box
      component="section"
      aria-roledescription="carousel"
      aria-label="Use-case highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      sx={{
        position: "relative",
        height: { xs: "42vh", md: "52vh" },
        minHeight: 260,
        maxHeight: 520,
        overflow: "hidden",
        bgcolor: colors.dark,
        color: "common.white",
      }}
    >
      {slides.map((slide, slideIndex) => (
        <Box
          key={slide.title}
          aria-hidden={slideIndex !== index}
          sx={{
            position: "absolute",
            inset: 0,
            opacity: slideIndex === index ? 1 : 0,
            transition: prefersReducedMotion ? "none" : "opacity 600ms ease",
            pointerEvents: slideIndex === index ? "auto" : "none",
          }}
        >
          {slide.video && !prefersReducedMotion ? (
            <Box
              component="video"
              ref={(node) => {
                if (node) videoRefs.current[slideIndex] = node;
              }}
              src={slide.video}
              poster={slide.image}
              muted
              loop
              playsInline
              preload="metadata"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                objectPosition: "center",
                display: "block",
                bgcolor: colors.dark,
              }}
            />
          ) : (
            <Box
              component="img"
              src={slide.image}
              alt=""
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          )}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(33,37,41,0.82) 0%, rgba(33,37,41,0.45) 48%, rgba(33,37,41,0.2) 100%)",
            }}
          />
        </Box>
      ))}

      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          px: { xs: 2, md: 6 },
          pb: { xs: 4, md: 5 },
          pt: 6,
          maxWidth: 720,
        }}
      >
        <Typography
          component="h1"
          sx={{
            fontFamily: fonts.sans,
            fontSize: { xs: "1.75rem", md: "2.75rem" },
            fontWeight: 300,
            lineHeight: 1.15,
            mb: 1,
          }}
        >
          {active.title}
        </Typography>
        <Typography
          sx={{
            fontFamily: fonts.sans,
            fontSize: { xs: "0.98rem", md: "1.2rem" },
            opacity: 0.92,
            mb: 2.5,
          }}
        >
          {active.subtitle}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: { xs: 1.5, md: 2 },
            mb: 2.5,
          }}
        >
          <Button
            component={RouterLink}
            to="/contact"
            variant="contained"
            disableElevation
            sx={{
              ...buttonLabelSx,
              px: 2.5,
              py: 1,
              fontWeight: 700,
              borderRadius: 1.5,
              bgcolor: colors.accentSoft,
              color: colors.ink,
              "&:hover": {
                bgcolor: colors.accent,
                color: colors.white,
              },
            }}
          >
            Talk to us
          </Button>
          {active.caseStudyPath ? (
            <Box
              component={RouterLink}
              to={active.caseStudyPath}
              sx={{
                ...buttonLabelSx,
                color: "common.white",
                textDecoration: "none",
                fontWeight: 600,
                opacity: 0.95,
                borderBottom: "1px solid rgba(255,255,255,0.55)",
                pb: 0.15,
                transition: "opacity 160ms ease, border-color 160ms ease",
                "&:hover": {
                  opacity: 1,
                  borderColor: "common.white",
                },
              }}
            >
              {active.caseStudyLabel}
            </Box>
          ) : (
            <Box
              component={RouterLink}
              to="/services"
              sx={{
                ...buttonLabelSx,
                color: "common.white",
                textDecoration: "none",
                fontWeight: 600,
                opacity: 0.9,
                borderBottom: "1px solid rgba(255,255,255,0.45)",
                pb: 0.15,
                transition: "opacity 160ms ease, border-color 160ms ease",
                "&:hover": {
                  opacity: 1,
                  borderColor: "common.white",
                },
              }}
            >
              See what we do
            </Box>
          )}
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          {slides.map((slide, slideIndex) => (
            <Box
              key={slide.title}
              component="button"
              type="button"
              aria-label={`Show ${slide.title}`}
              aria-current={slideIndex === index ? "true" : undefined}
              onClick={() => setIndex(slideIndex)}
              sx={{
                width: slideIndex === index ? 28 : 10,
                height: 10,
                border: 0,
                borderRadius: 999,
                p: 0,
                cursor: "pointer",
                bgcolor:
                  slideIndex === index
                    ? "common.white"
                    : "rgba(255,255,255,0.4)",
                transition: prefersReducedMotion ? "none" : "width 200ms ease",
              }}
            />
          ))}
          <IconButton
            aria-label={paused || prefersReducedMotion ? "Play carousel" : "Pause carousel"}
            onClick={() => setPaused((value) => !value)}
            sx={{ color: "common.white", ml: 0.5 }}
          >
            {paused || prefersReducedMotion ? (
              <PlayArrowRoundedIcon />
            ) : (
              <PauseRoundedIcon />
            )}
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};

export default UseCaseCarousel;
