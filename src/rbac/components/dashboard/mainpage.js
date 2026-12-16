import React, { useEffect, useMemo, useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import AppsOutlinedIcon from "@mui/icons-material/AppsOutlined";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import { useNavigate } from "react-router-dom";
import Home from "./pages/home";
import UserManagement from "./pages/usermanagement";
import RoleManagement from "./pages/rolemanagement";
import AppManagement from "./pages/appmanagement";
import { useSnackbar } from "../snackbar";
import API from "../../constants";
import Footer from "../../../components/Footer";
import { colors, fonts } from "../../../theme/tokens";

const HEADER_HEIGHT = 56;

const AppLayout = ({ currentUser }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedSection, setSelectedSection] = useState("");
  const navigate = useNavigate();
  const showSnackbar = useSnackbar();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const role = currentUser?.roleId;
  const isSuperiorAdmin = Boolean(
    currentUser?.isProtectedAdmin ||
      String(role?.roleName || "").trim().toLowerCase() ===
        "superior administrator"
  );
  const menuItems = useMemo(() => {
    const permissions = role?.permissions || {};
    const items = [];

    items.push({
      label: "Overview",
      icon: <HomeOutlinedIcon />,
      component: <Home role={role} editable={permissions.edit} />,
    });
    if (permissions.view_all_users) {
      items.push({
        label: "User management",
        icon: <GroupsOutlinedIcon />,
        component: <UserManagement />,
      });
    }
    if (isSuperiorAdmin && permissions.role_management) {
      items.push({
        label: "Roles & permissions",
        icon: <SecurityOutlinedIcon />,
        component: <RoleManagement />,
      });
      items.push({
        label: "App management",
        icon: <AppsOutlinedIcon />,
        component: <AppManagement />,
      });
    }
    // Access Requests is currently unused; restore its menu item when enabled.
    return items;
  }, [isSuperiorAdmin, role]);

  useEffect(() => {
    if (!menuItems.some((item) => item.label === selectedSection)) {
      setSelectedSection(menuItems[0]?.label || "");
    }
  }, [menuItems, selectedSection]);

  const currentSection = menuItems.find(
    (item) => item.label === selectedSection
  );
  const displayName = currentUser?.name || "Member";

  const handleLogout = async () => {
    try {
      const response = await fetch(
        `${API.DATA_URL}${API.DATA_ENDPOINTS.logout}`,
        { method: "POST", credentials: "include" }
      );
      if (!response.ok) {
        throw new Error("Central Auth could not end the SSO session.");
      }
    } catch (error) {
      console.error("Unable to clear the SSO session cookie:", error);
      showSnackbar("Unable to sign out completely. Please retry.", 4000, "error");
      return;
    }

    navigate("/workspace/signin", { replace: true });
  };

  const handleSelectSection = (section) => {
    setSelectedSection(section);
    setMobileOpen(false);
  };

  const drawer = (
    <Box className="workspace-drawer-content">
      <List className="workspace-nav-list" aria-label="Workspace sections" sx={{ py: 1.5 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.label}
            selected={selectedSection === item.label}
            onClick={() => handleSelectSection(item.label)}
            className="workspace-nav-item"
          >
            <ListItemIcon sx={{ minWidth: 38 }}>{item.icon}</ListItemIcon>
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{
                fontSize: "0.98rem",
                fontWeight: selectedSection === item.label ? 600 : 500,
              }}
            />
          </ListItemButton>
        ))}
      </List>
      <Box
        className="workspace-drawer-footer"
        sx={{
          bgcolor: "#f8fafb",
          borderTop: `1px solid ${colors.borderStrong}`,
          p: 2,
        }}
      >
      </Box>
    </Box>
  );

  return (
    <Box className="workspace-dashboard">
      <AppBar
        position="fixed"
        elevation={0}
        className="workspace-appbar"
        sx={{
          color: colors.ink,
          fontFamily: fonts.sans,
          bgcolor: "rgba(255,255,255,0.78)",
          backgroundImage:
            "linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.18) 100%)",
          backdropFilter: "blur(28px) saturate(1.45)",
          WebkitBackdropFilter: "blur(28px) saturate(1.45)",
          borderBottom: `1px solid ${colors.borderStrong}`,
          boxShadow: "0 1px 0 rgba(255,255,255,0.35) inset",
          "& .MuiTypography-root, & .MuiButton-root, & .MuiIconButton-root": {
            fontFamily: fonts.sans,
          },
        }}
      >
        <Toolbar
          className="workspace-toolbar"
          sx={{
            minHeight: { xs: HEADER_HEIGHT, sm: HEADER_HEIGHT },
            height: HEADER_HEIGHT,
            px: { xs: 1.5, sm: 2.5 },
          }}
        >
          {isMobile && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setMobileOpen(true)}
              aria-label="Open workspace navigation"
              sx={{ mr: 1, color: colors.ink }}
            >
              <MenuRoundedIcon />
            </IconButton>
          )}
          <Box className="workspace-brand" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              component="img"
              src="/images/logoSFullRes.png"
              alt=""
              sx={{
                height: 40,
                width: { xs: 18, sm: 22 },
                objectFit: "contain",
              }}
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

          <Box className="workspace-toolbar-divider" />


          <Box className="workspace-toolbar-actions" sx={{ ml: "auto" }}>
            {!isMobile && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.25,
                  px: 1.5,
                  py: 0.4,
                  borderRadius: 1.25,
                  bgcolor: "rgba(43, 46, 50, 0.04)",
                  border: `1px solid ${colors.borderStrong}`,
                }}
              >
                <Avatar
                  sx={{
                    width: 28,
                    height: 28,
                    background: `linear-gradient(135deg, ${colors.accentBlue} 0%, ${colors.logoWordmark} 100%)`,
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    color: colors.white,
                  }}
                >
                  {displayName.charAt(0).toUpperCase()}
                </Avatar>
                <Box>
                  <Typography variant="body2" sx={{ color: colors.ink, fontWeight: 600, lineHeight: 1.2 }}>
                    {displayName}
                  </Typography>
                  <Typography variant="caption" sx={{ color: colors.muted, fontSize: "0.68rem" }}>
                    {currentUser?.roleId?.roleName || "Member"}
                  </Typography>
                </Box>
              </Box>
            )}

            <Tooltip title="Secure Sign out">
              <IconButton
                color="inherit"
                edge="end"
                onClick={handleLogout}
                aria-label="Sign out"
                sx={{
                  color: colors.body,
                  bgcolor: "rgba(43, 46, 50, 0.05)",
                  "&:hover": { bgcolor: "rgba(217, 75, 66, 0.12)", color: colors.logoRed },
                  ml: 1,
                }}
              >
                <LogoutRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        className="workspace-sidebar"
        aria-label="Workspace navigation"
      >
        {isMobile ? (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            ModalProps={{ keepMounted: true }}
            className="workspace-mobile-drawer"
          >
            {drawer}
          </Drawer>
        ) : (
          <Drawer variant="permanent" open className="workspace-permanent-drawer">
            {drawer}
          </Drawer>
        )}
      </Box>

      <Box component="main" className="workspace-main">
        <Box className="workspace-page-heading" sx={{ mb: 3 }}>
          <Typography
            variant="h4"
            component="h1"
            fontWeight={700}
            sx={{
              fontFamily: fonts.sans,
              letterSpacing: "-0.02em",
              color: colors.ink,
            }}
          >
            {currentSection?.label || "Workspace"}
          </Typography>
        </Box>

        {currentSection ? (
          <Box className="workspace-content" sx={{ flex: 1 }}>{currentSection.component}</Box>
        ) : (
          <Box className="workspace-empty" sx={{ flex: 1 }}>
            <Typography variant="h6">No workspace sections available</Typography>
            <Typography color="text.secondary">
              Your account does not currently have access to a workspace section.
            </Typography>
          </Box>
        )}
        <Box sx={{ mt: 4 }}>
          <Footer />
        </Box>
      </Box>
    </Box>
  );
};

export default AppLayout;
