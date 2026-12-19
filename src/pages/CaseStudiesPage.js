import { Box, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import ContentPageShell from "../components/ContentPageShell";
import H2Formula from "../components/H2Formula";
import caseStudies from "../data/caseStudies";
import {
  contentItemTitleSx,
  contentStackGap,
  colors,
  logoAccentCycle,
  mutedTextSx,
} from "../theme/tokens";

/** Listing titles for studies not yet fully authored */
const upcomingTitles = [
  "Battery System Modeling",
  <><H2Formula /> Fuel Cell Power System</>,
  <><H2Formula /> Refueling</>,
  "Traffic Flow Simulation",
];

const CaseStudiesPage = () => (
  <ContentPageShell
    title="Case Studies"
    intro="Selected case studies highlighting our modeling, simulation, and analysis capabilities."
  >
    <Box
      component="ol"
      sx={{
        listStyle: "none",
        m: 0,
        p: 0,
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          md: "repeat(3, minmax(0, 1fr))",
        },
        gap: contentStackGap,
        maxWidth: 1140,
        mx: "auto",
        // Dim siblings only while a completed study is highlighted.
        "&:has(.case-study-item:hover) .case-study-item, &:has(.case-study-item:focus-within) .case-study-item":
          {
            opacity: 0.45,
          },
        "&:has(.case-study-item:hover) .case-study-item:hover, &:has(.case-study-item:focus-within) .case-study-item:focus-within":
          {
            opacity: 1,
          },
      }}
    >
      {caseStudies.map((study, index) => (
        <Box
          key={study.slug}
          className="case-study-item"
          component="li"
          sx={{
            pl: 2,
            borderLeft: `3px solid ${logoAccentCycle[index % logoAccentCycle.length]}`,
            minWidth: 0,
            position: "relative",
            transition: "opacity 200ms ease, transform 200ms ease",
            "&:hover, &:focus-within": {
              transform: "translateY(-4px)",
              zIndex: 1,
            },
            "@media (prefers-reduced-motion: reduce)": {
              transition: "opacity 200ms ease",
              "&:hover, &:focus-within": {
                transform: "none",
              },
            },
          }}
        >
          <Box
            component={RouterLink}
            to={`/case-studies/${study.slug}`}
            sx={{
              display: "block",
              textDecoration: "none",
              color: "inherit",
              "&:hover .case-study-title, &:focus-visible .case-study-title": {
                borderBottomColor: colors.accentSoft,
                color: colors.logoWordmark,
              },
              "&:hover .case-study-thumb, &:focus-visible .case-study-thumb": {
                transform: "scale(1.04)",
              },
              "&:hover .case-study-summary, &:focus-visible .case-study-summary": {
                opacity: 1,
              },
            }}
          >
            {study.poster ? (
              <Box
                sx={{
                  position: "relative",
                  mb: 1.25,
                  overflow: "hidden",
                  aspectRatio: "16 / 9",
                  bgcolor: colors.dark,
                }}
              >
                <Box
                  className="case-study-thumb"
                  component="img"
                  src={study.poster}
                  alt=""
                  sx={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transformOrigin: "center center",
                    transition: "transform 220ms ease",
                    "@media (prefers-reduced-motion: reduce)": {
                      transition: "none",
                    },
                  }}
                />
                <Typography
                  className="case-study-summary"
                  sx={{
                    ...mutedTextSx,
                    position: "absolute",
                    inset: 0,
                    m: 0,
                    p: 1.5,
                    display: { xs: "none", md: "flex" },
                    alignItems: "flex-end",
                    color: "#fff",
                    bgcolor: "rgba(11, 18, 32, 0.78)",
                    opacity: 0,
                    transition: "opacity 200ms ease",
                    pointerEvents: "none",
                    "@media (prefers-reduced-motion: reduce)": {
                      transition: "none",
                    },
                  }}
                >
                  {study.summary}
                </Typography>
              </Box>
            ) : null}
            <Typography
              className="case-study-title"
              component="h2"
              sx={{
                ...contentItemTitleSx,
                mb: 0.35,
                display: "inline",
                borderBottom: `1px solid transparent`,
                color: colors.ink,
              }}
            >
              {study.shortTitle || study.title}
            </Typography>
            <Typography
              sx={{
                ...mutedTextSx,
                mt: 0.5,
                display: { xs: "block", md: "none" },
              }}
            >
              {study.summary}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>

    <Box sx={{ maxWidth: 1140, mx: "auto", mt: { xs: 3, md: 4 } }}>
      <Typography component="h2" sx={{ ...contentItemTitleSx, mb: 1.5 }}>
        Coming soon
      </Typography>
      <Box
        component="ul"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(4, minmax(0, 1fr))",
          },
          gap: contentStackGap,
        }}
      >
        {upcomingTitles.map((title, index) => (
          <Box
            key={typeof title === "string" ? title : index}
            component="li"
            sx={{
              pl: 2,
              borderLeft: `3px solid ${
                logoAccentCycle[(caseStudies.length + index) % logoAccentCycle.length]
              }`,
              minWidth: 0,
            }}
          >
            <Typography
              component="h3"
              sx={{
                ...contentItemTitleSx,
                mb: 0.35,
              }}
            >
              {title}
            </Typography>
            <Typography sx={mutedTextSx}>Details coming soon.</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  </ContentPageShell>
);

export default CaseStudiesPage;
