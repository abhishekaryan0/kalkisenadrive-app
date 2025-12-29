// screens/DonateDoctorsPaymentMethodScreen.tsx
import React, { useEffect, useState } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { createPayment } from '../api';

type PaymentMethodKey = 'esewa' | 'khalti' | 'bank' | 'card' | 'qr' | 'paypal';

const DonateDoctorsPaymentMethodScreen: React.FC<any> = ({ navigation, route }) => {
    // local state so screen re-renders if params arrive/change
    const [title, setTitle] = useState<string>(route?.params?.title ?? 'Donate to doctors:');
    const [amount, setAmount] = useState<number>(route?.params?.amount ?? 780);

    useEffect(() => {
        // update local state if route params change
        if (route?.params?.title) setTitle(route.params.title);
        if (typeof route?.params?.amount === 'number') setAmount(route.params.amount);
        console.log('DonateDoctorsPaymentMethod route.params ->', route?.params);
    }, [route?.params]);

    const [selected, setSelected] = useState<PaymentMethodKey>('esewa');
    const [loading, setLoading] = useState(false);

    const handleConfirm = async () => {
        const params = { title, amount };

        // Handle eSewa and Khalti with Nepal Payment Gateway
        if (selected === 'esewa' || selected === 'khalti') {
            await handleGatewayPayment(selected);
            return;
        }

        // Handle other payment methods
        if (selected === 'qr') {
            navigation.navigate('DonateQrScreen', params);
        } else if (selected === 'card') {
            navigation.navigate('DonateCardScreen', params);
        } else if (selected === 'bank') {
            navigation.navigate('DonateBankScreen', params);
        } else {
            // fallback
            navigation.navigate('PaymentSuccess', params);
        }
    };

    const handleGatewayPayment = async (method: 'esewa' | 'khalti') => {
        try {
            setLoading(true);

            // Create payment
            const result = await createPayment({
                amount: amount.toString(),
            });

            if (!result.success || !result.data) {
                Alert.alert('Payment Error', result.message || 'Failed to create payment. Please try again.');
                setLoading(false);
                return;
            }

            const { payment_url, form_data, order_id } = result.data;

            if (!payment_url) {
                Alert.alert('Payment Error', 'Payment URL not received. Please try again.');
                setLoading(false);
                return;
            }

            // Navigate to WebView screen with payment details
            navigation.navigate('PaymentWebView', {
                payment_url,
                form_data: form_data || {},
                order_id,
                title,
                amount,
            });

            setLoading(false);
        } catch (error) {
            console.error('Gateway payment error:', error);
            Alert.alert('Payment Error', 'An error occurred. Please try again.');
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

                    {/* dynamic title */}
                    <Text style={styles.headerTitle} numberOfLines={1} ellipsizeMode="tail">
                        {title}
                    </Text>
                </View>

                {/* AMOUNT BOX */}
                <View style={styles.amountBox}>
                    <Text style={styles.amountText}>₹{amount}</Text>
                </View>

                {/* EDIT AMOUNT BUTTON */}
                <TouchableOpacity
                    style={styles.editAmountBtn}
                    activeOpacity={0.8}
                    onPress={() => navigation.goBack()} // wapas amount edit screen
                >
                    <Text style={styles.editAmountText}>Edit Amount</Text>
                </TouchableOpacity>

                {/* PAYMENT METHODS LIST */}
                <Text style={styles.sectionTitle}>Select Payment Method</Text>

                {/* eSewa */}
                <PaymentRow
                    selected={selected === 'esewa'}
                    onPress={() => setSelected('esewa')}
                >
                    <View style={styles.esewaLogo}>
                        <Text style={styles.esewaLogoText}>e</Text>
                    </View>
                    <Text style={styles.methodLabel}>eSewa Mobile Wallet</Text>
                </PaymentRow>

                <View style={styles.separator} />

                {/* Khalti */}
                <PaymentRow
                    selected={selected === 'khalti'}
                    onPress={() => setSelected('khalti')}
                >
                    <MaterialCommunityIcons
                        name="send"
                        size={30}
                        color={colors.primary}
                        style={{ marginRight: 12 }}
                    />
                    <Text style={styles.methodLabel}>Khalti Mobile Wallet</Text>
                </PaymentRow>

                <View style={styles.separator} />

                {/* Bank */}
                <PaymentRow
                    selected={selected === 'bank'}
                    onPress={() => setSelected('bank')}
                >
                    <FontAwesome5
                        name="university"
                        size={30}
                        color={colors.text}
                        style={{ marginRight: 12 }}
                    />
                    <Text style={styles.methodLabel}>Pay from Bank</Text>
                </PaymentRow>

                <View style={styles.separator} />

                {/* Card */}
                <PaymentRow
                    selected={selected === 'card'}
                    onPress={() => setSelected('card')}
                >
                    <Feather
                        name="credit-card"
                        size={30}
                        color={colors.text}
                        style={{ marginRight: 12 }}
                    />
                    <Text style={styles.methodLabel}>Credit/Debit</Text>
                </PaymentRow>

                <View style={styles.separator} />

                {/* QR */}
                <PaymentRow
                    selected={selected === 'qr'}
                    onPress={() => setSelected('qr')}
                >
                    <MaterialCommunityIcons
                        name="qrcode-scan"
                        size={30}
                        color={colors.text}
                        style={{ marginRight: 12 }}
                    />
                    <Text style={styles.methodLabel}>Scan QR Code</Text>
                </PaymentRow>

                <View style={styles.separator} />

                {/* Paypal */}
                <PaymentRow
                    selected={selected === 'paypal'}
                    onPress={() => setSelected('paypal')}
                >
                    <FontAwesome
                        name="paypal"
                        size={30}
                        color={colors.primary}
                        style={{ marginRight: 12 }}
                    />
                    <Text style={styles.methodLabel}>Paypal</Text>
                </PaymentRow>

                {/* CONFIRM BUTTON */}
                {loading ? (
                    <View style={[styles.confirmBtn, styles.loadingContainer]}>
                        <ActivityIndicator size="small" color={colors.white} />
                        <Text style={styles.loadingText}>Processing...</Text>
                    </View>
                ) : (
                    <PrimaryButton
                        title="Confirm"
                        onPress={handleConfirm}
                        style={styles.confirmBtn}
                    />
                )}
            </View>
        </SafeAreaView>
    );
};

interface PaymentRowProps {
    selected: boolean;
    onPress: () => void;
    children: React.ReactNode;
}

const PaymentRow: React.FC<PaymentRowProps> = ({
    selected,
    onPress,
    children,
}) => (
    <TouchableOpacity style={styles.methodRow} onPress={onPress}>
        <View style={styles.methodLeft}>{children}</View>
        {selected ? (
            <Feather name="check-circle" size={20} color={colors.primary} />
        ) : (
            <View style={styles.radioCircle} />
        )}
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingHorizontal: 18,
        paddingTop: 16,
    },

    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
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

    amountBox: {
        borderWidth: 1,
        borderColor: colors.primary,
        borderRadius: 8,
        height: 52,
        justifyContent: 'center',
        paddingHorizontal: 14,
        marginBottom: 12,
    },
    amountText: {
        color: colors.primary,
        fontSize: 16,
        fontWeight: '600',
    },

    editAmountBtn: {
        height: 48,
        borderRadius: 8,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    editAmountText: {
        color: colors.white,
        fontSize: 14,
        fontWeight: '600',
    },

    sectionTitle: {
        color: colors.white,
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 14,
    },

    methodRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
    },
    methodLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    methodLabel: {
        color: colors.text,
        fontSize: 14,
    },
    radioCircle: {
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 2,
        borderColor: colors.primary,
    },
    separator: {
        height: 1,
        backgroundColor: '#253049',
        marginVertical: 6,
    },

    esewaLogo: {
        width: 30,
        height: 30,
        borderRadius: 14,
        backgroundColor: '#2abf3b',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    esewaLogoText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },

    confirmBtn: {
        marginTop: 40,
    },
    loadingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 48,
        borderRadius: 8,
        backgroundColor: colors.primary,
        marginTop: 40,
    },
    loadingText: {
        color: colors.white,
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 10,
    },
});

export default DonateDoctorsPaymentMethodScreen;
