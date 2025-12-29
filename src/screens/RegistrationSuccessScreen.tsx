// RegistrationSuccessScreen.tsx
import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Feather from 'react-native-vector-icons/Feather';
import ConfettiCannon from 'react-native-confetti-cannon';
import colors from '../theme/colors';

const RegistrationSuccessScreen: React.FC<any> = ({ navigation, route }) => {
    const confettiRef = useRef<ConfettiCannon | null>(null);
    const title =
        route?.params?.title || 'Your details have been submitted and is under review';

    useEffect(() => {
        // Start confetti (autoStart also works), ensure ref start if available
        setTimeout(() => {
            confettiRef.current?.start && confettiRef.current.start();
        }, 100);

        // After 2 seconds navigate to Home automatically
        const t = setTimeout(() => {
            // Replace or navigate as you use in app:
            // use navigation.replace if you don't want back navigation to success screen
            navigation.replace ? navigation.replace('Home') : navigation.navigate('Home');
        }, 4000);

        return () => clearTimeout(t);
    }, [navigation]);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <ConfettiCannon
                    ref={confettiRef}
                    count={140}
                    origin={{ x: 0, y: -20 }}
                    fadeOut
                    autoStart
                    explosionSpeed={350}
                    fallSpeed={2500}
                />

                <View style={styles.content}>
                    <View style={styles.tickWrapper}>
                        <View style={styles.tickOuter}>
                            <View style={styles.tickInner}>
                                <Feather name="check" size={40} color="#fff" />
                            </View>
                        </View>
                    </View>

                    <Text style={styles.title}>{title}</Text>

                    <Text style={styles.subtext}>
                        You will be notified with application status{'\n'}
                        or check the status by going to the Settings
                    </Text>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    container: { flex: 1, backgroundColor: colors.background, justifyContent: 'center' },

    content: {
        alignItems: 'center',
        paddingHorizontal: 28,
    },

    tickWrapper: { marginBottom: 28 },
    tickOuter: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: '#064e3b', // dark green outer
        alignItems: 'center',
        justifyContent: 'center',
    },
    tickInner: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#10b981', // bright green inner
        alignItems: 'center',
        justifyContent: 'center',
    },

    title: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 10,
    },
    subtext: {
        color: colors.muted,
        fontSize: 12,
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 18,
    },
});

export default RegistrationSuccessScreen;
