import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, FAB, List } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useAppSelector } from '@/store';
import { spacing, colors } from '@/theme';

/**
 * Logbook Home Screen
 */
const LogbookHomeScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const theme = isDarkMode ? colors.dark : colors.light;

    // Mock data - replace with actual data
    const entries = [
        { id: '1', type: 'meal', title: 'Lunch - Chicken Salad', time: '12:30 PM', carbs: '25g' },
        { id: '2', type: 'insulin', title: 'Rapid Insulin', time: '12:25 PM', units: '6 units' },
        { id: '3', type: 'activity', title: 'Morning Run', time: '07:00 AM', duration: '30 min' },
    ];

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.text }]}>
                    Today's Entries
                </Text>

                {entries.map(entry => (
                    <List.Item
                        key={entry.id}
                        title={entry.title}
                        description={`${entry.time} • ${entry.carbs || entry.units || entry.duration}`}
                        left={props => <List.Icon {...props} icon="book-open-variant" />}
                        style={[styles.listItem, { backgroundColor: theme.surface }]}
                    />
                ))}
            </ScrollView>

            <FAB
                icon="plus"
                style={[styles.fab, { backgroundColor: theme.primary }]}
                onPress={() => navigation.navigate('AddMeal')}
                label="Add Entry"
            />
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
    sectionTitle: {
        marginBottom: spacing.md,
        fontWeight: '600',
    },
    listItem: {
        marginBottom: spacing.sm,
        borderRadius: 8,
    },
    fab: {
        position: 'absolute',
        right: spacing.lg,
        bottom: spacing.lg,
    },
});

export default LogbookHomeScreen;
