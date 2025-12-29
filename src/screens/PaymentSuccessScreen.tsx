import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import Feather from 'react-native-vector-icons/Feather';

const PaymentSuccessScreen: React.FC<any> = ({ navigation, route }) => {
    const amount = route?.params?.amount ?? 220;

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* Background content (just dark screen like design) */}

                {/* Center modal card */}
                <View style={styles.card}>
                    {/* Close icon */}
                    <TouchableOpacity
                        style={styles.closeBtn}
                        onPress={() => navigation.navigate('Home')}
                    >
                        <Feather name="x" size={20} color="#9ca3af" />
                    </TouchableOpacity>

                    {/* Big check icon */}
                    <View style={styles.iconWrapper}>
                        <View style={styles.iconBgOuter}>
                            <View style={styles.iconBgInner}>
                                <Feather name="check" size={30} color={colors.primary} />
                            </View>
                        </View>
                    </View>

                    {/* Title & description */}
                    <Text style={styles.title}>Payment Successful</Text>
                    <Text style={styles.subtitle}>
                        Your money has been add successfully
                    </Text>

                    {/* Amount */}
                    <Text style={styles.amountLabel}>Amount</Text>
                    <Text style={styles.amountValue}>${amount}</Text>

                    {/* Back Home button */}
                    <TouchableOpacity
                        style={styles.backHomeBtn}
                        activeOpacity={0.85}
                        onPress={() => navigation.navigate('Home')}
                    >
                        <Text style={styles.backHomeText}>Back Home</Text>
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
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },

    card: {
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 18,
        paddingHorizontal: 20,
        paddingTop: 26,
        paddingBottom: 20,
        elevation: 8,
    },

    closeBtn: {
        position: 'absolute',
        right: 12,
        top: 12,
        padding: 4,
    },

    iconWrapper: {
        alignItems: 'center',
        marginBottom: 18,
    },
    iconBgOuter: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#e5f0ff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconBgInner: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
    },

    title: {
        textAlign: 'center',
        fontSize: 17,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 4,
    },
    subtitle: {
        textAlign: 'center',
        fontSize: 13,
        color: '#6b7280',
        marginBottom: 18,
    },

    amountLabel: {
        textAlign: 'center',
        fontSize: 13,
        color: '#6b7280',
    },
    amountValue: {
        textAlign: 'center',
        fontSize: 24,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 18,
    },

    backHomeBtn: {
        height: 48,
        borderRadius: 8,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 4,
    },
    backHomeText: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default PaymentSuccessScreen;
