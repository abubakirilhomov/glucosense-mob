import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, TextInput, Button, SegmentedButtons } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useAppSelector } from '@/store';
import { insulinService } from '@/services/api';
import { spacing, colors } from '@/theme';

/**
 * Add Insulin Screen
 */
const AddInsulinScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const theme = isDarkMode ? colors.dark : colors.light;

    const [type, setType] = useState('rapid');
    const [units, setUnits] = useState('');
    const [notes, setNotes] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = async () => {
        if (!units) {
            return;
        }

        setIsLoading(true);
        try {
            await insulinService.logDose({
                type,
                units: parseFloat(units),
                timestamp: new Date().toISOString(),
                notes: notes || undefined,
            });
            navigation.goBack();
        } catch (error) {
            console.error('Failed to log insulin:', error);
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
                    Log your insulin dose
                </Text>

                <Text variant="labelLarge" style={[styles.label, { color: theme.text }]}>
                    Insulin Type
                </Text>
                <SegmentedButtons
                    value={type}
                    onValueChange={setType}
                    buttons={[
                        { value: 'rapid', label: 'Rapid' },
                        { value: 'long', label: 'Long' },
                        { value: 'intermediate', label: 'Intermediate' },
                    ]}
                    style={styles.segmented}
                />

                <TextInput
                    label="Units *"
                    value={units}
                    onChangeText={setUnits}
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
                    disabled={isLoading || !units}
                    style={styles.button}>
                    Log Insulin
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
    label: {
        marginBottom: spacing.sm,
    },
    segmented: {
        marginBottom: spacing.lg,
    },
    input: {
        marginBottom: spacing.md,
    },
    button: {
        marginTop: spacing.lg,
    },
});

export default AddInsulinScreen;
