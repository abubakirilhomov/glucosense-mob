import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useAppSelector } from '@/store';
import { mealService } from '@/services/api';
import { spacing, colors } from '@/theme';

/**
 * Add Meal Screen
 */
const AddMealScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const theme = isDarkMode ? colors.dark : colors.light;

    const [name, setName] = useState('');
    const [carbs, setCarbs] = useState('');
    const [protein, setProtein] = useState('');
    const [fat, setFat] = useState('');
    const [notes, setNotes] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = async () => {
        if (!name || !carbs) {
            return;
        }

        setIsLoading(true);
        try {
            await mealService.addMeal({
                name,
                carbs: parseFloat(carbs),
                protein: protein ? parseFloat(protein) : undefined,
                fat: fat ? parseFloat(fat) : undefined,
                timestamp: new Date().toISOString(),
                notes: notes || undefined,
            });
            navigation.goBack();
        } catch (error) {
            console.error('Failed to add meal:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={[styles.container, { backgroundColor: theme.background }]}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text variant="bodyLarge" style={[styles.description, { color: theme.textSecondary }]}>
                    Log your meal to track carbs and nutrition
                </Text>

                <TextInput
                    label="Meal Name *"
                    value={name}
                    onChangeText={setName}
                    mode="outlined"
                    style={styles.input}
                    placeholder="e.g., Chicken Salad"
                />

                <TextInput
                    label="Carbs (g) *"
                    value={carbs}
                    onChangeText={setCarbs}
                    mode="outlined"
                    keyboardType="decimal-pad"
                    style={styles.input}
                />

                <TextInput
                    label="Protein (g)"
                    value={protein}
                    onChangeText={setProtein}
                    mode="outlined"
                    keyboardType="decimal-pad"
                    style={styles.input}
                />

                <TextInput
                    label="Fat (g)"
                    value={fat}
                    onChangeText={setFat}
                    mode="outlined"
                    keyboardType="decimal-pad"
                    style={styles.input}
                />

                <TextInput
                    label="Notes"
                    value={notes}
                    onChangeText={setNotes}
                    mode="outlined"
                    multiline
                    numberOfLines={3}
                    style={styles.input}
                />

                <Button
                    mode="contained"
                    onPress={handleSave}
                    loading={isLoading}
                    disabled={isLoading || !name || !carbs}
                    style={styles.button}>
                    Save Meal
                </Button>
            </ScrollView>
        </KeyboardAvoidingView>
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
        marginBottom: spacing.lg,
    },
    input: {
        marginBottom: spacing.md,
    },
    button: {
        marginTop: spacing.lg,
    },
});

export default AddMealScreen;
