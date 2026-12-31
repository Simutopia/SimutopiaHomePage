import { useCallback, useEffect, useRef, useState } from "react";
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
    video: "/casestudies/excavator-system-design/excavator-system-design-clip.mp4",
    poster: "/casestudies/excavator-system-design/excavator-system-design-clip.jpg",
    caseStudyPath: "/case-studies/excavator-system-design",
    caseStudyLabel: "Excavator System Design",
  },
  {
    title: "Themed Entertainment",
    subtitle: "Ride systems, animatronics, and guest-flow analysis",
    image: "/images/human-flow-poster.jpg",
    video: "/casestudies/human-flow-simulations/human-flow-simulations-clip.mp4",
    poster: "/casestudies/human-flow-simulations/human-flow-simulations-clip.jpg",
    caseStudyPath: "/case-studies/human-flow-simulations",
    caseStudyLabel: "Human Flow Simulations",
  },
  {
    title: "Robotics",
    subtitle: "Quadruped dynamics, whole-body control, and reinforcement learning",
    image: "/images/quadruped-poster.jpg",
    video: "/casestudies/quadruped-motion-control/quadruped-motion-control-clip.mp4",
    poster: "/casestudies/quadruped-motion-control/quadruped-motion-control-clip.jpg",
    caseStudyPath: "/case-studies/quadruped-motion-control",
    caseStudyLabel: "Quadruped Motion Control",
  },
  {
    title: "Hydrogen",
    subtitle: "Electrolyzers, fuel cells, and refueling station models",
    image: "/images/h2-refueling-poster.jpg",
    video: "/casestudies/h2-refueling/h2-refueling-clip.mp4",
    poster: "/casestudies/h2-refueling/h2-refueling-clip.jpg",
    caseStudyPath: "/case-studies/h2-refueling",
    caseStudyLabel: "H₂ Refueling Station System Dynamics Model",
  },
  {
    title: "Animatronics",
    subtitle: "Multi-body dynamics, actuator sizing, and motion control",
    image: "/images/animatronics-poster.jpg",
    video: "/casestudies/animatronics-system-design/animatronics-system-design-clip.mp4",
    poster: "/casestudies/animatronics-system-design/animatronics-system-design-clip.jpg",
    caseStudyPath: "/case-studies/animatronics-system-design",
    caseStudyLabel: "Animatronics System Design",
  },
  {
    title: "Heavy Equipment",
    subtitle: "Power-split hydromechanical CVT modeling and shift control",
    image: "/images/wheel-loader-poster.jpg",
    video: "/casestudies/wheel-loader-cvt-design/wheel-loader-cvt-design-clip.mp4",
    poster: "/casestudies/wheel-loader-cvt-design/wheel-loader-cvt-design-clip.jpg",
    caseStudyPath: "/case-studies/wheel-loader-cvt-design",
    caseStudyLabel: "Wheel Loader CVT Design",
  },
  {
    title: "Bulk Material Handling",
    subtitle: "DEM cosimulation for realistic bulk-material machine loads",
    image: "/images/soil-loads-poster.jpg",
    video: "/casestudies/realistic-soil-loads-using-dem/realistic-soil-loads-using-dem-clip.mp4",
    poster: "/casestudies/realistic-soil-loads-using-dem/realistic-soil-loads-using-dem-clip.jpg",
    caseStudyPath: "/case-studies/realistic-soil-loads-using-dem",
    caseStudyLabel: "Realistic Soil Loads Modeling using DEM",
  },
  {
    title: "Forklift Stability",
    subtitle: "Virtual tests across payload, mast height, and steering",
    image: "/images/forklift-poster.jpg",
    video: "/casestudies/forklift-stability-analysis/forklift-stability-analysis-clip.mp4",
    poster: "/casestudies/forklift-stability-analysis/forklift-stability-analysis-clip.jpg",
    caseStudyPath: "/case-studies/forklift-stability-analysis",
    caseStudyLabel: "Forklift Stability Analysis",
  },
  {
    title: "Mining Loader",
    subtitle: "Digital twin, duty-cycle simulation, and ML stopping-distance sensors",
    image: "/images/mining-loader-poster.jpg",
    video: "/casestudies/mining-loader/mining-loader-clip.mp4",
    poster: "/casestudies/mining-loader/mining-loader-clip.jpg",
    caseStudyPath: "/case-studies/mining-loader",
    caseStudyLabel: "Mining Loader System Design",
  },
  {
    title: "Industrial Automation",
    subtitle: "Multi-domain machines, optimization, and predictive AI",
    image: "/images/industrialAutomation.png",
  },
];

const IMAGE_INTERVAL_MS = 4500;
const STALL_TIMEOUT_MS = 10000;

const wrap = (i) => (i + slides.length) % slides.length;
const slideKey = (slide) => slide.caseStudyPath || slide.title;

const UseCaseCarousel = () => {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", {
    noSsr: true,
  });
  const [{ index, previous }, setPosition] = useState({ index: 0, previous: null });
  // null until the viewer chooses; reduced-motion viewers start paused.
  const [userPaused, setUserPaused] = useState(null);
  const [inView, setInView] = useState(true);
  const [failed, setFailed] = useState({});

  const sectionRef = useRef(null);
  const videoRefs = useRef({});
  const progressRef = useRef(null);
  const elapsedRef = useRef(0);

  const paused = userPaused ?? prefersReducedMotion;
  const playing = !paused && inView;
  const videosEnabled = !prefersReducedMotion || userPaused !== null;
  const hasVideo = (i) => Boolean(slides[i].video) && videosEnabled && !failed[i];
  const activeHasVideo = hasVideo(index);

  const goTo = useCallback((target) => {
    setPosition((current) => {
      const next = wrap(typeof target === "function" ? target(current.index) : target);
      return next === current.index ? current : { index: next, previous: current.index };
    });
  }, []);
  const goNext = useCallback(() => goTo((i) => i + 1), [goTo]);

  const markFailed = useCallback((i) => {
    setFailed((current) => (current[i] ? current : { ...current, [i]: true }));
  }, []);

  const setProgress = useCallback((value) => {
    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, value))})`;
    }
  }, []);

  // Hold playback while the carousel is scrolled out of view.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Every slide starts from the beginning.
  useEffect(() => {
    elapsedRef.current = 0;
    setProgress(0);
    const video = videoRefs.current[index];
    if (video) video.currentTime = 0;
  }, [index, setProgress]);

  // Video slides advance when the clip ends.
  useEffect(() => {
    const video = videoRefs.current[index];
    if (!activeHasVideo || !video || !playing) return undefined;

    let cancelled = false;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise?.catch) {
      playPromise.catch((error) => {
        if (cancelled || error?.name === "AbortError") return;
        if (error?.name === "NotAllowedError") {
          // Autoplay is blocked: wait for the viewer to press play.
          setUserPaused(true);
        } else {
          markFailed(index);
        }
      });
    }

    let frame;
    let lastTime = video.currentTime;
    let lastAdvance = performance.now();
    const tick = (now) => {
      if (video.duration) setProgress(video.currentTime / video.duration);
      if (video.currentTime !== lastTime || document.hidden) {
        lastTime = video.currentTime;
        lastAdvance = now;
      } else if (now - lastAdvance > STALL_TIMEOUT_MS) {
        goNext();
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      video.pause();
    };
  }, [index, activeHasVideo, playing, goNext, markFailed, setProgress]);

  // Image slides (and videos that failed to load) advance on a timer.
  useEffect(() => {
    if (activeHasVideo || !playing) return undefined;

    let frame;
    let last = performance.now();
    const tick = (now) => {
      elapsedRef.current += Math.min(100, Math.max(0, now - last));
      last = now;
      setProgress(elapsedRef.current / IMAGE_INTERVAL_MS);
      if (elapsedRef.current >= IMAGE_INTERVAL_MS) {
        goNext();
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [index, activeHasVideo, playing, goNext, setProgress]);

  const active = slides[index];

  return (
    <Box
      ref={sectionRef}
      component="section"
      aria-roledescription="carousel"
      aria-label="Use-case highlights"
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
      {slides.map((slide, slideIndex) => {
        // Only the current, outgoing, and upcoming clips are loaded.
        const isLoaded =
          slideIndex === index || slideIndex === previous || slideIndex === wrap(index + 1);
        const showVideo = hasVideo(slideIndex);
        return (
          <Box
            key={slideKey(slide)}
            aria-hidden="true"
            sx={{
              position: "absolute",
              inset: 0,
              opacity: slideIndex === index ? 1 : 0,
              transition: prefersReducedMotion ? "none" : "opacity 600ms ease",
              pointerEvents: "none",
            }}
          >
            {showVideo ? (
              <Box
                component="video"
                ref={(node) => {
                  videoRefs.current[slideIndex] = node;
                }}
                src={isLoaded ? slide.video : undefined}
                poster={slide.poster}
                muted
                playsInline
                preload={isLoaded ? "auto" : "none"}
                disablePictureInPicture
                onEnded={slideIndex === index && playing ? goNext : undefined}
                onError={isLoaded ? () => markFailed(slideIndex) : undefined}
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
        );
      })}

      <Box
        aria-live={paused ? "polite" : "off"}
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
        <Box
          role="group"
          aria-roledescription="slide"
          aria-label={` of ${slides.length}`}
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
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 1, md: 1.5 } }}>
          <Box sx={{ display: "flex", alignItems: "center", mx: -0.75 }}>
            {slides.map((slide, slideIndex) => {
              const isActive = slideIndex === index;
              return (
                <Box
                  key={slideKey(slide)}
                  component="button"
                  type="button"
                  aria-label={`Show ${slide.caseStudyLabel || slide.title}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => goTo(slideIndex)}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    height: 28,
                    px: { xs: "5px", sm: "6px" },
                    py: 0,
                    border: 0,
                    bgcolor: "transparent",
                    cursor: "pointer",
                    "&:focus-visible": {
                      outline: "2px solid #fff",
                      outlineOffset: 0,
                      borderRadius: 1,
                    },
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      display: "block",
                      position: "relative",
                      overflow: "hidden",
                      width: isActive ? 28 : 10,
                      height: 10,
                      borderRadius: 999,
                      bgcolor: isActive && !videosEnabled ? "common.white" : "rgba(255,255,255,0.4)",
                      transition: prefersReducedMotion ? "none" : "width 200ms ease",
                    }}
                  >
                    {isActive ? (
                      <Box
                        component="span"
                        ref={progressRef}
                        sx={{
                          position: "absolute",
                          inset: 0,
                          bgcolor: "common.white",
                          transform: "scaleX(0)",
                          transformOrigin: "left",
                        }}
                      />
                    ) : null}
                  </Box>
                </Box>
              );
            })}
          </Box>
          <IconButton
            aria-label={paused ? "Play carousel" : "Pause carousel"}
            onClick={() => setUserPaused(!paused)}
            sx={{ color: "common.white" }}
          >
            {paused ? <PlayArrowRoundedIcon /> : <PauseRoundedIcon />}
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};

export default UseCaseCarousel;
