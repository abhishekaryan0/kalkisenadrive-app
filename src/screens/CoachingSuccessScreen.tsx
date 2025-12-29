import React, { useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import Feather from 'react-native-vector-icons/Feather';
import ConfettiCannon from 'react-native-confetti-cannon';

const CoachingSuccessScreen: React.FC<any> = ({ navigation, route }) => {
    const name = route?.params?.name || 'Subhadip';
    const subject = route?.params?.subject || 'Medical Preparation';

    const confettiRef = useRef<ConfettiCannon | null>(null);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* CONFETTI */}
                <ConfettiCannon
                    ref={confettiRef}
                    count={120}
                    origin={{ x: 200, y: 0 }}
                    fadeOut
                    autoStart
                    explosionSpeed={350}
                    fallSpeed={2500}
                />

                {/* WHITE CARD */}
                <View style={styles.card}>
                    {/* CLOSE */}
                    <TouchableOpacity
                        style={styles.closeBtn}
                        onPress={() => navigation.navigate('Home')}
                    >
                        <Feather name="x" size={22} color="#9ca3af" />
                    </TouchableOpacity>

                    {/* GREEN TICK CIRCLE */}
                    <View style={styles.confettiArea}>
                        <View style={styles.greenCircleOuter}>
                            <View style={styles.greenCircleInner}>
                                <Feather name="check" size={34} color="#ffffff" />
                            </View>
                        </View>
                    </View>

                    {/* TEXTS */}
                    <Text style={styles.title}>Congratulations {name}!</Text>
                    <Text style={styles.subtitle}>
                        You’ve successfully Joined the Kalki{'\n'}
                        Sena Free Coaching Center for{'\n'}
                        {subject}
                    </Text>

                    {/* BUTTON */}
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
        height: 220,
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

    backHomeBtn: {
        marginTop: 6,
    },
});

export default CoachingSuccessScreen;
