import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Text, TextInput, Button, Surface } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '@/store';
import { login } from '@/store/slices/authSlice';
import { spacing, colors } from '@/theme';

/**
 * Login Screen
 */
const LoginScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const dispatch = useAppDispatch();
    const { isLoading, error } = useAppSelector(state => state.auth);
    const isDarkMode = useAppSelector(state => state.settings.isDarkMode);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const theme = isDarkMode ? colors.dark : colors.light;

    const handleLogin = async () => {
        if (!email || !password) {
            return;
        }

        await dispatch(login({ email, password }));
    };

    return (
        <KeyboardAvoidingView
            style={[styles.container, { backgroundColor: theme.background }]}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled">
                <Surface style={[styles.card, { backgroundColor: theme.surface }]} elevation={2}>
                    <Text variant="headlineMedium" style={[styles.title, { color: theme.text }]}>
                        GlucoSense
                    </Text>
                    <Text variant="bodyLarge" style={[styles.subtitle, { color: theme.textSecondary }]}>
                        Sign in to continue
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

                        {error && (
                            <Text variant="bodySmall" style={styles.error}>
                                {error}
                            </Text>
                        )}

                        <Button
                            mode="contained"
                            onPress={handleLogin}
                            loading={isLoading}
                            disabled={isLoading || !email || !password}
                            style={styles.button}>
                            Sign In
                        </Button>

                        <Button
                            mode="text"
                            onPress={() => navigation.navigate('ForgotPassword')}
                            style={styles.textButton}>
                            Forgot Password?
                        </Button>

                        <View style={styles.divider}>
                            <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
                            <Text style={[styles.dividerText, { color: theme.textSecondary }]}>OR</Text>
                            <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
                        </View>

                        <Button
                            mode="outlined"
                            onPress={() => navigation.navigate('Register')}
                            style={styles.button}>
                            Create Account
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
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: spacing.lg,
    },
    dividerLine: {
        flex: 1,
        height: 1,
    },
    dividerText: {
        marginHorizontal: spacing.md,
    },
});

export default LoginScreen;
