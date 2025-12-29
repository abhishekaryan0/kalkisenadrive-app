import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';

const AccountCreatedSuccessScreen: React.FC<any> = ({ navigation }) => {
    // ✅ 2 sec baad automatic Login screen
    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.replace('Login');   // stack me Login ko replace kar dega
        }, 2000); // 2000 ms = 2 sec

        return () => clearTimeout(timer);
    }, [navigation]);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.iconCircle}>
                    <Text style={styles.checkIcon}>✓</Text>
                </View>

                <Text style={styles.title}>Account Created Successfully</Text>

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

export default AccountCreatedSuccessScreen;
