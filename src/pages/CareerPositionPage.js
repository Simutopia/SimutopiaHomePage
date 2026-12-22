import { Box, Button, List, ListItem, Typography } from "@mui/material";
import { Link as RouterLink, Navigate, useParams } from "react-router-dom";
import ContentPageShell from "../components/ContentPageShell";
import { getPositionBySlug } from "../data/careers";
import {
  bodyTextSx,
  buttonLabelSx,
  colors,
  contentItemTitleSx,
  mutedTextSx,
} from "../theme/tokens";

const backLinkSx = {
  ...bodyTextSx,
  color: colors.ink,
  fontWeight: 600,
  textDecoration: "none",
  borderBottom: `1px solid ${colors.accentSoft}`,
  width: "fit-content",
  display: "inline-block",
  "&:hover": { color: colors.logoWordmark },
};

const DetailList = ({ title, items }) => {
  if (!items || items.length === 0) return null;
  return (
    <Box sx={{ mt: 3 }}>
      <Typography component="h2" sx={contentItemTitleSx}>
        {title}
      </Typography>
      <List disablePadding>
        {items.map((item) => (
          <ListItem
            key={item}
            disableGutters
            sx={{
              display: "list-item",
              listStyleType: "disc",
              ml: 2.25,
              py: 0.4,
            }}
          >
            <Typography sx={bodyTextSx}>{item}</Typography>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

const CareerPositionPage = () => {
  const { slug } = useParams();
  const position = getPositionBySlug(slug);

  if (!position) {
    return <Navigate to="/careers" replace />;
  }

  const description = Array.isArray(position.description)
    ? position.description
    : position.description
      ? [position.description]
      : [];

  return (
    <ContentPageShell
      title={position.title}
      beforeTitle={
        <Typography component={RouterLink} to="/careers" sx={backLinkSx}>
          ← All positions
        </Typography>
      }
      maxWidth="md"
    >
      {(position.location || position.type) && (
        <Typography sx={{ ...mutedTextSx, textAlign: "center", mb: 3 }}>
          {[position.location, position.type].filter(Boolean).join(" · ")}
        </Typography>
      )}

      {position.summary ? (
        <Box>
          <Typography component="h2" sx={contentItemTitleSx}>
            Job summary
          </Typography>
          {(Array.isArray(position.summary)
            ? position.summary
            : [position.summary]
          ).map((paragraph) => (
            <Typography key={paragraph} sx={{ ...bodyTextSx, mb: 1.25 }}>
              {paragraph}
            </Typography>
          ))}
        </Box>
      ) : null}

      {description.length > 0 ? (
        <Box sx={{ mt: 3 }}>
          <Typography component="h2" sx={contentItemTitleSx}>
            Description
          </Typography>
          {description.map((paragraph) => (
            <Typography key={paragraph} sx={{ ...bodyTextSx, mb: 1.25 }}>
              {paragraph}
            </Typography>
          ))}
        </Box>
      ) : null}

      <DetailList title="Responsibilities" items={position.responsibilities} />
      <DetailList title="Requirements" items={position.requirements} />
      <DetailList
        title="Minimum Qualifications"
        items={position.minimumQualifications}
      />
      <DetailList
        title="Additional Qualifications"
        items={position.additionalQualifications}
      />

      <Box
        sx={{
          mt: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1.25,
        }}
      >
        <Button
          component="a"
          href={`mailto:consulting@simutopia.com?subject=${encodeURIComponent(
            `Application: ${position.title}`
          )}`}
          variant="contained"
          disableElevation
          sx={{
            ...buttonLabelSx,
            px: 3,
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
          Apply by email
        </Button>
        <Typography sx={{ ...mutedTextSx, textAlign: "center" }}>
          Send your application to consulting@simutopia.com and attach your CV
          and any other relevant files.
        </Typography>
      </Box>
    </ContentPageShell>
  );
};

export default CareerPositionPage;
