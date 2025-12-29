import React, { useState } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    Alert,
    ActivityIndicator,
    Image,
    Keyboard,
    TouchableWithoutFeedback,
} from 'react-native';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import Feather from 'react-native-vector-icons/Feather';
import { createPayment, isLoggedIn } from '../api';

// 👉 QR image (change path if needed)
const QR_IMG = require('../assets/images/qr.png'); // or set null if not available

const DonateDoctorsPaymentScreen: React.FC<any> = ({ navigation, route }) => {
    const [amount, setAmount] = useState('780');
    const [loading, setLoading] = useState(false);

    const title = route?.params?.title || 'Donate to doctors';

    const handleContinue = async () => {
        const amountValue = Number(amount);

        if (!amount || isNaN(amountValue) || amountValue <= 0) {
            Alert.alert('Invalid Amount', 'Please enter a valid amount.');
            return;
        }

        const loggedIn = await isLoggedIn();
        if (!loggedIn) {
            Alert.alert(
                'Login Required',
                'Please login to make a payment.',
                [
                    { text: 'Cancel', style: 'cancel' },
                    {
                        text: 'Login',
                        onPress: () => navigation.navigate('Login'),
                    },
                ]
            );
            return;
        }

        try {
            setLoading(true);

            const result = await createPayment({
                amount: amountValue.toString(),
            });

            if (!result?.data?.payment_url) {
                Alert.alert(
                    'Payment Error',
                    result?.message || 'Failed to create payment.'
                );
                setLoading(false);
                return;
            }

            const { payment_url, form_data, order_id } = result.data;

            navigation.navigate('PaymentWebView', {
                payment_url,
                form_data: form_data || {},
                order_id,
                title,
                amount: amountValue,
            });

            setLoading(false);
        } catch (error) {
            console.log('Payment Error:', error);
            Alert.alert('Payment Error', 'Something went wrong.');
            setLoading(false);
        }
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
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

                        <Text style={styles.headerTitle}>{title}</Text>
                    </View>

                    {/* AMOUNT INPUT */}
                    <View style={styles.amountWrapper}>
                        <View style={styles.amountBox}>
                            <Text style={styles.currency}>₹</Text>
                            <TextInput
                                style={styles.amountInput}
                                value={amount}
                                onChangeText={setAmount}
                                keyboardType="numeric"
                                placeholder="Enter amount"
                                placeholderTextColor={colors.muted}
                            />
                        </View>
                    </View>

                    {/* CONTINUE BUTTON */}
                    {loading ? (
                        <View style={[styles.continueButton, styles.loadingContainer]}>
                            <ActivityIndicator size="small" color={colors.white} />
                            <Text style={styles.loadingText}>Processing...</Text>
                        </View>
                    ) : (
                        <PrimaryButton
                            title="Continue"
                            onPress={handleContinue}
                            style={styles.continueButton}
                        />
                    )}

                    {/* QR PAYMENT SECTION */}
                    <View style={styles.qrBox}>
                        {QR_IMG ? (
                            <Image
                                source={QR_IMG}
                                style={styles.qrImage}
                                resizeMode="contain"
                            />
                        ) : (
                            <View style={[styles.qrImage, styles.qrPlaceholder]}>
                                <Text style={styles.qrPlaceholderText}>QR Code</Text>
                            </View>
                        )}

                        <Text style={styles.qrHint}>
                            Scan this QR using any UPI app
                        </Text>
                    </View>

                </View>
            </SafeAreaView>
        </TouchableWithoutFeedback>
    );
};

export default DonateDoctorsPaymentScreen;

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        flex: 1,
        paddingHorizontal: 18,
        paddingTop: 16,
    },

    /* Header */
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 28,
        marginTop: 30,
    },
    backRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 10,
    },
    backText: {
        color: colors.white,
        fontSize: 14,
        marginLeft: 6,
    },
    headerTitle: {
        flex: 1,
        color: colors.white,
        fontSize: 18,
        fontWeight: '600',
    },

    /* Amount */
    amountWrapper: {
        marginBottom: 20,
    },
    amountBox: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.primary,
        height: 52,
        paddingHorizontal: 14,
    },
    currency: {
        fontSize: 16,
        color: colors.primary,
        marginRight: 6,
    },
    amountInput: {
        flex: 1,
        fontSize: 16,
        color: colors.primary,
    },

    /* Button */
    continueButton: {
        marginTop: 8,
    },
    loadingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 48,
        borderRadius: 8,
        backgroundColor: colors.primary,
    },
    loadingText: {
        color: colors.white,
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 10,
    },

    /* QR */
    qrBox: {
        marginTop: 24,
        padding: 16,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.primary,
        alignItems: 'center',
    },
    qrImage: {
        width: 160,
        height: 160,
    },
    qrPlaceholder: {
        backgroundColor: colors.muted,
        justifyContent: 'center',
        alignItems: 'center',
    },
    qrPlaceholderText: {
        color: colors.white,
        fontSize: 14,
    },
    qrHint: {
        marginTop: 12,
        fontSize: 13,
        color: colors.muted,
        textAlign: 'center',
    },
});
