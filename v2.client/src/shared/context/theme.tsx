import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import { appThemes, AppThemeName, defaultThemeName, getAppTheme, withThemeHelpers } from '@/app/themes';
import { useAppStorage } from '@/shared/storage/useAppStorage';

type AppThemeContextType = {
    themeName: AppThemeName;
    setThemeName: (themeName: AppThemeName) => void;
};

const AppThemeContext = createContext<AppThemeContextType | null>(null);

export function AppThemeProvider({ children }: { children: ReactNode }) {
    const [storedThemeName, setStoredThemeName] = useAppStorage('theme', defaultThemeName);
    const [themeName, setThemeNameState] = useState<AppThemeName>(getAppTheme(storedThemeName).name);

    const selectedTheme = getAppTheme(themeName);
    const theme = useMemo(
        () => withThemeHelpers(createTheme(selectedTheme.options)),
        [selectedTheme]
    );

    const setThemeName = (nextThemeName: AppThemeName) => {
        const nextTheme = getAppTheme(nextThemeName);

        setThemeNameState(nextTheme.name);
        setStoredThemeName(nextTheme.name);
    };

    return (
        <AppThemeContext.Provider value={{ themeName, setThemeName }}>
            <ThemeProvider theme={theme}>
                <GlobalStyles styles={currentTheme => ({
                    body: { color: currentTheme.palette.text.primary },
                    '.cke, .cke_dialog, .cke_panel': { color: 'initial' },
                })} />
                {children}
            </ThemeProvider>
        </AppThemeContext.Provider>
    );
}

export function useAppTheme() {
    const ctx = useContext(AppThemeContext);

    if (!ctx) {
        throw new Error('useAppTheme must be used within AppThemeProvider');
    }

    return {
        ...ctx,
        themes: appThemes,
    };
}
