import { useEffect, useState, type ComponentType } from "react";
import { useTranslation } from "react-i18next";
import { AppBar, Avatar, Box, Drawer, IconButton, Toolbar, useMediaQuery, useTheme } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import GitHubIcon from "@mui/icons-material/GitHub";

import AuthPage from "@/features/auth/pages/AuthPage";
import PermissionPage from "@/features/auth/pages/PermissionPage";
import Authbar from "@/features/system/components/navMenu";
import Navbar from "@/features/system/components/navbar";
import { useAuth } from "@/features/auth/context/authProvider";
import { NotificationCenterButton } from "@/shared";

export interface WebLayoutProps {
  image: string;
  content: ComponentType | (() => React.ReactNode);
  title: string;
  permissions?: string[];
  menu: unknown;
  allowAnonymous?: boolean;
}

export function WebLayout({ image, content: Content, title, permissions, menu, allowAnonymous = false }: WebLayoutProps) {
  const { t } = useTranslation();
  const auth = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.title = t(title);
  }, [t, title]);

  useEffect(() => {
    const closeDrawer = (event: Event) => {
      if (!drawerOpen) return;
      setDrawerOpen(false);
      event.preventDefault();
    };

    window.addEventListener("app-back", closeDrawer);
    return () => window.removeEventListener("app-back", closeDrawer);
  }, [drawerOpen]);

  const page = !auth.user && !allowAnonymous
    ? <AuthPage />
    : permissions?.length && !auth.checkPermission(permissions)
      ? <PermissionPage />
      : <Content />;

  return (
    <Box sx={{ minHeight: "100vh", width: "100%", minWidth: 0, display: "flex", flexDirection: "column", overflow: "hidden", background: `center / cover no-repeat url(${image})` }}>
      <AppBar position="relative" color="transparent" elevation={0} sx={{ height: 56 }}>
        <Toolbar sx={{ minHeight: "56px !important", position: "relative", justifyContent: "flex-end" }}>
          {!isMobile && (
            <Box sx={{ position: "absolute", left: "50%", transform: "translateX(-50%)" }}>
              <Navbar user={auth.user} menu={menu} />
            </Box>
          )}

          {isMobile ? (
            <IconButton aria-label="Open navigation menu" onClick={() => setDrawerOpen(true)}>
              <MenuIcon />
            </IconButton>
          ) : (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <GitHubLink />
              <NotificationCenterButton />
              <Authbar />
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 288, minHeight: "100%", display: "flex", flexDirection: "column", gap: 2, p: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <GitHubLink />
            <NotificationCenterButton />
            <Authbar />
          </Box>
          <Navbar user={auth.user} menu={menu} isDrawer />
        </Box>
      </Drawer>

      <Box component="main" sx={{ width: "100%", minWidth: 0, minHeight: 0, flex: 1, overflow: "auto" }}>
        {page}
      </Box>
    </Box>
  );
}

function GitHubLink() {
  return (
    <IconButton component="a" href="https://github.com/DamEmi64/LS_App" target="_blank" rel="noopener noreferrer" aria-label="Project on GitHub">
      <Avatar sx={{ width: 32, height: 32 }}><GitHubIcon /></Avatar>
    </IconButton>
  );
}
