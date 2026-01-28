import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Text, TextInput, Button, Surface } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '@/store';
import { register } from '@/store/slices/authSlice';
import { spacing, colors } from '@/theme';

/**
 * Register Screen
 */
const RegisterScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const dispatch = useAppDispatch();
    const { isLoading, error } = useAppSelector(state => state.auth);
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const theme = isDarkMode ? colors.dark : colors.light;

    const handleRegister = async () => {
        if (!firstName || !lastName || !email || !password) {
            return;
        }

        if (password !== confirmPassword) {
            return;
        }

        await dispatch(register({ email, password, firstName, lastName }));
    };

    const isValid =
        firstName && lastName && email && password && password === confirmPassword;

    return (
        <KeyboardAvoidingView
            style={[styles.container, { backgroundColor: theme.background }]}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled">
                <Surface style={[styles.card, { backgroundColor: theme.surface }]} elevation={2}>
                    <Text variant="headlineMedium" style={[styles.title, { color: theme.text }]}>
                        Create Account
                    </Text>
                    <Text variant="bodyLarge" style={[styles.subtitle, { color: theme.textSecondary }]}>
                        Join GlucoSense today
                    </Text>

                    <View style={styles.form}>
                        <TextInput
                            label="First Name"
                            value={firstName}
                            onChangeText={setFirstName}
                            mode="outlined"
                            autoCapitalize="words"
                            style={styles.input}
                        />

                        <TextInput
                            label="Last Name"
                            value={lastName}
                            onChangeText={setLastName}
                            mode="outlined"
                            autoCapitalize="words"
                            style={styles.input}
                        />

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

                        <TextInput
                            label="Password"
                            value={password}
                            onChangeText={setPassword}
                            mode="outlined"
                            secureTextEntry={!showPassword}
                            autoCapitalize="none"
                            right={
                                <TextInput.Icon
                                    icon={showPassword ? 'eye-off' : 'eye'}
                                    onPress={() => setShowPassword(!showPassword)}
                                />
                            }
                            style={styles.input}
                        />

                        <TextInput
                            label="Confirm Password"
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            mode="outlined"
                            secureTextEntry={!showPassword}
                            autoCapitalize="none"
                            style={styles.input}
                        />

                        {password && confirmPassword && password !== confirmPassword && (
                            <Text variant="bodySmall" style={styles.passwordError}>
                                Passwords do not match
                            </Text>
                        )}

                        {error && (
                            <Text variant="bodySmall" style={styles.error}>
                                {error}
                            </Text>
                        )}

                        <Button
                            mode="contained"
                            onPress={handleRegister}
                            loading={isLoading}
                            disabled={isLoading || !isValid}
                            style={styles.button}>
                            Create Account
                        </Button>

                        <Button
                            mode="text"
                            onPress={() => navigation.goBack()}
                            disabled={isLoading}
                            style={styles.textButton}>
                            Already have an account? Sign In
                        </Button>
                    </View>
                </Surface>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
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
    passwordError: {
        color: '#d32f2f',
        marginTop: -spacing.sm,
        marginBottom: spacing.sm,
    },
});

export default RegisterScreen;
