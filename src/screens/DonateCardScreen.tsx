import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import Feather from 'react-native-vector-icons/Feather';

const DonateCardScreen: React.FC<any> = ({ navigation }) => {

    // 🟢 Dynamically receive title + amount from navigation
    const route = useRoute<any>();
    const [title, setTitle] = useState(route?.params?.title ?? "Donate to doctors:");
    const [amount, setAmount] = useState(route?.params?.amount ?? 780);

    useEffect(() => {
        if (route?.params?.title) setTitle(route.params.title);
        if (route?.params?.amount) setAmount(route.params.amount);
    }, [route?.params]);

    const [cardNumber, setCardNumber] = useState('');
    const [expDate, setExpDate] = useState('');
    const [cvv, setCvv] = useState('');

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

                    {/* ⭐ Dynamic title here */}
                    <Text style={styles.headerTitle} numberOfLines={1}>{title}</Text>
                </View>

                {/* SHOW AMOUNT */}
                <View style={styles.selectBox}>
                    <Text style={styles.selectText}>Amount: ₹{amount}</Text>
                </View>

                {/* CARD NUMBER */}
                <View style={styles.inputWrapper}>
                    <TextInput
                        style={styles.input}
                        placeholder="Credit/Debit Card Number"
                        placeholderTextColor={colors.muted}
                        keyboardType="number-pad"
                        value={cardNumber}
                        onChangeText={setCardNumber}
                    />
                </View>

                {/* EXP + CVV */}
                <View style={styles.row}>
                    <View style={[styles.inputWrapper, { flex: 1, marginRight: 8 }]}>
                        <TextInput
                            style={styles.input}
                            placeholder="Exp. Date"
                            placeholderTextColor={colors.muted}
                            value={expDate}
                            onChangeText={setExpDate}
                        />
                    </View>

                    <View style={[styles.inputWrapper, { flex: 1, marginLeft: 8 }]}>
                        <TextInput
                            style={styles.input}
                            placeholder="CVV"
                            placeholderTextColor={colors.muted}
                            secureTextEntry
                            keyboardType="number-pad"
                            value={cvv}
                            onChangeText={setCvv}
                        />
                    </View>
                </View>

                {/* COMPLETE PAYMENT */}
                <PrimaryButton
                    title="Complete Payment"
                    onPress={() => {
                        navigation.navigate('PaymentSuccess', {
                            amount,
                            title
                        });
                    }}
                    style={styles.primaryBtn}
                />

                {/* SAVE DETAILS BUTTON */}
                <TouchableOpacity style={styles.saveBtn} activeOpacity={0.85}>
                    <Text style={styles.saveBtnText}>Save Details</Text>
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
        paddingHorizontal: 18,
        paddingTop: 16,
    },

    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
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
        textAlign: 'center',
        marginRight: 40,
    },

    selectBox: {
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2c3d63',
        paddingHorizontal: 12,
        height: 48,
        justifyContent: 'center',
        marginBottom: 14,
    },
    selectText: {
        color: colors.text,
        fontSize: 14,
    },

    inputWrapper: {
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2c3d63',
        paddingHorizontal: 12,
        height: 48,
        justifyContent: 'center',
        marginBottom: 14,
    },
    input: {
        color: colors.white,
        fontSize: 14,
    },

    row: {
        flexDirection: 'row',
        marginBottom: 14,
    },

    primaryBtn: {
        marginTop: 8,
        marginBottom: 12,
    },
    saveBtn: {
        height: 48,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2c3d63',
        alignItems: 'center',
        justifyContent: 'center',
    },
    saveBtnText: {
        color: colors.text,
        fontSize: 14,
        fontWeight: '500',
    },
});

export default DonateCardScreen;
