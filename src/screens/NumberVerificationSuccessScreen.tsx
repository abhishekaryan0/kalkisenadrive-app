import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';

const NumberVerificationSuccessScreen: React.FC<any> = ({ navigation }) => {
    useEffect(() => {
        // 2 second baad Loading screen pe
        const timer = setTimeout(() => {
            navigation.replace('Loading'); // replace = back se wapas na ja sake
        }, 2000);

        return () => clearTimeout(timer);
    }, [navigation]);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* Green circle with check */}
                <View style={styles.iconCircle}>
                    <Text style={styles.checkIcon}>✓</Text>
                </View>

                {/* Title */}
                <Text style={styles.title}>Email Verification Successful</Text>

                {/* Description */}
                <Text style={styles.message}>
                    You&apos;ve successfully Joined the Kalki{'\n'}
                    Sena Free Coaching Center for{'\n'}
                    Medical Preparation
                </Text>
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
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 32,
    },
    iconCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#22c55e',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 32,
    },
    checkIcon: {
        color: '#ffffff',
        fontSize: 60,
        fontWeight: '700',
    },
    title: {
        color: colors.white,
        fontSize: 20,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 14,
    },
    message: {
        color: colors.text,
        fontSize: 13,
        lineHeight: 20,
        textAlign: 'center',
    },
});

export default NumberVerificationSuccessScreen;
