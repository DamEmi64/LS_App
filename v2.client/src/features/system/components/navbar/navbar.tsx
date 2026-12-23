import React from 'react';
import NavItem from '../navItem';
import { useAuth } from '@/features/auth/context/authProvider';
import { Box } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { NavbarItemProps } from '@/shared';
import { UserData } from '@/features/auth';
import { useTranslation } from 'react-i18next';

const Navbar: React.FC<{ menu: NavbarItemProps[]; user: UserData, isDrawer?: boolean }> = ({ menu, user, isDrawer }) => {
    const { t } = useTranslation();

    return (
        <Box
            sx={{
                position: 'sticky',
                top: 0,
                zIndex: 1000,
                width: isDrawer ? '100%' : 'fit-content',
                maxWidth: '100%',
                border: theme => `1px solid ${alpha(theme.palette.text.primary, 0.14)}`,
                borderRadius: isDrawer ? 3 : 999,
                backgroundColor: theme => alpha(theme.palette.background.paper, 0.92),
                backdropFilter: 'blur(8px)',
                boxShadow: theme => `0 8px 24px ${alpha(theme.palette.common.black, 0.22)}`,
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: isDrawer ? 'column' : 'row',
                    gap: 1,
                    px: 1,
                    py: 0.5,
                    color: theme => theme.palette.text.primary,

                    // 👇 MOBILE SCROLL FIX
                    overflowX: 'auto',
                    overflowY: 'hidden',
                    WebkitOverflowScrolling: 'touch',
                    scrollbarWidth: 'none',

                    '&::-webkit-scrollbar': {
                        display: 'none',
                    },
                }}
            >
                {menu.map((item, index) => {
                    const hasAccess =
                        !item.permissions ||
                        (user?.role === 'admin') ||
                        (user?.permissions &&
                            item.permissions.some(p => user.permissions.includes(p)));

                    if (!hasAccess) return null;

                    return (
                        <Box
                            key={index}
                            sx={{
                            flex: isDrawer ? '0 0 auto' : undefined,
                            width: isDrawer ? '100%' : 'auto',
                            }}
                        >
                            <NavItem {...item} />
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
};

export default Navbar;
