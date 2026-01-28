import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, TextInput, Button, Surface } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { authService } from '@/services/api';
import { spacing, colors } from '@/theme';
import { useAppSelector } from '@/store';

/**
 * Forgot Password Screen
 */
const ForgotPasswordScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);

    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const theme = isDarkMode ? colors.dark : colors.light;

    const handleSubmit = async () => {
        if (!email) {
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            await authService.forgotPassword(email);
            setSuccess(true);
        } catch (err: any) {
            setError(err.message || 'Failed to send reset email');
        } finally {
            setIsLoading(false);
        }
    };

    if (success) {
        return (
            <View style={[styles.container, { backgroundColor: theme.background }]}>
                <Surface style={[styles.card, { backgroundColor: theme.surface }]} elevation={2}>
                    <Text variant="headlineMedium" style={[styles.title, { color: theme.text }]}>
                        Check Your Email
                    </Text>
                    <Text variant="bodyLarge" style={[styles.message, { color: theme.textSecondary }]}>
                        We've sent password reset instructions to {email}
                    </Text>
                    <Button mode="contained" onPress={() => navigation.goBack()} style={styles.button}>
                        Back to Login
                    </Button>
                </Surface>
            </View>
        );
    }

    return (
        <KeyboardAvoidingView
            style={[styles.container, { backgroundColor: theme.background }]}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <View style={styles.content}>
                <Surface style={[styles.card, { backgroundColor: theme.surface }]} elevation={2}>
                    <Text variant="headlineMedium" style={[styles.title, { color: theme.text }]}>
                        Reset Password
                    </Text>
                    <Text variant="bodyLarge" style={[styles.subtitle, { color: theme.textSecondary }]}>
                        Enter your email to receive reset instructions
                    </Text>

                    <View style={styles.form}>
                        <TextInput
                            label="Email"
                            value={email}
                            onChangeText={setEmail}
                            mode="outlined"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                            style={styles.input}
                        />

                        {error && (
                            <Text variant="bodySmall" style={styles.error}>
                                {error}
                            </Text>
                        )}

                        <Button
                            mode="contained"
                            onPress={handleSubmit}
                            loading={isLoading}
                            disabled={isLoading || !email}
                            style={styles.button}>
                            Send Reset Link
                        </Button>

                        <Button
                            mode="text"
                            onPress={() => navigation.goBack()}
                            disabled={isLoading}
                            style={styles.textButton}>
                            Back to Login
                        </Button>
                    </View>
                </Surface>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        padding: spacing.lg,
    },
    card: {
        padding: spacing.xl,
        borderRadius: 16,
    },
    title: {
        textAlign: 'center',
        marginBottom: spacing.sm,
        fontWeight: 'bold',
    },
    subtitle: {
        textAlign: 'center',
        marginBottom: spacing.xl,
    },
    message: {
        textAlign: 'center',
        marginBottom: spacing.xl,
    },
    form: {
        marginTop: spacing.md,
    },
    input: {
        marginBottom: spacing.md,
    },
    button: {
        marginTop: spacing.md,
    },
    textButton: {
        marginTop: spacing.sm,
    },
    error: {
        color: '#d32f2f',
        marginBottom: spacing.sm,
        textAlign: 'center',
    },
});

export default ForgotPasswordScreen;
