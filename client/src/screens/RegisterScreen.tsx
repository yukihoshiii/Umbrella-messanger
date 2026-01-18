import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { generateSeedPhrase, getRecoveryKeyFromSeed } from '../services/crypto.service';
import { theme } from '../styles/theme';

const RegisterScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [step, setStep] = useState(1);
    const [seedPhrase, setSeedPhrase] = useState('');
    const { register } = useAuth();

    const handleNext = () => {
        if (step === 1) {
            setSeedPhrase(generateSeedPhrase());
            setStep(2);
        }
    };

    const handleRegister = async () => {
        try {
            const recoveryKey = await getRecoveryKeyFromSeed(seedPhrase);
            await register(email, password, recoveryKey);
        } catch (error: any) {
            console.error(error);
            const message = error.response?.data?.error || 'Registration failed. Please try again.';
            Alert.alert('Registration Error', message);
        }
    };

    if (step === 1) {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>Create Account</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor={theme.colors.textMuted}
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor={theme.colors.textMuted}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />
                <TouchableOpacity style={styles.button} onPress={handleNext}>
                    <Text style={styles.buttonText}>Continue</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Your Seed Phrase</Text>
            <Text style={styles.subtitle}>
                Write this down! It is the ONLY way to recover your account if you forget your password.
            </Text>
            <View style={styles.seedContainer}>
                <Text style={styles.seedText}>{seedPhrase}</Text>
            </View>
            <TouchableOpacity style={styles.button} onPress={handleRegister}>
                <Text style={styles.buttonText}>I've written it down</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.chatBackground,
        padding: theme.spacing.lg,
        justifyContent: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.white,
        marginBottom: theme.spacing.xl,
        textAlign: 'center',
    },
    subtitle: {
        color: theme.colors.red,
        marginBottom: theme.spacing.lg,
        textAlign: 'center',
        fontWeight: '600',
    },
    input: {
        backgroundColor: theme.colors.inputBackground,
        color: theme.colors.white,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.sm,
        marginBottom: theme.spacing.md,
    },
    button: {
        backgroundColor: theme.colors.blurple,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.sm,
        alignItems: 'center',
        marginTop: theme.spacing.md,
    },
    buttonText: {
        color: theme.colors.white,
        fontWeight: 'bold',
        fontSize: 16,
    },
    seedContainer: {
        backgroundColor: theme.colors.serverList,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        borderWidth: 1,
        borderColor: theme.colors.blurple,
        marginBottom: theme.spacing.lg,
    },
    seedText: {
        color: theme.colors.white,
        fontSize: 18,
        textAlign: 'center',
        lineHeight: 28,
        fontFamily: 'monospace',
    },
});

export default RegisterScreen;
