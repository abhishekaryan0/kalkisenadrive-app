import React, { useState } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Image,
    Alert,
} from 'react-native';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import { login } from '../api';

// ICONS
import Feather from 'react-native-vector-icons/Feather';

const LoginScreen: React.FC<any> = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [secure, setSecure] = useState(true);
    const [showError, setShowError] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const onLoginPress = async () => {
        console.log('Login attempt with:', email, password);
        if (!email.trim() || !password.trim()) {
            setShowError(true);
            setErrorMessage('Your Email or Password are incorrect.\nPlease try again!');
            return;
        }

        setLoading(true);
        setShowError(false);
        setErrorMessage('');

        try {
            const response = await login({
                email: email.trim(),
                password: password,
            });

            console.log('Login response in component:', response);

            if (response.success) {
                console.log('Login successful, navigating to Home');
                console.log('Login response data:', response.data);
                console.log('User data from response:', response.data?.user || response.data);
                // Navigate to Home or wherever after successful login
                navigation.replace('Home');
            } else {
                setErrorMessage(response.message || 'Your Email or Password are incorrect.\nPlease try again!');
                setShowError(true);
            }
        } catch (error) {
            console.log('Login error in component:', error);
            setErrorMessage('Your Email or Password are incorrect.\nPlease try again!');
            setShowError(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>

                {/* HEADER BACK */}
                <View style={styles.headerRow}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backRow}>
                        <Feather name="arrow-left" size={20} color={colors.white} />
                        <Text style={styles.backText}>Back</Text>
                    </TouchableOpacity>
                </View>

                {/* TITLE */}
                <Text style={styles.title}>Sign in with your email</Text>

                {/* EMAIL / PHONE INPUT */}
                <View style={styles.inputWrapper}>
                    <Text style={styles.label}>Email</Text>
                    <View style={styles.inputBox}>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter your email"
                            placeholderTextColor={colors.muted}
                            value={email}
                            onChangeText={setEmail}
                        />
                    </View>
                </View>

                {/* PASSWORD INPUT */}
                <View style={styles.inputWrapper}>
                    <Text style={styles.label}>Enter Your Password</Text>
                    <View style={styles.inputBox}>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter Your Password"
                            placeholderTextColor={colors.muted}
                            secureTextEntry={secure}
                            value={password}
                            onChangeText={setPassword}
                        />

                        <TouchableOpacity onPress={() => setSecure(!secure)}>
                            {secure ? (
                                <Feather name="eye-off" size={20} color={colors.muted} />
                            ) : (
                                <Feather name="eye" size={20} color={colors.muted} />
                            )}
                        </TouchableOpacity>
                    </View>
                </View>

                {/* ERROR BOX */}
                {showError && (
                    <View style={styles.errorBox}>
                        <Text style={styles.errorText}>
                            {errorMessage || 'Your Email or Password are incorrect.\nPlease try again!'}
                        </Text>
                    </View>
                )}

                {/* FORGOT PASSWORD */}
                <TouchableOpacity
                    style={styles.forgotWrapper}
                    onPress={() => navigation.navigate('ForgotPassword')}
                >
                    <Text style={styles.forgotText}>Forgotten password?</Text>
                </TouchableOpacity>

                {/* LOGIN BUTTON */}
                <PrimaryButton
                    title={loading ? "Logging in..." : "Login"}
                    onPress={onLoginPress}
                    style={styles.loginBtn}
                    disabled={loading}
                />

                {/* DIVIDER */}
                <View style={styles.dividerRow}>
                    <View style={styles.dividerLine} />
                    <Text style={styles.dividerText}>or</Text>
                    <View style={styles.dividerLine} />
                </View>

                {/* GOOGLE BUTTON */}
                <TouchableOpacity style={styles.googleBtn}>
                    <Image
                        source={require('../assets/images/icons/gmail.png')}
                        style={styles.googleIcon}
                        resizeMode="contain"
                    />
                    <Text style={styles.googleText}>Sign up with Gmail</Text>
                </TouchableOpacity>

                {/* SIGNUP LINK */}
                <View style={styles.bottomRow}>
                    <Text style={styles.bottomText}>Don't have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                        <Text style={styles.bottomLink}>Sign Up</Text>
                    </TouchableOpacity>
                </View>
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
        marginBottom: 10,
        marginTop: 20,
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
        marginBottom: 24,
    },

    inputWrapper: {
        marginBottom: 14,
    },
    label: {
        color: colors.text,
        fontSize: 12,
        marginBottom: 4,
    },
    inputBox: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2c3d63',
        paddingHorizontal: 12,
        height: 48,
        backgroundColor: 'transparent',
    },
    input: {
        flex: 1,
        color: colors.white,
        fontSize: 14,
    },

    errorBox: {
        backgroundColor: '#4a1411',
        borderRadius: 6,
        paddingVertical: 8,
        paddingHorizontal: 10,
        marginTop: 4,
        marginBottom: 8,
    },
    errorText: {
        color: '#ffb3b3',
        fontSize: 12,
    },

    forgotWrapper: {
        alignItems: 'flex-end',
        marginBottom: 18,
    },
    forgotText: {
        color: '#fbbf24',
        fontSize: 12,
    },

    loginBtn: {
        marginBottom: 18,
    },

    dividerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#253049',
    },
    dividerText: {
        color: colors.muted,
        fontSize: 12,
        marginHorizontal: 10,
    },

    googleBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#2c3d63',
        paddingVertical: 10,
        paddingHorizontal: 16,
        marginBottom: 24,
    },
    googleIcon: {
        width: 20,
        height: 20,
        marginRight: 10,
    },
    googleText: {
        color: colors.white,
        fontSize: 14,
    },

    bottomRow: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    bottomText: {
        color: colors.text,
        fontSize: 12,
    },
    bottomLink: {
        color: colors.primary,
        fontSize: 12,
        fontWeight: '600',
    },
});

export default LoginScreen;
