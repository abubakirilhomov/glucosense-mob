import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppSelector } from '@/store';
import { spacing, colors } from '@/theme';

/**
 * Quick Actions Component
 */
const QuickActions: React.FC = () => {
    const navigation = useNavigation<any>();
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const theme = isDarkMode ? colors.dark : colors.light;

    const actions = [
        {
            icon: 'food-apple',
            label: 'Log Meal',
            onPress: () => navigation.navigate('Logbook', { screen: 'AddMeal' }),
            color: '#4caf50',
        },
        {
            icon: 'needle',
            label: 'Log Insulin',
            onPress: () => navigation.navigate('Logbook', { screen: 'AddInsulin' }),
            color: '#2196f3',
        },
        {
            icon: 'run',
            label: 'Log Activity',
            onPress: () => navigation.navigate('Logbook', { screen: 'AddActivity' }),
            color: '#ff9800',
        },
        {
            icon: 'plus-circle',
            label: 'Manual Entry',
            onPress: () => {
                // TODO: Navigate to manual glucose entry
            },
            color: '#9c27b0',
        },
    ];

    return (
        <View style={styles.container}>
            <Text variant="titleMedium" style={[styles.title, { color: theme.text }]}>
                Quick Actions
            </Text>
            <View style={styles.grid}>
                {actions.map((action, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[styles.actionButton, { backgroundColor: theme.surface }]}
                        onPress={action.onPress}>
                        <View style={[styles.iconContainer, { backgroundColor: action.color }]}>
                            <MaterialCommunityIcons name={action.icon} size={24} color="#fff" />
                        </View>
                        <Text variant="bodySmall" style={[styles.label, { color: theme.text }]}>
                            {action.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.lg,
    },
    title: {
        marginBottom: spacing.md,
        fontWeight: '600',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.md,
    },
    actionButton: {
        flex: 1,
        minWidth: '45%',
        maxWidth: '48%',
        alignItems: 'center',
        padding: spacing.md,
        borderRadius: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.sm,
    },
    label: {
        textAlign: 'center',
        fontWeight: '500',
    },
});

export default QuickActions;
