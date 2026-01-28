import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

// Colors
export const colors = {
    light: {
        primary: '#2196f3',
        primaryContainer: '#bbdefb',
        secondary: '#03a9f4',
        secondaryContainer: '#b3e5fc',
        background: '#ffffff',
        surface: '#f5f5f5',
        surfaceVariant: '#e0e0e0',
        error: '#d32f2f',
        errorContainer: '#ffcdd2',
        success: '#388e3c',
        successContainer: '#c8e6c9',
        warning: '#f57c00',
        warningContainer: '#ffe0b2',
        text: '#212121',
        textSecondary: '#757575',
        border: '#e0e0e0',
        disabled: '#9e9e9e',
        glucose: {
            criticalLow: '#d32f2f',
            low: '#f57c00',
            normal: '#388e3c',
            high: '#f57c00',
            veryHigh: '#d32f2f',
            targetRange: 'rgba(56, 142, 60, 0.1)',
        },
    },
    dark: {
        primary: '#90caf9',
        primaryContainer: '#1565c0',
        secondary: '#81d4fa',
        secondaryContainer: '#01579b',
        background: '#121212',
        surface: '#1e1e1e',
        surfaceVariant: '#2c2c2c',
        error: '#ef5350',
        errorContainer: '#b71c1c',
        success: '#66bb6a',
        successContainer: '#1b5e20',
        warning: '#ffa726',
        warningContainer: '#e65100',
        text: '#ffffff',
        textSecondary: '#b0b0b0',
        border: '#2c2c2c',
        disabled: '#757575',
        glucose: {
            criticalLow: '#ef5350',
            low: '#ffa726',
            normal: '#66bb6a',
            high: '#ffa726',
            veryHigh: '#ef5350',
            targetRange: 'rgba(102, 187, 106, 0.1)',
        },
    },
};

// Spacing
export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

// Typography
export const typography = {
    fontFamily: {
        regular: 'Roboto-Regular',
        medium: 'Roboto-Medium',
        bold: 'Roboto-Bold',
    },
    fontSize: {
        xs: 12,
        sm: 14,
        md: 16,
        lg: 18,
        xl: 20,
        xxl: 24,
        xxxl: 32,
    },
    lineHeight: {
        xs: 16,
        sm: 20,
        md: 24,
        lg: 28,
        xl: 32,
        xxl: 36,
        xxxl: 40,
    },
};

// Borders
export const borders = {
    radius: {
        sm: 4,
        md: 8,
        lg: 12,
        xl: 16,
        xxl: 24,
        full: 9999,
    },
    width: {
        thin: 1,
        medium: 2,
        thick: 3,
    },
};

// Shadows
export const shadows = {
    sm: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.18,
        shadowRadius: 1.0,
        elevation: 1,
    },
    md: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.23,
        shadowRadius: 2.62,
        elevation: 4,
    },
    lg: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
    },
};

// Animation
export const animation = {
    duration: {
        fast: 150,
        normal: 300,
        slow: 500,
    },
    easing: {
        easeInOut: 'ease-in-out',
        easeIn: 'ease-in',
        easeOut: 'ease-out',
        linear: 'linear',
    },
};

// Paper Theme Light
export const lightTheme = {
    ...MD3LightTheme,
    colors: {
        ...MD3LightTheme.colors,
        primary: colors.light.primary,
        primaryContainer: colors.light.primaryContainer,
        secondary: colors.light.secondary,
        secondaryContainer: colors.light.secondaryContainer,
        background: colors.light.background,
        surface: colors.light.surface,
        surfaceVariant: colors.light.surfaceVariant,
        error: colors.light.error,
        errorContainer: colors.light.errorContainer,
        onPrimary: '#ffffff',
        onSecondary: '#ffffff',
        onBackground: colors.light.text,
        onSurface: colors.light.text,
        onError: '#ffffff',
        outline: colors.light.border,
    },
    roundness: borders.radius.md,
};

// Paper Theme Dark
export const darkTheme = {
    ...MD3DarkTheme,
    colors: {
        ...MD3DarkTheme.colors,
        primary: colors.dark.primary,
        primaryContainer: colors.dark.primaryContainer,
        secondary: colors.dark.secondary,
        secondaryContainer: colors.dark.secondaryContainer,
        background: colors.dark.background,
        surface: colors.dark.surface,
        surfaceVariant: colors.dark.surfaceVariant,
        error: colors.dark.error,
        errorContainer: colors.dark.errorContainer,
        onPrimary: '#000000',
        onSecondary: '#000000',
        onBackground: colors.dark.text,
        onSurface: colors.dark.text,
        onError: '#000000',
        outline: colors.dark.border,
    },
    roundness: borders.radius.md,
};

// Glucose level colors helper
export const getGlucoseColor = (level: string, isDark: boolean) => {
    const theme = isDark ? colors.dark : colors.light;
    switch (level) {
        case 'critical-low':
            return theme.glucose.criticalLow;
        case 'low':
            return theme.glucose.low;
        case 'normal':
            return theme.glucose.normal;
        case 'high':
            return theme.glucose.high;
        case 'very-high':
            return theme.glucose.veryHigh;
        default:
            return theme.text;
    }
};

// Export default theme object
export const theme = {
    colors,
    spacing,
    typography,
    borders,
    shadows,
    animation,
    lightTheme,
    darkTheme,
    getGlucoseColor,
};

export default theme;
