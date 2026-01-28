import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, TextInput, Button, SegmentedButtons } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useAppSelector } from '@/store';
import { activityService } from '@/services/api';
import { spacing, colors } from '@/theme';

/**
 * Add Activity Screen
 */
const AddActivityScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);
    const theme = isDarkMode ? colors.dark : colors.light;

    const [type, setType] = useState('walking');
    const [intensity, setIntensity] = useState('moderate');
    const [duration, setDuration] = useState('');
    const [notes, setNotes] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = async () => {
        if (!duration) {
            return;
        }

        setIsLoading(true);
        try {
            await activityService.logActivity({
                type,
                intensity,
                duration: parseInt(duration, 10),
                timestamp: new Date().toISOString(),
                notes: notes || undefined,
            });
            navigation.goBack();
        } catch (error) {
            console.error('Failed to log activity:', error);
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
                    Log your physical activity
                </Text>

                <Text variant="labelLarge" style={[styles.label, { color: theme.text }]}>
                    Activity Type
                </Text>
                <SegmentedButtons
                    value={type}
                    onValueChange={setType}
                    buttons={[
                        { value: 'walking', label: 'Walk' },
                        { value: 'running', label: 'Run' },
                        { value: 'cycling', label: 'Cycle' },
                    ]}
                    style={styles.segmented}
                />

                <Text variant="labelLarge" style={[styles.label, { color: theme.text }]}>
                    Intensity
                </Text>
                <SegmentedButtons
                    value={intensity}
                    onValueChange={setIntensity}
                    buttons={[
                        { value: 'light', label: 'Light' },
                        { value: 'moderate', label: 'Moderate' },
                        { value: 'vigorous', label: 'Vigorous' },
                    ]}
                    style={styles.segmented}
                />

                <TextInput
                    label="Duration (minutes) *"
                    value={duration}
                    onChangeText={setDuration}
                    mode="outlined"
                    keyboardType="number-pad"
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
                    disabled={isLoading || !duration}
                    style={styles.button}>
                    Log Activity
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

export default AddActivityScreen;
