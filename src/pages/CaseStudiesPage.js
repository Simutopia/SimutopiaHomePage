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
  "Autonomous mining machine",
  "Forklift Stability Analysis",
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
        gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
        gap: contentStackGap,
        maxWidth: 960,
        mx: "auto",
        // Dim siblings only while a completed study is hovered.
        "&:has(.case-study-item:hover) .case-study-item": {
          opacity: 0.45,
        },
        "&:has(.case-study-item:hover) .case-study-item:hover": {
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
            transition: "opacity 200ms ease",
          }}
        >
          <Box
            component={RouterLink}
            to={`/case-studies/${study.slug}`}
            sx={{
              display: "block",
              textDecoration: "none",
              color: "inherit",
              "&:hover .case-study-title": {
                borderBottomColor: colors.accentSoft,
                color: colors.logoWordmark,
              },
              "&:hover .case-study-thumb": {
                transform: "scale(1.04)",
              },
            }}
          >
            {study.poster ? (
              <Box
                className="case-study-thumb"
                component="img"
                src={study.poster}
                alt=""
                sx={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "16 / 9",
                  objectFit: "cover",
                  mb: 1.25,
                  bgcolor: colors.dark,
                  transformOrigin: "center center",
                  transition: "transform 220ms ease",
                  "@media (prefers-reduced-motion: reduce)": {
                    transition: "none",
                  },
                }}
              />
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
              {study.title}
            </Typography>
            <Typography sx={{ ...mutedTextSx, mt: 0.5 }}>
              {study.summary}
            </Typography>
          </Box>
        </Box>
      ))}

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
            component="h2"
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
  </ContentPageShell>
);

export default CaseStudiesPage;
