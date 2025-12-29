import React, { useRef, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput as RNTextInput,
    TouchableOpacity,
    Keyboard,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import { verifyResetOtp } from '../api';

const LoginOtpScreen: React.FC<any> = ({ navigation, route }) => {
    // 🔢 6 digit OTP
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);

    // Get email and fromScreen from route params
    const email = route?.params?.email || '';
    const fromScreen = route?.params?.fromScreen || '';

    // har box ka ref store karne ke liye
    const inputsRef = useRef<Array<RNTextInput | null>>([]);

    const handleChange = (value: string, index: number) => {
        const digit = value.replace(/[^0-9]/g, '').slice(-1); // sirf last digit
        const newOtp = [...otp];
        newOtp[index] = digit;
        setOtp(newOtp);

        // agar digit dala aur last box nahi hai to next box focus
        if (digit && index < inputsRef.current.length - 1) {
            inputsRef.current[index + 1]?.focus();
        }

        // last box bharte hi keyboard hide (optional)
        if (digit && index === inputsRef.current.length - 1) {
            Keyboard.dismiss();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    const onVerifyPress = async () => {
        const code = otp.join('');
        console.log('Entered OTP:', code);

        // Check if all 6 digits are entered
        if (code.length !== 6) {
            Alert.alert('Invalid OTP', 'Please enter all 6 digits');
            return;
        }

        // If coming from ForgotPassword, verify OTP via API
        if (fromScreen === 'ForgotPassword') {
            // Check if email is available
            if (!email) {
                Alert.alert('Error', 'Email not found. Please try again.');
                return;
            }

            setLoading(true);

            try {
                const response = await verifyResetOtp({
                    email: email,
                    otp: code,
                });

                console.log('Verify Reset OTP response:', response);

                if (response.success) {
                    // Extract token from response data
                    const token = response.data?.token || '';

                    // Navigate to SetNewPassword with email, OTP, and token
                    navigation.replace('SetNewPassword', {
                        email: email,
                        otp: code,
                        token: token,
                    });
                } else {
                    Alert.alert('Verification Failed', response.message || 'Invalid OTP. Please try again.');
                }
            } catch (error) {
                console.error('Verify Reset OTP error:', error);
                Alert.alert('Error', 'Something went wrong. Please try again.');
            } finally {
                setLoading(false);
            }
        } else {
            // For other flows (if any), navigate directly
            navigation.replace('SetNewPassword', {
                email: email,
                otp: code,
            });
        }
    };



    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* HEADER */}
                <View style={styles.headerRow}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Text style={styles.backIcon}>←</Text>
                    </TouchableOpacity>
                    <Text style={styles.backText}>Back</Text>
                </View>

                {/* TITLE */}
                <Text style={styles.title}>Phone verification</Text>
                <Text style={styles.subtitle}>Enter your OTP code</Text>

                {/* OTP BOXES */}
                <View style={styles.otpRow}>
                    {otp.map((digit, index) => (
                        <RNTextInput
                            key={index}
                            ref={(ref) => {
                                inputsRef.current[index] = ref;
                            }}
                            style={styles.otpInput}
                            value={digit}
                            onChangeText={(text) => handleChange(text, index)}
                            keyboardType="number-pad"
                            maxLength={1}
                            textAlign="center"
                            onKeyPress={(e) => handleKeyPress(e, index)}
                        />
                    ))}
                </View>

                {/* VERIFY BUTTON */}
                <View style={styles.buttonWrapper}>
                    {loading ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color={colors.primary} />
                        </View>
                    ) : (
                        <PrimaryButton title="Verify" onPress={onVerifyPress} />
                    )}
                </View>

                {/* RESEND TEXT */}
                <TouchableOpacity activeOpacity={0.7} style={styles.resendWrapper}>
                    <Text style={styles.resendText}>
                        Didn&apos;t receive code?{' '}
                        <Text style={styles.resendLink}>Resend again</Text>
                    </Text>
                </TouchableOpacity>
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
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    backIcon: {
        color: colors.white,
        fontSize: 20,
        marginRight: 4,
    },
    backText: {
        color: colors.white,
        fontSize: 14,
    },

    // title
    title: {
        color: colors.white,
        fontSize: 20,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 6,
    },
    subtitle: {
        color: colors.muted,
        fontSize: 13,
        textAlign: 'center',
        marginBottom: 32,
    },

    // otp boxes row – 6 boxes ko fit karne ke liye thoda chhota width
    otpRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: 4,
        marginBottom: 32,
    },
    otpInput: {
        width: 45,          // pehle 60 tha, 6 boxes ke liye thoda kam
        height: 55,
        borderRadius: 8,
        backgroundColor: colors.white,
        fontSize: 24,
        fontWeight: '600',
        color: '#000',
    },

    buttonWrapper: {
        marginBottom: 18,
    },

    resendWrapper: {
        alignItems: 'center',
        marginTop: 4,
    },
    resendText: {
        color: colors.muted,
        fontSize: 13,
    },
    resendLink: {
        color: colors.primary,
        fontWeight: '500',
    },
    loadingContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
    },
});

export default LoginOtpScreen;
