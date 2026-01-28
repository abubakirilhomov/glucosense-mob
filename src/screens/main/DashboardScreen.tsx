import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Text, Surface, Button, ActivityIndicator } from 'react-native-paper';
import { useAppDispatch, useAppSelector } from '@/store';
import { fetchCurrentGlucose } from '@/store/slices/glucoseSlice';
import { spacing, colors } from '@/theme';
import GlucoseCard from '@/components/glucose/GlucoseCard';
import QuickActions from '@/components/dashboard/QuickActions';
import RecentActivity from '@/components/dashboard/RecentActivity';

/**
 * Dashboard Screen
 */
const DashboardScreen: React.FC = () => {
    const dispatch = useAppDispatch();
    const { currentReading, isLoading, lastSync } = useAppSelector(state => state.glucose);
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const user = useAppSelector(state => state.auth.user);

    const theme = isDarkMode ? colors.dark : colors.light;

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        await dispatch(fetchCurrentGlucose());
    };

    const handleRefresh = () => {
        loadData();
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <ScrollView
                contentContainerStyle={styles.content}
                refreshControl={
                    <RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />
                }>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text variant="headlineSmall" style={{ color: theme.text }}>
                            Welcome back,
                        </Text>
                        <Text variant="headlineLarge" style={[styles.name, { color: theme.text }]}>
                            {user?.firstName}
                        </Text>
                    </View>
                </View>

                {/* Current Glucose */}
                <Surface style={[styles.section, { backgroundColor: theme.surface }]} elevation={2}>
                    {currentReading ? (
                        <GlucoseCard reading={currentReading} />
                    ) : isLoading ? (
                        <View style={styles.loading}>
                            <ActivityIndicator size="large" />
                            <Text style={[styles.loadingText, { color: theme.textSecondary }]}>
                                Loading glucose data...
                            </Text>
                        </View>
                    ) : (
                        <View style={styles.noData}>
                            <Text variant="titleMedium" style={{ color: theme.text }}>
                                No Data Available
                            </Text>
                            <Text variant="bodyMedium" style={[styles.noDataText, { color: theme.textSecondary }]}>
                                Connect your CGM device or add a manual reading
                            </Text>
                            <Button mode="contained" onPress={handleRefresh} style={styles.retryButton}>
                                Retry
                            </Button>
                        </View>
                    )}
                </Surface>

                {/* Quick Actions */}
                <QuickActions />

                {/* Recent Activity */}
                <RecentActivity />

                {/* Last Sync Info */}
                {lastSync && (
                    <Text variant="bodySmall" style={[styles.lastSync, { color: theme.textSecondary }]}>
                        Last synced: {new Date(lastSync).toLocaleTimeString()}
                    </Text>
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: spacing.md,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.lg,
        paddingTop: spacing.md,
    },
    name: {
        fontWeight: 'bold',
    },
    section: {
        borderRadius: 16,
        padding: spacing.lg,
        marginBottom: spacing.lg,
    },
    loading: {
        alignItems: 'center',
        paddingVertical: spacing.xl,
    },
    loadingText: {
        marginTop: spacing.md,
    },
    noData: {
        alignItems: 'center',
        paddingVertical: spacing.xl,
    },
    noDataText: {
        marginTop: spacing.sm,
        marginBottom: spacing.lg,
        textAlign: 'center',
    },
    retryButton: {
        marginTop: spacing.md,
    },
    lastSync: {
        textAlign: 'center',
        marginTop: spacing.md,
    },
});

export default DashboardScreen;
