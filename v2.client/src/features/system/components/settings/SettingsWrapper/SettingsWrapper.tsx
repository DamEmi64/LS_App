import { Box, Tab, Tabs, Typography, useTheme } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import ServerSettings from "../serverSettings";
import GeneralSettings from "../generalSettings";
import NotificationSettings from "../NotificationSettings";
import { isNativeApp } from '@/shared/platform';
import MobileAppSettings from '../MobileAppSettings';
import OtherSettings from '../OtherSettings';

const SettingsWrapper: React.FC = () => {
    const { t } = useTranslation();
    const theme = useTheme();
    const labelColor = theme.palette.text.primary;
    const tabs: { label: string, content: React.ReactNode }[] = [
        {
            label: t('settings.general'),
            content: (<GeneralSettings />)
        },
        {
            label: t('settings.server'),
            content: (<ServerSettings />)
        },
        {
            label: t('settings.notifications'),
            content: (<NotificationSettings />)
        },
        {
            label: t('settings.others'),
            content: (<OtherSettings />)
        },
    ];

    if (isNativeApp) {
        tabs.unshift({ label: t('settings.system'), content: <MobileAppSettings /> });
    }

    const [value, setValue] = useState(0);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (
        <>
            <Typography variant="h6" gutterBottom sx={{ color: labelColor }}>
                {t('settings.title')}
            </Typography>
            <Box>
                <Tabs value={value} onChange={handleChange} variant="scrollable" allowScrollButtonsMobile>
                    {tabs.map((tab, index) => (
                        <Tab key={index} label={tab.label} id={`settings-tab-${index}`} />
                    ))}
                </Tabs>
                <Box sx={{ pt: 2 }}>
                    {tabs[value].content}
                </Box>
            </Box>
        </>
    );
};

export default SettingsWrapper;
