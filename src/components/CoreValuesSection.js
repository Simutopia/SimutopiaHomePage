import { Box, Container, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import coreValues from "../data/coreValues";
import useRevealOnView, { revealSx } from "../hooks/useRevealOnView";
import { AtmosphereGrid, getLightAtmosphereSx } from "../theme/atmosphere";
import {
  bodyTextSx,
  colors,
  contentItemTitleSx,
  fonts,
  mutedTextSx,
  sectionIntroMb,
  sectionIntroSx,
  sectionPy,
  sectionTitleSx,
} from "../theme/tokens";

const atmosphere = "greenWash";

const CoreValuesSection = () => {
  // The initial delay lets the Mission and Goal statements lead on tall screens.
  const { ref: valuesRef, delays } = useRevealOnView({ stagger: 120, initialDelay: 600 });

  return (
    <Box
      component="section"
      aria-label="Core Values"
      sx={{
        ...getLightAtmosphereSx(atmosphere),
        py: sectionPy,
        borderTop: `1px solid ${colors.border}`,
      }}
    >
      <AtmosphereGrid variant={atmosphere} />
      <Container maxWidth="lg" sx={{ position: "relative" }}>
        <Typography
          variant="h3"
          component="h3"
          sx={{
            ...sectionTitleSx,
            my: 0,
            mb: { xs: 1, md: 1.15 },
          }}
        >
          Core Values
        </Typography>
        <Typography
          sx={{
            ...sectionIntroSx,
            maxWidth: 640,
            mb: sectionIntroMb,
          }}
        >
          These five values guide how we work, hire, and grow together — our core DNA:{" "}
          {coreValues.map((value, index) => (
            <Box component="span" key={value.letter}>
              <Box
                component="span"
                sx={{
                  fontWeight: 700,
                  color: value.color,
                }}
              >
                {value.letter}
              </Box>
              {index < coreValues.length - 1 ? (
                <Box component="span" sx={{ color: colors.borderStrong }}>
                  -
                </Box>
              ) : null}
            </Box>
          ))}
          .
        </Typography>

        <Box
          ref={valuesRef}
          sx={{
            display: "grid",
            // Four tracks with two-track cards lets an odd last card sit centered.
            gridTemplateColumns: { xs: "1fr", md: "repeat(4, minmax(0, 1fr))" },
            gap: { xs: 1.75, md: 2.25 },
            maxWidth: 960,
            mx: "auto",
          }}
        >
          {coreValues.map((value, index) => {
            const isLastOdd = index === coreValues.length - 1 && index % 2 === 0;
            return (
              <Box
                key={value.letter}
                component="article"
                sx={{
                  gridColumn: { md: isLastOdd ? "2 / span 2" : "span 2" },
                  display: "flex",
                  alignItems: "flex-start",
                  gap: { xs: 1.75, md: 2 },
                  bgcolor: "rgba(255, 255, 255, 0.68)",
                  border: `1px solid ${colors.border}`,
                  borderLeft: `3px solid ${value.color}`,
                  borderRadius: 1.5,
                  px: { xs: 2, md: 2.5 },
                  py: { xs: 1.85, md: 2.15 },
                  "@media (prefers-reduced-motion: no-preference)": {
                    transition: "box-shadow 220ms ease",
                    "&:hover": { boxShadow: "0 8px 24px rgba(43, 46, 50, 0.06)" },
                  },
                  ...revealSx(delays[index]),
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
                    bgcolor: alpha(value.color, 0.14),
                    color: value.color,
                    fontFamily: fonts.sans,
                    fontSize: 22,
                    fontWeight: 700,
                    lineHeight: 1,
                    boxShadow: `0 0 0 6px ${alpha(value.color, 0.07)}`,
                  }}
                >
                  {value.letter}
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    component="h4"
                    sx={{
                      ...contentItemTitleSx,
                      fontWeight: 700,
                      mb: 0.15,
                    }}
                  >
                    {value.title}
                  </Typography>
                  <Typography
                    sx={{
                      ...mutedTextSx,
                      fontStyle: "italic",
                      fontWeight: 500,
                      color: colors.soft,
                      mb: 0.75,
                    }}
                  >
                    {value.mantra}
                  </Typography>
                  <Box
                    component="ul"
                    sx={{
                      m: 0,
                      pl: 2.1,
                      "& li:last-child": { mb: 0 },
                    }}
                  >
                    {value.points.map((point) => (
                      <Typography
                        key={point}
                        component="li"
                        sx={{
                          ...bodyTextSx,
                          mb: 0.45,
                        }}
                      >
                        {point}
                      </Typography>
                    ))}
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default CoreValuesSection;
