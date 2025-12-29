import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import Feather from 'react-native-vector-icons/Feather';
import ConfettiCannon from 'react-native-confetti-cannon';

const HostelSuccessIntroScreen: React.FC<any> = ({ navigation, route }) => {
    const { fullName, mobile, email, hostelLocation } = route.params || {};
    const name = fullName || 'Subhadip';

    const confettiRef = useRef<ConfettiCannon | null>(null);

    // 2.2 sec ke baad detail wali screen pe chala jao
    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.replace('HostelSuccessDetail', {
                fullName,
                mobile,
                email,
                hostelLocation,
            });
        }, 2200);

        return () => clearTimeout(timer);
    }, [navigation, fullName, mobile, email, hostelLocation]);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* Confetti overlay */}
                <ConfettiCannon
                    ref={confettiRef}
                    count={120}
                    origin={{ x: 200, y: 0 }}
                    fadeOut
                    autoStart
                    explosionSpeed={350}
                    fallSpeed={2500}
                />

                {/* White card */}
                <View style={styles.card}>
                    <View style={styles.confettiArea}>
                        <View style={styles.greenCircleOuter}>
                            <View style={styles.greenCircleInner}>
                                <Feather name="check" size={34} color="#ffffff" />
                            </View>
                        </View>
                    </View>

                    <Text style={styles.title}>Congratulations {name}!</Text>
                    <Text style={styles.subtitle}>
                        You’ve successfully Registered for the{'\n'}
                        Hostel Facility
                    </Text>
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
        paddingBottom: 32,
        paddingTop: 40,
    },
    confettiArea: {
        height: 180,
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
        lineHeight: 18,
    },
});

export default HostelSuccessIntroScreen;
