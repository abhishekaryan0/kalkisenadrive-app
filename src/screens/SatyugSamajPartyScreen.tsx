import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

const SatyugSamajPartyScreen: React.FC<any> = ({ navigation }) => {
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

                        <Text style={styles.headerTitle}>Satyayug Samaj Party</Text>
                    </View>

                    {/* MAIN INFO CARD (Nepali text) */}
                    <View style={styles.infoCard}>
                        <Text style={styles.infoText}>
                            ** सत्ययुग समाज पार्टीको समर्थन टिकट किन्नुहोस् र काठमाडौंका Gen-z युवाहरूलाई निःशुल्क
                        </Text>

                        <Text style={styles.infoText}>MBBS</Text>
                        <Text style={styles.infoText}>Engineering</Text>
                        <Text style={styles.infoText}>Lok Sewa</Text>
                        <Text style={styles.infoText}>
                            तथा सबै Entrance Preparation Coaching पढ्न सहयोग गर्नुहोस्। **
                        </Text>

                        <Text style={[styles.infoText, { marginTop: 8 }]}>
                            यी नै Gen-z युवाहरूले नेपाली । रुपैयाँलाई भारतीय 25 रुपैयाँ बराबर बनाउने अर्थतन्त्र ल्याउने पार्टी लाई सरकार मा ल्याउने छनात्यही प्रणालीले (कलकिवाद) ले तपाईंको परिवारलाई सधैंका लागि निःशुल्क स्वास्थ्य, शिक्षा र कानूनी सेवा-बीमा नलिई-प्रदान गर्ने सरकार बनाउनेछ।
                        </Text>

                        <Text style={styles.infoText}>
                            60 दिनभित्रै यो परिवर्तन सम्भव छ-
                            किनकि यो सरकार गुण्डा-भीडतन्त्र होइन, ज्ञान-तन्त्र ( meritocracy) मा चल्नेछ।

                        </Text>

                        <Text style={styles.infoText}>
                            त्यसैले सत्ययुग समाज पार्टीको समर्थन टिकट किन्नुहोस् र नेपालमा पुँजीवाद हटाएर कल्किवादमा लैजान सहयोग गर्नुहोस्।
                        </Text>

                        <Text style={styles.infoText}>
                            हाम्रो लक्ष्यः
                            काठमाडौं र नेपाल को हावा फेरि 50 वर्ष पहिलेजस्तै सफा बनाउनु।
                            दाइजो प्रथा सधैं को लागि अन्त गर्ने।
                        </Text>

                        <Text style={styles.infoText}>
                            * समर्थन टिकट मूल्य: रु. 500 मात्र
                        </Text>

                        <Text style={[styles.infoText, { marginTop: 8 }]}>
                            * कसरी किन्ने ?
                        </Text>

                        <Text style={[styles.infoText, { marginTop: 8 }]}>
                            कल्कि सेना ड्राइभ एप मार्फत 100% क्याशलेस
                            (नगद स्वीकार गरिंदैन क्याशलेस प्रणाली।) -भ्रष्टाचार अन्त्यका लागि पूर्ण
                        </Text>
                    </View>

                    {/* BANK DETAILS CARD – same as design */}
                    <View style={styles.bankCard}>
                        {/* Top header row */}
                        <View style={styles.bankHeaderRow}>
                            <View style={styles.bankIconWrapper}>
                                <FontAwesome5 name="university" size={18} color={colors.white} />
                            </View>
                            <Text style={styles.bankHeaderText}>
                                Kalkism Research and Training Center
                            </Text>
                        </View>

                        {/* Divider */}
                        <View style={styles.bankDivider} />

                        {/* Body rows */}
                        <View style={styles.bankBody}>
                            <View style={styles.bankRow}>
                                <Text style={styles.bankLabel}>Receiver&apos;s Full Name</Text>
                                <Text style={styles.bankColon}>:</Text>
                                <Text style={styles.bankValue}>Kalkism Research and Training</Text>
                            </View>

                            <View style={styles.bankRow}>
                                <Text style={styles.bankLabel}>Bank Name</Text>
                                <Text style={styles.bankColon}>:</Text>
                                <Text style={styles.bankValue}>Nabil Bank</Text>
                            </View>

                            <View style={styles.bankRow}>
                                <Text style={styles.bankLabel}>Branch</Text>
                                <Text style={styles.bankColon}>:</Text>
                                <Text style={styles.bankValue}>Kuleshwor</Text>
                            </View>

                            <View style={styles.bankRow}>
                                <Text style={styles.bankLabel}>Bank Account Number</Text>
                                <Text style={styles.bankColon}>:</Text>
                                <Text style={styles.bankValue}>03801017501357</Text>
                            </View>

                        </View>

                        {/* Donate button */}
                        <TouchableOpacity
                            style={styles.bankButton}
                            activeOpacity={0.85}
                            onPress={() => navigation.navigate('DonateDoctorsPayment', {
                                title: 'Satyayug Samaj Party',
                                amount: 780,
                            })}
                        >
                            <Text style={styles.bankButtonText}>
                                Donate to Kalkiism Research and Training
                            </Text>
                        </TouchableOpacity>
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

    /* HEADER */
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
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

    /* INFO CARD */
    infoCard: {
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 16,
        marginBottom: 18,
    },
    infoText: {
        color: colors.text,
        fontSize: 13,
        lineHeight: 20,
        marginBottom: 6,
    },

    /* BANK CARD (as screenshot) */
    bankCard: {
        backgroundColor: '#04172f',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingTop: 14,
        paddingBottom: 16,
        borderWidth: 1,
        borderColor: '#1c4b82',
    },
    bankHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    bankIconWrapper: {
        width: 30,
        height: 30,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#ffffff33',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    bankHeaderText: {
        color: colors.white,
        fontSize: 14,
        fontWeight: '600',
    },
    bankDivider: {
        height: 1,
        backgroundColor: '#1f3d63',
    },
    bankBody: {
        paddingTop: 10,
        paddingBottom: 12,
    },
    bankRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    bankLabel: {
        flex: 0.9,
        color: colors.text,
        fontSize: 12,
    },
    bankColon: {
        width: 10,
        textAlign: 'center',
        color: colors.text,
        fontSize: 12,
    },
    bankValue: {
        flex: 1.1,
        color: colors.text,
        fontSize: 12,
    },
    bankButton: {
        marginTop: 6,
        height: 44,
        borderRadius: 8,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bankButtonText: {
        color: colors.white,
        fontSize: 14,
        fontWeight: '600',
    },
});

export default SatyugSamajPartyScreen;
