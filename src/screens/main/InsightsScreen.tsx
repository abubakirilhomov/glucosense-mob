import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Surface, Card } from 'react-native-paper';
import { useAppSelector } from '@/store';
import { spacing, colors } from '@/theme';

/**
 * Insights Screen
 * Shows AI-powered insights and statistics
 */
const InsightsScreen: React.FC = () => {
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const theme = isDarkMode ? colors.dark : colors.light;

    // Mock data - replace with actual insights from API
    const insights = {
        timeInRange: 78,
        avgGlucose: 142,
        lowEvents: 2,
        highEvents: 5,
        recommendations: [
            'Great job! Your time in range has improved by 12% this week.',
            'Consider reviewing your lunch carb counting - we detected a pattern of post-lunch highs.',
            'Your morning glucose levels are consistently in target. Keep up the good routine!',
        ],
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.header}>
                <Text variant="headlineSmall" style={[styles.title, { color: theme.text }]}>
                    Insights
                </Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Statistics Cards */}
                <View style={styles.statsGrid}>
                    <Surface style={[styles.statCard, { backgroundColor: theme.surface }]} elevation={2}>
                        <Text variant="displaySmall" style={[styles.statValue, { color: theme.glucose.normal }]}>
                            {insights.timeInRange}%
                        </Text>
                        <Text variant="bodyMedium" style={{ color: theme.textSecondary }}>
                            Time in Range
                        </Text>
                    </Surface>

                    <Surface style={[styles.statCard, { backgroundColor: theme.surface }]} elevation={2}>
                        <Text variant="displaySmall" style={[styles.statValue, { color: theme.primary }]}>
                            {insights.avgGlucose}
                        </Text>
                        <Text variant="bodyMedium" style={{ color: theme.textSecondary }}>
                            Avg Glucose
                        </Text>
                    </Surface>
                </View>

                <View style={styles.statsGrid}>
                    <Surface style={[styles.statCard, { backgroundColor: theme.surface }]} elevation={2}>
                        <Text variant="displaySmall" style={[styles.statValue, { color: theme.glucose.low }]}>
                            {insights.lowEvents}
                        </Text>
                        <Text variant="bodyMedium" style={{ color: theme.textSecondary }}>
                            Low Events
                        </Text>
                    </Surface>

                    <Surface style={[styles.statCard, { backgroundColor: theme.surface }]} elevation={2}>
                        <Text variant="displaySmall" style={[styles.statValue, { color: theme.glucose.high }]}>
                            {insights.highEvents}
                        </Text>
                        <Text variant="bodyMedium" style={{ color: theme.textSecondary }}>
                            High Events
                        </Text>
                    </Surface>
                </View>

                {/* AI Recommendations */}
                <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.text }]}>
                    AI Recommendations
                </Text>

                {insights.recommendations.map((recommendation, index) => (
                    <Card key={index} style={[styles.recommendationCard, { backgroundColor: theme.surface }]}>
                        <Card.Content>
                            <Text variant="bodyMedium" style={{ color: theme.text }}>
                                {recommendation}
                            </Text>
                        </Card.Content>
                    </Card>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: spacing.lg,
        paddingTop: spacing.xl,
    },
    title: {
        fontWeight: 'bold',
    },
    content: {
        padding: spacing.lg,
    },
    statsGrid: {
        flexDirection: 'row',
        gap: spacing.md,
        marginBottom: spacing.md,
    },
    statCard: {
        flex: 1,
        padding: spacing.lg,
        borderRadius: 16,
        alignItems: 'center',
    },
    statValue: {
        fontWeight: 'bold',
        marginBottom: spacing.xs,
    },
    sectionTitle: {
        marginTop: spacing.lg,
        marginBottom: spacing.md,
        fontWeight: '600',
    },
    recommendationCard: {
        marginBottom: spacing.md,
        borderRadius: 12,
    },
});

export default InsightsScreen;
