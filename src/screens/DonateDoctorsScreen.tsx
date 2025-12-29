import React from 'react';
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';

// ICONS
import Feather from "react-native-vector-icons/Feather";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";

const DonateDoctorsScreen: React.FC<any> = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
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

                        <Text style={styles.headerTitle}>Donate to doctors:</Text>
                    </View>

                    {/* MAIN CARD */}
                    <View style={styles.card}>
                        <Text style={styles.cardText}>
                            Thousands of doctors leaving country each year because the system
                            is against them. Jhole makes 4–5 times more than doctors. Kalki
                            sena clinic is a chain of clinic which will give job to 3000–4000
                            doctors nationwide at chemist store so that chemists can stop
                            selling poison (antibiotic without prescription). We will fund
                            the clinic with income from Kalki Sena Drive. But to start the
                            system, we will appreciate all kind of financial help in
                            leadership of kalkiism research and training center: a team of
                            economists who are in fight against misuse of science to –
                        </Text>

                        <View style={styles.listWrapper}>
                            <Text style={styles.listItem}>
                                1. Save country from pandemic bigger than COVID
                            </Text>
                            <Text style={styles.listItem}>
                                2. Make nepali one rupees equal to Indian 25 rupees to save
                                lakhs of lives.
                            </Text>
                        </View>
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

                        {/* BUTTON */}
                        <PrimaryButton
                            title="Donate to Doctors"
                            onPress={() => navigation.navigate('DonateDoctorsPayment', {
                                title: 'Donate to doctors'
                            })}
                            style={styles.donateButton}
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
        color: colors.white,
        fontSize: 18,
        fontWeight: '600',
    },

    // card content
    card: {
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
    },
    cardText: {
        color: colors.text,
        fontSize: 13,
        lineHeight: 20,
        marginBottom: 12,
    },
    listWrapper: {
        marginTop: 4,
    },
    listItem: {
        color: colors.text,
        fontSize: 13,
        lineHeight: 20,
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

    donateButton: {
        marginTop: 8,
    },
});

export default DonateDoctorsScreen;
