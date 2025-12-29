import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import Feather from 'react-native-vector-icons/Feather';

const DonateBankScreen: React.FC<any> = ({ navigation, route }) => {

    // ⭐ Dynamic title + amount from previous screen
    const [title, setTitle] = useState(route?.params?.title ?? "Donate to doctors:");
    const [amount, setAmount] = useState(route?.params?.amount ?? 0);

    // Debugging to confirm params are received
    useEffect(() => {
        console.log("💰 DonateBankScreen params => ", route?.params);

        if (route?.params?.title) setTitle(route.params.title);
        if (typeof route?.params?.amount === "number") setAmount(route.params.amount);
    }, [route?.params]);

    const [holderName, setHolderName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [branchName, setBranchName] = useState('');
    const [ifsc, setIfsc] = useState('');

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

                    {/* ⭐ DYNAMIC TITLE */}
                    <Text style={styles.headerTitle} numberOfLines={1}>
                        {title}
                    </Text>
                </View>

                {/* TOP SELECT */}
                <TouchableOpacity style={styles.selectBox} activeOpacity={0.8}>
                    <Text style={styles.selectText}>Pay from Bank</Text>
                    <Feather name="chevron-down" size={18} color={colors.muted} />
                </TouchableOpacity>

                {/* INPUT FIELDS */}
                <View style={styles.inputWrapper}>
                    <TextInput
                        style={styles.input}
                        placeholder="Account Holder Name"
                        placeholderTextColor={colors.muted}
                        value={holderName}
                        onChangeText={setHolderName}
                    />
                </View>

                <View style={styles.inputWrapper}>
                    <TextInput
                        style={styles.input}
                        placeholder="Account Number"
                        placeholderTextColor={colors.muted}
                        keyboardType="number-pad"
                        value={accountNumber}
                        onChangeText={setAccountNumber}
                    />
                </View>

                <View style={styles.inputWrapper}>
                    <TextInput
                        style={styles.input}
                        placeholder="Branch Name"
                        placeholderTextColor={colors.muted}
                        value={branchName}
                        onChangeText={setBranchName}
                    />
                </View>

                <View style={styles.inputWrapper}>
                    <TextInput
                        style={styles.input}
                        placeholder="IFSC Code"
                        placeholderTextColor={colors.muted}
                        value={ifsc}
                        onChangeText={setIfsc}
                    />
                </View>

                {/* ⭐ COMPLETE PAYMENT BUTTON */}
                <PrimaryButton
                    title="Complete Payment"
                    onPress={() => {
                        navigation.navigate("PaymentSuccess", {
                            title,
                            amount,
                        });
                    }}
                    style={styles.primaryBtn}
                />

                {/* SAVE DETAILS */}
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
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2c3d63',
        paddingHorizontal: 12,
        height: 48,
        marginBottom: 14,
        justifyContent: 'space-between',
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

export default DonateBankScreen;
