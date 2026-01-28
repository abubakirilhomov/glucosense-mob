import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';
import { useAppSelector } from '@/store';
import { spacing, colors } from '@/theme';

/**
 * Reports Screen
 * Export functionality
 */
const ReportsScreen: React.FC = () => {
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const theme = isDarkMode ? colors.dark : colors.light;

    const handleExportPDF = () => {
        // TODO: Implement PDF export
        console.log('Export PDF');
    };

    const handleExportCSV = () => {
        // TODO: Implement CSV export
        console.log('Export CSV');
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text variant="bodyLarge" style={[styles.description, { color: theme.textSecondary }]}>
                    Export your glucose data and share with your healthcare provider
                </Text>

                <Card style={[styles.card, { backgroundColor: theme.surface }]}>
                    <Card.Content>
                        <Text variant="titleMedium" style={[styles.cardTitle, { color: theme.text }]}>
                            PDF Report
                        </Text>
                        <Text variant="bodyMedium" style={{ color: theme.textSecondary }}>
                            Generate a comprehensive PDF report with graphs, statistics, and insights
                        </Text>
                    </Card.Content>
                    <Card.Actions>
                        <Button onPress={handleExportPDF}>Export PDF</Button>
                    </Card.Actions>
                </Card>

                <Card style={[styles.card, { backgroundColor: theme.surface }]}>
                    <Card.Content>
                        <Text variant="titleMedium" style={[styles.cardTitle, { color: theme.text }]}>
                            CSV Export
                        </Text>
                        <Text variant="bodyMedium" style={{ color: theme.textSecondary }}>
                            Export raw data in CSV format for analysis in spreadsheet applications
                        </Text>
                    </Card.Content>
                    <Card.Actions>
                        <Button onPress={handleExportCSV}>Export CSV</Button>
                    </Card.Actions>
                </Card>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: spacing.lg,
    },
    description: {
        marginBottom: spacing.xl,
    },
    card: {
        marginBottom: spacing.lg,
        borderRadius: 12,
    },
    cardTitle: {
        marginBottom: spacing.sm,
        fontWeight: '600',
    },
});

export default ReportsScreen;
