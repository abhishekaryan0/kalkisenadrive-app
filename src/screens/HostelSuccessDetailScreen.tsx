import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import Feather from 'react-native-vector-icons/Feather';
import ConfettiCannon from 'react-native-confetti-cannon';

const HostelSuccessDetailScreen: React.FC<any> = ({ navigation, route }) => {
    const {
        fullName = 'Sudipto Bhowmick',
        mobile = '+977 9876543210',
        email = 'bhow.sudipto321@gmail.com',
        hostelLocation = 'Bengaluru',
    } = route.params || {};

    const name = fullName || 'Subhadip';
    const confettiRef = useRef<ConfettiCannon | null>(null);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* Confetti overlay */}
                <ConfettiCannon
                    ref={confettiRef}
                    count={80}
                    origin={{ x: 200, y: 0 }}
                    fadeOut
                    autoStart
                    explosionSpeed={300}
                    fallSpeed={2300}
                />

                {/* White card */}
                <View style={styles.card}>
                    {/* Close button */}
                    <TouchableOpacity
                        style={styles.closeBtn}
                        onPress={() => navigation.navigate('Home')}
                    >
                        <Feather name="x" size={22} color="#9ca3af" />
                    </TouchableOpacity>

                    {/* Tick icon */}
                    <View style={styles.confettiArea}>
                        <View style={styles.greenCircleOuter}>
                            <View style={styles.greenCircleInner}>
                                <Feather name="check" size={34} color="#ffffff" />
                            </View>
                        </View>
                    </View>

                    {/* Text */}
                    <Text style={styles.title}>Congratulations {name}!</Text>
                    <Text style={styles.subtitle}>
                        You’ve successfully Registered for the{'\n'}
                        Hostel Facility
                    </Text>

                    {/* Details card */}
                    <View style={styles.detailsCard}>
                        <View style={styles.detailsRow}>
                            <Text style={styles.detailLabel}>Full Name</Text>
                            <Text style={styles.detailValue}>{fullName}</Text>
                        </View>
                        <View style={styles.detailsRow}>
                            <Text style={styles.detailLabel}>Mobile Number</Text>
                            <Text style={styles.detailValue}>{mobile}</Text>
                        </View>
                        <View style={styles.detailsRow}>
                            <Text style={styles.detailLabel}>Email Address</Text>
                            <Text style={styles.detailValue}>{email}</Text>
                        </View>
                        <View style={styles.detailsRowLast}>
                            <Text style={styles.detailLabel}>Hostel Location</Text>
                            <Text style={styles.detailValue}>{hostelLocation}</Text>
                        </View>
                    </View>

                    {/* Back Home */}
                    <PrimaryButton
                        title="Back Home"
                        onPress={() => navigation.navigate('Home')}
                        style={styles.backHomeBtn}
                    />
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
        paddingHorizontal: 20,
    },
    card: {
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 18,
        paddingHorizontal: 20,
        paddingBottom: 22,
        paddingTop: 18,
    },
    closeBtn: {
        position: 'absolute',
        right: 14,
        top: 14,
        padding: 4,
        zIndex: 10,
    },
    confettiArea: {
        height: 150,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    greenCircleOuter: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#22c55e',
        justifyContent: 'center',
        alignItems: 'center',
    },
    greenCircleInner: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: '#16a34a',
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        textAlign: 'center',
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 6,
    },
    subtitle: {
        textAlign: 'center',
        fontSize: 13,
        color: '#6b7280',
        marginBottom: 18,
        lineHeight: 18,
    },

    detailsCard: {
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        marginBottom: 18,
        overflow: 'hidden',
    },
    detailsRow: {
        flexDirection: 'row',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
    },
    detailsRowLast: {
        flexDirection: 'row',
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    detailLabel: {
        flex: 1,
        fontSize: 12,
        color: '#9ca3af',
    },
    detailValue: {
        flex: 1,
        fontSize: 13,
        color: '#111827',
    },

    backHomeBtn: {
        marginTop: 4,
    },
});

export default HostelSuccessDetailScreen;
