import React, { useEffect, useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import KeyRoundedIcon from "@mui/icons-material/KeyRounded";
import CheckIcon from "@mui/icons-material/Check";
import EditIcon from "@mui/icons-material/Edit";
import BusinessRoundedIcon from "@mui/icons-material/BusinessRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { useSnackbar } from "../../snackbar";
import API from "../../../constants";
import MyApps from "./myapps";
import { colors } from "../../../../theme/tokens";

function Home({ role, editable }) {
  const [userDetails, setUserDetails] = useState(null);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const showSnackbar = useSnackbar();

  // Change Password State
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmittingPassword, setIsSubmittingPassword] = useState(false);

  const handleOpenChangePassword = () => setIsChangePasswordOpen(true);
  const handleCloseChangePassword = () => {
    setIsChangePasswordOpen(false);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleChangePassword = async (e) => {
    if (e) e.preventDefault();
    if (newPassword !== confirmPassword) {
      showSnackbar("New passwords do not match.", 3000, "error");
      return;
    }
    if (newPassword.length < 8) {
      showSnackbar("Password must be at least 8 characters.", 3000, "error");
      return;
    }

    setIsSubmittingPassword(true);
    try {
      const response = await fetch(
        `${API.DATA_URL}${API.DATA_ENDPOINTS.editPassword}/${userDetails?.id}/password`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ currentPassword, password: newPassword }),
        }
      );
      const data = await response.json();
      if (!response.ok) {
        showSnackbar(data.message || "Unable to update password.", 3000, "error");
        return;
      }

      showSnackbar("Security credentials updated successfully!", 3000, "success");
      handleCloseChangePassword();
    } catch {
      showSnackbar("Unable to update password. Please check your connection.", 3000, "error");
    } finally {
      setIsSubmittingPassword(false);
    }
  };

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await fetch(
          `${API.DATA_URL}${API.DATA_ENDPOINTS.currentUser}`,
          { credentials: "include" }
        );
        const data = await response.json();
        if (response.ok && data.user) {
          setUserDetails(data.user);
          setName(data.user.name);
        }
      } catch (error) {
        console.error("Error loading profile:", error);
      }
    };
    fetchCurrentUser();
  }, []);

  const handleEditToggle = async () => {
    if (editing && name.trim() && name.trim() !== userDetails?.name) {
      try {
        const response = await fetch(
          `${API.DATA_URL}${API.DATA_ENDPOINTS.editUserDetails}${userDetails.id}/edit`,
          {
            method: "PUT",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ name: name.trim() }),
          }
        );

        const data = await response.json();
        if (!response.ok) {
          showSnackbar(data.message || "Failed to update profile name.", 3000, "error");
          return;
        }

        setUserDetails((prev) => ({ ...prev, name: data.user.name }));
        showSnackbar("Profile updated successfully.", 3000, "success");
      } catch {
        showSnackbar("Failed to update profile name.", 3000, "error");
      }
    }
    setEditing(!editing);
  };

  return (
    <Box sx={{ width: "100%", maxWidth: 1100, mx: "auto", pb: 4 }}>
      {userDetails ? (
        <Stack spacing={3}>
          {userDetails.subscription && !userDetails.subscription.isSubscriptionActive && (
            <Alert
              severity="error"
              variant="filled"
              sx={{
                borderRadius: 2.5,
                fontWeight: 600,
                boxShadow: "0 4px 12px rgba(220, 38, 38, 0.2)",
              }}
            >
              Subscription Over: Your organization ({userDetails.organization || "Unassigned"}) does not have an active subscription. Application launch, access tokens, and downloads are blocked until renewed by an administrator.
            </Alert>
          )}

          {/* Main Identity Banner */}
          <Paper
            elevation={0}
            className="sim-glass-card"
            sx={{
              p: { xs: 2.5, md: 3 },
              borderRadius: 2,
              position: "relative",
              overflow: "hidden",
              bgcolor: colors.white,
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              spacing={2.5}
            >
              <Stack direction="row" spacing={2.25} alignItems="center">
                <Avatar
                  sx={{
                    width: 60,
                    height: 60,
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    background: `linear-gradient(135deg, ${colors.accentBlue} 0%, ${colors.logoWordmark} 100%)`,
                    boxShadow: "0 4px 12px rgba(46, 111, 150, 0.22)",
                    border: `2px solid ${colors.white}`,
                  }}
                >
                  {userDetails.name.charAt(0).toUpperCase()}
                </Avatar>

                <Box>
                  <Stack direction="row" spacing={1} alignItems="center">
                    {editing ? (
                      <TextField
                        size="small"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoFocus
                        sx={{ minWidth: 200 }}
                      />
                    ) : (
                      <Typography variant="h5" fontWeight={800} color={colors.ink}>
                        {userDetails.name}
                      </Typography>
                    )}

                    {editable && (
                      <IconButton
                        size="small"
                        onClick={handleEditToggle}
                        sx={{
                          bgcolor: editing ? colors.accent : "rgba(46, 111, 150, 0.08)",
                          color: editing ? colors.white : colors.accentBlue,
                          "&:hover": { bgcolor: editing ? "#4d8c3b" : "rgba(46, 111, 150, 0.16)" },
                        }}
                      >
                        {editing ? <CheckIcon fontSize="small" /> : <EditIcon fontSize="small" />}
                      </IconButton>
                    )}
                  </Stack>

                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.3 }}>
                    {userDetails.email}
                  </Typography>

                  <Stack direction="row" spacing={1} useFlexGap alignItems="center" sx={{ mt: 1.25, gap: 1 }} flexWrap="wrap">
                    <Chip
                      size="small"
                      icon={<ShieldRoundedIcon sx={{ "&&": { fontSize: 13 } }} />}
                      label={role?.roleName ? role.roleName.toUpperCase() : "STANDARD IDENTITY"}
                      sx={{
                        fontWeight: 800,
                        fontSize: "0.68rem",
                        bgcolor: "rgba(46, 111, 150, 0.08)",
                        color: colors.logoWordmark,
                        border: "1px solid rgba(46, 111, 150, 0.25)",
                      }}
                    />

                    {userDetails.organization && (
                      <Chip
                        size="small"
                        icon={<BusinessRoundedIcon sx={{ "&&": { fontSize: 13 } }} />}
                        label={userDetails.organization}
                        sx={{
                          fontWeight: 700,
                          fontSize: "0.68rem",
                          bgcolor: "#f0fdf4",
                          color: "#15803d",
                          border: "1px solid #bbf7d0",
                        }}
                      />
                    )}

                    {Boolean(
                      userDetails?.isProtectedAdmin ||
                        String(role?.roleName || "").trim().toLowerCase() ===
                          "superior administrator"
                    ) &&
                      userDetails.subscription && (
                      <Chip
                        size="small"
                        label={
                          userDetails.subscription.isAdmin
                            ? "Admin Exemption"
                            : userDetails.subscription.isSubscriptionActive
                            ? userDetails.subscription.daysRemaining !== null
                              ? `Subscription: ${userDetails.subscription.daysRemaining}d left`
                              : "Subscription Active"
                            : "Subscription Over"
                        }
                        sx={{
                          fontWeight: 700,
                          fontSize: "0.68rem",
                          bgcolor: userDetails.subscription.isSubscriptionActive
                            ? "#f0fdf4"
                            : "#fef2f2",
                          color: userDetails.subscription.isSubscriptionActive
                            ? "#15803d"
                            : "#b91c1c",
                          border: `1px solid ${
                            userDetails.subscription.isSubscriptionActive
                              ? "#bbf7d0"
                              : "#fecaca"
                          }`,
                        }}
                      />
                    )}
                  </Stack>
                </Box>
              </Stack>

              {Boolean(
                userDetails?.isProtectedAdmin ||
                  String(role?.roleName || "").trim().toLowerCase() ===
                    "superior administrator"
              ) && (
                <Button
                  variant="outlined"
                  color="primary"
                  startIcon={<KeyRoundedIcon />}
                  onClick={handleOpenChangePassword}
                  sx={{
                    borderRadius: 2.5,
                    fontWeight: 700,
                    textTransform: "none",
                    px: 2,
                    py: 0.8,
                    borderColor: colors.borderCard,
                    bgcolor: colors.white,
                    "&:hover": { borderColor: colors.accentBlue, bgcolor: "rgba(46, 111, 150, 0.04)" },
                  }}
                >
                  Change Password
                </Button>
              )}
            </Stack>
          </Paper>

          <MyApps />
        </Stack>
      ) : (
        <Paper elevation={0} className="sim-glass-card" sx={{ p: 6, textAlign: "center" }}>
          <Typography color="text.secondary">Loading innovation profile…</Typography>
        </Paper>
      )}

      {/* Futuristic Change Password Dialog */}
      <Dialog
        open={isChangePasswordOpen}
        onClose={handleCloseChangePassword}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 3.5, p: 1 },
        }}
      >
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar sx={{ bgcolor: "rgba(46, 111, 150, 0.1)", color: colors.accentBlue, width: 40, height: 40 }}>
              <KeyRoundedIcon />
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={800}>
                Security Credentials
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Update your account password
              </Typography>
            </Box>
          </Stack>
          <IconButton size="small" onClick={handleCloseChangePassword}>
            <CloseRoundedIcon fontSize="small" />
          </IconButton>
        </DialogTitle>

        <form onSubmit={handleChangePassword}>
          <DialogContent sx={{ pt: 1 }}>
            <Stack spacing={2}>
              <TextField
                label="Current Password"
                type="password"
                size="small"
                fullWidth
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
              <TextField
                label="New Password"
                type="password"
                size="small"
                fullWidth
                helperText="Minimum 8 characters"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
              <TextField
                label="Confirm New Password"
                type="password"
                size="small"
                fullWidth
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={handleCloseChangePassword} color="inherit" sx={{ borderRadius: 2, textTransform: "none" }}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={isSubmittingPassword || !currentPassword || !newPassword || newPassword !== confirmPassword}
              sx={{ borderRadius: 2, fontWeight: 700, textTransform: "none", px: 2.5 }}
            >
              {isSubmittingPassword ? "Updating…" : "Update Password"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}

export default Home;
