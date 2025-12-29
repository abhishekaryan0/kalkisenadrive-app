import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import Feather from 'react-native-vector-icons/Feather';

const SatyugSamajPartyRegisterScreen: React.FC<any> = ({ navigation, route }) => {
    const [fullName, setFullName] = useState('');
    const [city, setCity] = useState('');
    const [ward, setWard] = useState('');

    // Get dynamic title from route params, fallback to default
    const title = route?.params?.title || 'Satyayug Samaj Party';

    const handleContinue = () => {
        // Yaha baad me API call / next flow add karna
        // Filhaal ke liye back ya Home pe le ja sakte ho:
        // navigation.navigate('Home');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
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

                    {/* REGISTRATION CARD */}
                    <View style={styles.formCard}>
                        <Text style={styles.formTitle}>Registration below</Text>

                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter Full Name"
                                placeholderTextColor={colors.muted}
                                value={fullName}
                                onChangeText={setFullName}
                            />
                        </View>

                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter your City"
                                placeholderTextColor={colors.muted}
                                value={city}
                                onChangeText={setCity}
                            />
                        </View>

                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter your Ward"
                                placeholderTextColor={colors.muted}
                                value={ward}
                                onChangeText={setWard}
                            />
                        </View>

                        <PrimaryButton
                            title="Continue"
                            onPress={() =>
                                navigation.navigate('DonateDoctorsPayment', {
                                    title: title,
                                    amount: 780,
                                })
                            }
                            style={styles.continueButton}
                        />
                    </View>
                </ScrollView>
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
    },
    scrollContent: {
        paddingHorizontal: 18,
        paddingTop: 16,
        paddingBottom: 24,
    },

    // header
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 18,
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

    // form card (blue bordered)
    formCard: {
        backgroundColor: '#04172f',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#1c4b82',
        paddingHorizontal: 16,
        paddingTop: 14,
        paddingBottom: 16,
    },
    formTitle: {
        color: colors.white,
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 12,
    },
    inputWrapper: {
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#1c4b82',
        height: 46,
        paddingHorizontal: 12,
        justifyContent: 'center',
        marginBottom: 10,
        backgroundColor: 'transparent',
    },
    input: {
        color: colors.white,
        fontSize: 14,
    },
    continueButton: {
        marginTop: 4,
    },
});

export default SatyugSamajPartyRegisterScreen;
