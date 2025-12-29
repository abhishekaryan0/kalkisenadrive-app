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
import { forgotPassword } from '../api';

// ICONS
import Feather from 'react-native-vector-icons/Feather';

const ForgotPasswordScreen: React.FC<any> = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSendOtp = async () => {
        // Validate email
        if (!email.trim()) {
            Alert.alert('Error', 'Please enter your email address');
            return;
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            Alert.alert('Error', 'Please enter a valid email address');
            return;
        }

        setLoading(true);

        try {
            const response = await forgotPassword({
                email: email.trim(),
            });

            console.log('Forgot Password response:', response);

            if (response.success) {
                // Navigate to OTP screen with email
                navigation.navigate('LoginOtp', {
                    email: email.trim(),
                    fromScreen: 'ForgotPassword'
                });
            } else {
                Alert.alert('Error', response.message || 'Failed to send OTP. Please try again.');
            }
        } catch (error) {
            console.error('Forgot Password error:', error);
            Alert.alert('Error', 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>

                {/* HEADER */}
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
                <Text style={styles.title}>Email Verification</Text>
                <Text style={styles.subtitle}>Enter your email address to receive OTP</Text>

                {/* INPUT */}
                <View style={styles.inputWrapper}>
                    <View style={styles.inputBox}>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter your email address"
                            placeholderTextColor={colors.muted}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                            value={email}
                            onChangeText={setEmail}
                            editable={!loading}
                        />
                    </View>
                </View>

                {/* SEND OTP BUTTON */}
                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={colors.primary} />
                    </View>
                ) : (
                    <PrimaryButton
                        title="Send OTP"
                        onPress={handleSendOtp}
                        style={styles.sendButton}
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

    title: {
        color: colors.white,
        fontSize: 20,
        fontWeight: '700',
        marginTop: 10,
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        color: colors.muted,
        fontSize: 13,
        marginBottom: 24,
        textAlign: 'center',
    },

    inputWrapper: {
        marginBottom: 18,
    },
    inputBox: {
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2c3d63',
        paddingHorizontal: 12,
        height: 48,
        justifyContent: 'center',
    },
    input: {
        color: colors.white,
        fontSize: 14,
    },

    sendButton: {
        marginTop: 4,
    },
    loadingContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
    },
});

export default ForgotPasswordScreen;
