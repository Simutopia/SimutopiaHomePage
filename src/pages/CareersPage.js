import { Box, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import ContentPageShell from "../components/ContentPageShell";
import openPositions from "../data/careers";
import {
  bodyTextSx,
  colors,
  contentItemTitleSx,
  logoAccentCycle,
  mutedTextSx,
  subsectionHeadingSx,
} from "../theme/tokens";

const CareersPage = () => (
  <ContentPageShell
    title="Join Us in Our Journey"
    intro="We are always looking for passionate engineers to join our team. Explore our open positions and apply for the role that fits you."
    introMaxWidth={720}
  >
    <Box sx={{ maxWidth: 900, mx: "auto" }}>
      <Typography component="h2" sx={subsectionHeadingSx}>
        Open Positions
      </Typography>

      {openPositions.length > 0 ? (
        <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
          {openPositions.map((position, index) => (
            <Box
              key={position.slug}
              component="li"
              sx={{
                pl: 2,
                mb: 2,
                borderLeft: `3px solid ${
                  logoAccentCycle[index % logoAccentCycle.length]
                }`,
              }}
            >
              <Box
                component={RouterLink}
                to={`/careers/${position.slug}`}
                sx={{
                  display: "block",
                  textDecoration: "none",
                  color: "inherit",
                  "&:hover .position-title, &:focus-visible .position-title": {
                    color: colors.logoWordmark,
                  },
                }}
              >
                <Typography
                  className="position-title"
                  component="h3"
                  sx={contentItemTitleSx}
                >
                  {position.title}
                </Typography>
                {(position.location || position.type) && (
                  <Typography sx={{ ...mutedTextSx, mb: 0.5 }}>
                    {[position.location, position.type].filter(Boolean).join(" · ")}
                  </Typography>
                )}
                {position.listSummary ? (
                  <Typography sx={bodyTextSx}>{position.listSummary}</Typography>
                ) : null}
              </Box>
            </Box>
          ))}
        </Box>
      ) : null}
    </Box>
  </ContentPageShell>
);

export default CareersPage;
