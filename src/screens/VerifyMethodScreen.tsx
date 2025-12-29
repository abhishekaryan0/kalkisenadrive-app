import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';

// ICONS
import Feather from "react-native-vector-icons/Feather";

const VerifyMethodScreen: React.FC<any> = ({ navigation }) => {
    const [method, setMethod] = useState<'email' | 'phone'>('email');

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>

                {/* HEADER */}
                <View style={styles.headerRow}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={{ flexDirection: 'row', alignItems: 'center' }}
                    >
                        <Feather name="arrow-left" size={22} color={colors.white} />
                        <Text style={styles.backText}>Back</Text>
                    </TouchableOpacity>
                </View>

                {/* CENTER TITLE */}
                <Text style={styles.heading}>Verify your account</Text>
                <Text style={styles.sub}>Send OTP on -</Text>

                {/* RADIO OPTIONS */}
                <TouchableOpacity
                    style={styles.radioRow}
                    onPress={() => setMethod('email')}
                >
                    <View style={[styles.radio, method === 'email' && styles.radioActive]} />
                    <Text style={styles.radioLabel}>Email</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.radioRow}
                    onPress={() => setMethod('phone')}
                >
                    <View style={[styles.radio, method === 'phone' && styles.radioActive]} />
                    <Text style={styles.radioLabel}>Phone Number</Text>
                </TouchableOpacity>

                {/* CONTINUE BUTTON */}
                <PrimaryButton
                    title="Continue"
                    onPress={() => navigation.navigate('OtpVerification')}
                    style={{ marginTop: 30 }}
                />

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
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    backText: {
        color: colors.white,
        fontSize: 14,
        marginLeft: 6,
    },

    heading: {
        color: colors.white,
        fontSize: 20,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 6,
    },
    sub: {
        color: colors.muted,
        fontSize: 13,
        textAlign: 'center',
        marginBottom: 26,
    },

    radioRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 14,
    },
    radio: {
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 2,
        borderColor: colors.muted,
        marginRight: 10,
    },
    radioActive: {
        borderColor: colors.primary,
        backgroundColor: colors.primary,
    },
    radioLabel: {
        color: colors.text,
        fontSize: 14,
    },
});

export default VerifyMethodScreen;
