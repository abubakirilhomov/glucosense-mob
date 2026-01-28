import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as ReduxProvider } from 'react-redux';
import { PaperProvider } from 'react-native-paper';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { store, useAppSelector } from '@/store';
import RootNavigator from '@/navigation/RootNavigator';
import { initDatabase } from '@/database';
import notificationService from '@/notifications';
import backgroundSyncService from '@/background/syncService';
import { lightTheme, darkTheme } from '@/theme';
import { logger } from '@/utils/config';

// Create React Query client
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 2,
            staleTime: 5 * 60 * 1000, // 5 minutes
        },
    },
});

/**
 * App Content Component (with theme access)
 */
const AppContent: React.FC = () => {
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);
    const theme = isDarkMode ? darkTheme : lightTheme;

    useEffect(() => {
        initializeApp();
    }, []);

    useEffect(() => {
        if (isAuthenticated) {
            startBackgroundServices();
        } else {
            stopBackgroundServices();
        }
    }, [isAuthenticated]);

    const initializeApp = async () => {
        try {
            logger.log('Initializing GlucoSense app...');

            // Initialize database
            await initDatabase();

            // Initialize notifications
            await notificationService.initialize();

            logger.log('App initialized successfully');
        } catch (error) {
            logger.error('Failed to initialize app:', error);
        }
    };

    const startBackgroundServices = async () => {
        try {
            await backgroundSyncService.start();
        } catch (error) {
            logger.error('Failed to start background services:', error);
        }
    };

    const stopBackgroundServices = async () => {
        try {
            await backgroundSyncService.stop();
        } catch (error) {
            logger.error('Failed to stop background services:', error);
        }
    };

    return (
        <PaperProvider theme={theme}>
            <StatusBar
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
                backgroundColor={theme.colors.background}
            />
            <RootNavigator />
        </PaperProvider>
    );
};

/**
 * Main App Component
 */
const App: React.FC = () => {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <ReduxProvider store={store}>
                    <QueryClientProvider client={queryClient}>
                        <AppContent />
                    </QueryClientProvider>
                </ReduxProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
};

export default App;
