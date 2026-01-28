import React from 'react';
import { View, StyleSheet, ScrollView, Linking } from 'react-native';
import { Text, Card, List } from 'react-native-paper';
import { useAppSelector } from '@/store';
import { spacing, colors } from '@/theme';

/**
 * Help Screen
 */
const HelpScreen: React.FC = () => {
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const theme = isDarkMode ? colors.dark : colors.light;

    const handleContactSupport = () => {
        Linking.openURL('mailto:support@glucosense.app');
    };

    const handleVisitWebsite = () => {
        Linking.openURL('https://glucosense.app');
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text variant="headlineSmall" style={[styles.title, { color: theme.text }]}>
                    Frequently Asked Questions
                </Text>

                <Card style={[styles.card, { backgroundColor: theme.surface }]}>
                    <Card.Content>
                        <Text variant="titleMedium" style={[styles.question, { color: theme.text }]}>
                            How do I connect my CGM device?
                        </Text>
                        <Text variant="bodyMedium" style={{ color: theme.textSecondary }}>
                            Go to Settings → Device Connection and follow the pairing instructions for your
                            specific CGM model.
                        </Text>
                    </Card.Content>
                </Card>

                <Card style={[styles.card, { backgroundColor: theme.surface }]}>
                    <Card.Content>
                        <Text variant="titleMedium" style={[styles.question, { color: theme.text }]}>
                            How often does the app sync glucose data?
                        </Text>
                        <Text variant="bodyMedium" style={{ color: theme.textSecondary }}>
                            GlucoSense syncs every 5 minutes by default. You can adjust this in Settings →
                            Background Sync.
                        </Text>
                    </Card.Content>
                </Card>

                <Card style={[styles.card, { backgroundColor: theme.surface }]}>
                    <Card.Content>
                        <Text variant="titleMedium" style={[styles.question, { color: theme.text }]}>
                            Can I export my data?
                        </Text>
                        <Text variant="bodyMedium" style={{ color: theme.textSecondary }}>
                            Yes! Go to More → Reports to export your data as PDF or CSV format.
                        </Text>
                    </Card.Content>
                </Card>

                <Text variant="headlineSmall" style={[styles.title, { color: theme.text }]}>
                    Contact Us
                </Text>

                <List.Section>
                    <List.Item
                        title="Email Support"
                        description="support@glucosense.app"
                        left={props => <List.Icon {...props} icon="email" />}
                        onPress={handleContactSupport}
                    />
                    <List.Item
                        title="Website"
                        description="glucosense.app"
                        left={props => <List.Icon {...props} icon="web" />}
                        onPress={handleVisitWebsite}
                    />
                    <List.Item
                        title="App Version"
                        description="1.0.0"
                        left={props => <List.Icon {...props} icon="information" />}
                    />
                </List.Section>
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
    title: {
        marginBottom: spacing.md,
        marginTop: spacing.lg,
        fontWeight: 'bold',
    },
    card: {
        marginBottom: spacing.md,
        borderRadius: 12,
    },
    question: {
        marginBottom: spacing.sm,
        fontWeight: '600',
    },
});

export default HelpScreen;
