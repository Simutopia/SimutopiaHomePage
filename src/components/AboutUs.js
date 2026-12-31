import { Box, Container, Link, Typography } from "@mui/material";
import ContentPageShell from "./ContentPageShell";
import CoreValuesSection from "./CoreValuesSection";
import { revealOnMountSx, slideOutOnMountSx } from "../hooks/useRevealOnView";
import { AtmosphereGrid, getLightAtmosphereSx } from "../theme/atmosphere";
import {
  bodyTextSx,
  colors,
  eyebrowSx,
  profileNameSx,
  sectionIntroMb,
  sectionIntroSx,
  sectionPy,
  sectionTitleMb,
  sectionTitleSx,
  valueTitleSx,
} from "../theme/tokens";

const sectionAtmosphere = "mistFlip";
const leadershipAtmosphere = "quiet";

const yearsSince = (year) => new Date().getFullYear() - year;

const StriveStatement = ({ emphasizeColor = colors.ink }) => (
  <>
    We achieve this by delivering specialized tools and engineering services, grounded in our deep
    expertise and passion for{" "}
    <Box
      component="strong"
      sx={{
        fontWeight: 700,
        color: emphasizeColor,
      }}
    >
      model-based design
    </Box>
    .
  </>
);

const leadershipProfiles = [
  {
    name: "Krishna Tamminana",
    image: "/images/krishnaPicture.png",
    imageAlt: "Krishna Tamminana",
    paragraphs: [
      <>Krishna is the President and Founder of Simutopia<sup>®</sup>. He holds a B.Tech from IIT Madras (2003), an M.S.M.E. from The Ohio State University (2005), and {yearsSince(2005)}+ years in engineering, simulation, and analysis.</>,
      "At MathWorks, he helped clients adopt model-based design for multi-domain physical systems and controls across automotive, aerospace, industrial machinery, and medical devices. At Manitowoc Cranes R&D, he helped build a hardware-in-the-loop platform for automated controls testing.",
      "At Walt Disney Imagineering, he developed animation tools for Animatronic figures, supported system integration on attractions including Frozen Ever After and Star Wars: Galaxy’s Edge, and led dynamic simulation of track-based and trackless ride systems for motion analysis and controls design.",
      "Krishna enjoys badminton, biking with his kids, and watching movies.",
    ],
  },
  {
    name: "Gabriel King",
    image: "/images/gabePicture.png",
    imageAlt: "Gabriel King",
    reversed: true,
    paragraphs: [
      <>Gabriel is the Lead Engineer at Simutopia<sup>®</sup>. He holds a B.S. in Mechanical Engineering from the University of Central Florida (2015) and {yearsSince(2014)}+ years in engineering — after six years as an automotive technician working on everything from drag engines to daily drivers.</>,
      "At Walt Disney Parks & Resorts, he built ride timing and capacity simulations, designed vehicle dynamics models in MATLAB, and helped develop and test trackless ride controls. At Dreamscape Immersive, he designed and manufactured physical systems for location-based VR experiences.",
      "As a Systems Engineer at Walt Disney Imagineering, he led ride vehicle testing for Star Wars: Rise of the Resistance and worked on systems design that brought safety, creative intent, and mechanical, electrical, and controls designs together.",
      "Outside work, Gabriel enjoys mountain biking, philosophy, woodworking, and sports cars.",
    ],
  },
];

const advisorProfiles = [
  {
    name: "Michael Tschanz",
    image: "/images/michaelTschanz.png",
    imageAlt: "Michael Tschanz",
    paragraphs: [
      <>Michael is an Advisor to Simutopia<sup>®</sup>. He holds a B.S.E.E. from Ohio Northern University and an M.S.E.E. from the University of Texas at Arlington, with {yearsSince(1990)}+ years in simulation, controls, and engineering technology.</>,
      "At The Walt Disney Company, he recently retired as Director of Engineering Technology and Analysis, where he led a multidisciplinary team of 100+ engineers developing mathematical and physics models for ride systems, transportation, animatronics, and robotics—along with optimization algorithms, servo controllers, and immersive experiences. His design work includes attractions such as Test Track®, Mission: SPACE®, Toy Story Mania!®, Expedition Everest®, and velocity profiles for The Twilight Zone Tower of Terror™ worldwide. He also led Disney’s patented Scientific Data Analytics initiative focused on digital twins and attractions predictive maintenance.",
      "Before Disney, Michael developed precision guidance algorithms and aerospace sensor simulations at Texas Instruments. He is a 2019 inductee into the National Center for Simulation Modeling and Simulation Hall of Fame. Outside work, he is a professional jazz and classical pianist, with further studies through a preparatory scholarship at the Cleveland Institute of Music.",
      "His decades of leadership in modeling, simulation, and analysis help guide Simutopia as we build a premier technical consulting firm.",
    ],
  },
];

const ProfileCards = ({ profiles }) =>
  profiles.map(({ name, image, imageAlt, paragraphs, reversed }, profileIndex) => (
    <Box
      key={name}
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          lg: reversed ? "1.15fr minmax(280px, 0.85fr)" : "minmax(280px, 0.85fr) 1.15fr",
        },
        gridTemplateAreas: {
          xs: '"image" "bio"',
          lg: reversed ? '"bio image"' : '"image bio"',
        },
        alignItems: "stretch",
        maxWidth: 1100,
        mx: "auto",
        px: { xs: 2, md: 3 },
        mb: { xs: 2.5, md: 3 },
        pb: { xs: 2.5, md: 3 },
        borderBottom:
          profileIndex < profiles.length - 1
            ? `1px solid ${colors.border}`
            : "none",
      }}
    >
      <Box
        sx={{
          gridArea: "image",
          overflow: "hidden",
          borderRadius: { xs: 1.5, lg: 2 },
          alignSelf: "stretch",
          minHeight: { xs: 220, lg: 280 },
        }}
      >
        <Box
          component="img"
          src={image}
          alt={imageAlt}
          sx={{
            width: "100%",
            height: "100%",
            minHeight: { xs: 220, lg: 280 },
            objectFit: "cover",
            objectPosition: "center top",
            display: "block",
          }}
        />
      </Box>
      <Box
        sx={{
          gridArea: "bio",
          px: { xs: 0.5, md: 3 },
          py: { xs: 1.5, md: 0.5 },
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          textAlign: reversed ? { xs: "left", lg: "right" } : "left",
        }}
      >
        <Typography
          component="h3"
          sx={{
            ...profileNameSx,
            mb: 0.75,
          }}
        >
          {name}
        </Typography>
        <Box
          sx={{
            width: 40,
            height: 2,
            bgcolor: colors.accentMuted,
            mb: 1.25,
            ml: reversed ? { xs: 0, lg: "auto" } : 0,
            mr: reversed ? { xs: "auto", lg: 0 } : "auto",
          }}
        />
        {paragraphs.map((paragraph, index) => (
          <Typography
            key={index}
            component="p"
            sx={{
              ...bodyTextSx,
              mb: 1,
              lineHeight: 1.65,
            }}
          >
            {paragraph}
          </Typography>
        ))}
      </Box>
    </Box>
  ));

const MissionGoal = () => (
  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
      gap: { xs: 1.5, md: 2 },
      width: "100%",
      maxWidth: 880,
      mx: "auto",
    }}
  >
    <Box
      sx={{
        pl: { xs: 2, md: 2.5 },
        pr: { xs: 1, md: 2 },
        py: { xs: 1, md: 1.25 },
        borderLeft: `3px solid ${colors.accentSoft}`,
        ...slideOutOnMountSx("left"),
      }}
    >
      <Typography
        component="p"
        sx={{
          ...eyebrowSx,
          m: 0,
          mb: 0.65,
        }}
      >
        Mission
      </Typography>
      <Typography
        sx={{
          ...valueTitleSx,
          m: 0,
          fontWeight: 600,
          lineHeight: 1.35,
        }}
      >
        Advancing design and innovation through simulation and analysis.
      </Typography>
    </Box>

    <Box
      sx={{
        pl: { xs: 2, md: 2.5 },
        pr: { xs: 1, md: 2 },
        py: { xs: 1, md: 1.25 },
        borderLeft: `3px solid ${colors.accentBlueSoft}`,
        ...slideOutOnMountSx("right"),
      }}
    >
      <Typography
        component="p"
        sx={{
          ...eyebrowSx,
          m: 0,
          mb: 0.65,
        }}
      >
        Goal
      </Typography>
      <Typography
        sx={{
          ...valueTitleSx,
          m: 0,
          fontWeight: 600,
          lineHeight: 1.35,
        }}
      >
        Empowering clients to deliver products with speed, clarity, and confidence.
      </Typography>
    </Box>
  </Box>
);

const AboutDetail = () => (
  <Box sx={{ bgcolor: colors.pageBackground, color: colors.ink }}>
    <CoreValuesSection />

    <Box
      component="section"
      aria-label="Our Leadership"
      sx={{
        ...getLightAtmosphereSx(leadershipAtmosphere),
        borderTop: `1px solid ${colors.border}`,
        pt: sectionPy,
        pb: { xs: 1.5, md: 2 },
      }}
    >
      <AtmosphereGrid variant={leadershipAtmosphere} />
      <Typography
        variant="h3"
        component="h3"
        sx={{
          ...sectionTitleSx,
          position: "relative",
          my: 0,
          mb: sectionTitleMb,
        }}
      >
        Our Leadership
      </Typography>

      <ProfileCards profiles={leadershipProfiles} />
    </Box>

    <Box
      component="section"
      aria-label="Our Advisors"
      sx={{
        ...getLightAtmosphereSx(sectionAtmosphere),
        borderTop: `1px solid ${colors.border}`,
        pt: sectionPy,
        pb: { xs: 1.5, md: 2 },
      }}
    >
      <AtmosphereGrid variant={sectionAtmosphere} />
      <Typography
        variant="h3"
        component="h3"
        sx={{
          ...sectionTitleSx,
          position: "relative",
          my: 0,
          mb: sectionTitleMb,
        }}
      >
        Our Advisors
      </Typography>

      <ProfileCards profiles={advisorProfiles} />
    </Box>

    <Box
      component="section"
      aria-label="Our Team"
      sx={{
        ...getLightAtmosphereSx(sectionAtmosphere),
        borderTop: `1px solid ${colors.border}`,
        py: sectionPy,
      }}
    >
      <AtmosphereGrid variant={sectionAtmosphere} />
      <Container maxWidth="md" sx={{ position: "relative" }}>
        <Typography
          variant="h3"
          component="h3"
          sx={{
            ...sectionTitleSx,
            my: 0,
            mb: sectionTitleMb,
          }}
        >
          Our Team
        </Typography>

        <Box
          sx={{
            maxWidth: 720,
            mx: "auto",
            overflow: "hidden",
            borderRadius: 2,
            mb: 2.5,
          }}
        >
          <Box
            component="img"
            src="/images/simutopia-team-ultribe-2026.jpg"
            alt="Simutopia team at the Ultribe Paderu Trail Running Event in Vanjangi hills near Araku"
            sx={{
              display: "block",
              width: "100%",
              height: "auto",
            }}
          />
        </Box>

        <Typography
          component="p"
          sx={{
            ...bodyTextSx,
            maxWidth: 720,
            mx: "auto",
            textAlign: "center",
            lineHeight: 1.7,
          }}
        >
          Our India team hit the trails at the Ultribe Paderu Trail Running Event on December 6,
          2026, in the Vanjangi hills near Araku (outside Visakhapatnam). Simutopia is proud to
          support the event as a co-sponsor and {"Ultribe’s"} Engineering Partner. Learn more at{" "}
          <Link
            href="https://www.vtra.run/paderu2026"
            target="_blank"
            rel="noopener noreferrer"
            underline="hover"
            sx={{ color: colors.logoWordmark, fontWeight: 500 }}
          >
            vtra.run/paderu2026
          </Link>
          .
        </Typography>
      </Container>
    </Box>
  </Box>
);

const AboutUs = () => (
  <Box id="aboutUsTarget">
    <ContentPageShell
      title="Who We Are"
      intro="We are a software and engineering consulting company."
    >
      <Box sx={{ mb: sectionIntroMb }}>
        <MissionGoal />
      </Box>
      <Typography
        sx={{
          ...sectionIntroSx,
          maxWidth: 720,
          color: colors.body,
          ...revealOnMountSx(500),
        }}
      >
        <StriveStatement />
      </Typography>
    </ContentPageShell>
    <AboutDetail />
  </Box>
);

export default AboutUs;
