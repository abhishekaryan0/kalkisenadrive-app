import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import { resetPassword } from '../api';

// ICONS
import Feather from "react-native-vector-icons/Feather";

const SetNewPasswordScreen: React.FC<any> = ({ navigation, route }) => {
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [secure1, setSecure1] = useState(true);
    const [secure2, setSecure2] = useState(true);
    const [loading, setLoading] = useState(false);

    // Get email, OTP, and token from route params
    const email = route?.params?.email || '';
    const otp = route?.params?.otp || '';
    const token = route?.params?.token || '';

    const handleSave = async () => {
        // Validate inputs
        if (!password.trim()) {
            Alert.alert('Error', 'Please enter your new password');
            return;
        }

        if (password !== confirm) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        if (password.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters long');
            return;
        }

        // Check if email and OTP are available
        if (!email || !otp) {
            Alert.alert('Error', 'Session expired. Please try again.');
            return;
        }

        setLoading(true);

        try {
            const response = await resetPassword({
                email: email,
                otp: otp,
                password: password,
                password_confirmation: confirm,
                token: token, // Include token if available
            });

            console.log('Reset Password response:', response);

            if (response.success) {
                // Navigate to success screen
                navigation.replace('PasswordChanged');
            } else {
                Alert.alert('Error', response.message || 'Failed to reset password. Please try again.');
            }
        } catch (error) {
            console.error('Reset Password error:', error);
            Alert.alert('Error', 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>

                {/* HEADER BACK */}
                <View style={styles.headerRow}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backRow}
                    >
                        <Feather name="arrow-left" size={20} color={colors.white} />
                        <Text style={styles.backText}>Back</Text>
                    </TouchableOpacity>
                </View>

                {/* TITLE */}
                <View style={styles.titleBlock}>
                    <Text style={styles.title}>Set New Password</Text>
                    <Text style={styles.subtitle}>set your new password</Text>
                </View>

                {/* NEW PASSWORD */}
                <View style={styles.inputWrapper}>
                    <View style={styles.inputBox}>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter your new password"
                            placeholderTextColor={colors.muted}
                            secureTextEntry={secure1}
                            value={password}
                            onChangeText={setPassword}
                        />
                        <TouchableOpacity onPress={() => setSecure1(!secure1)}>
                            {secure1 ? (
                                <Feather name="eye-off" size={20} color={colors.muted} />
                            ) : (
                                <Feather name="eye" size={20} color={colors.muted} />
                            )}
                        </TouchableOpacity>
                    </View>
                </View>

                {/* CONFIRM PASSWORD */}
                <View style={styles.inputWrapper}>
                    <View style={styles.inputBox}>
                        <TextInput
                            style={styles.input}
                            placeholder="Confirm password"
                            placeholderTextColor={colors.muted}
                            secureTextEntry={secure2}
                            value={confirm}
                            onChangeText={setConfirm}
                        />
                        <TouchableOpacity onPress={() => setSecure2(!secure2)}>
                            {secure2 ? (
                                <Feather name="eye-off" size={20} color={colors.muted} />
                            ) : (
                                <Feather name="eye" size={20} color={colors.muted} />
                            )}
                        </TouchableOpacity>
                    </View>
                </View>

                {/* HINT TEXT */}
                <Text style={styles.hintText}>
                    At least 1 number or a special character
                </Text>

                {/* SAVE BUTTON */}
                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={colors.primary} />
                    </View>
                ) : (
                    <PrimaryButton
                        title="Save"
                        onPress={handleSave}
                        style={styles.saveButton}
                    />
                )}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingHorizontal: 20,
        paddingTop: 12,
    },

    // header
    headerRow: {
        marginBottom: 16,
    },
    backRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    backText: {
        color: colors.white,
        fontSize: 14,
        marginLeft: 6,
    },

    // title block
    titleBlock: {
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 26,
    },
    title: {
        color: colors.white,
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 4,
    },
    subtitle: {
        color: colors.muted,
        fontSize: 13,
    },

    // inputs
    inputWrapper: {
        marginBottom: 14,
    },
    inputBox: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2c3d63',
        paddingHorizontal: 12,
        height: 48,
    },
    input: {
        flex: 1,
        color: colors.white,
        fontSize: 14,
    },

    hintText: {
        color: colors.text,
        fontSize: 12,
        marginBottom: 20,
    },

    saveButton: {
        marginTop: 4,
    },
    loadingContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
    },
});

export default SetNewPasswordScreen;
