import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';

const PasswordChangedScreen: React.FC<any> = ({ navigation }) => {

    useEffect(() => {
        // 2-second delay → Login screen
        const timer = setTimeout(() => {
            navigation.replace('Login');
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>

                {/* SUCCESS ICON */}
                <View style={styles.iconWrapper}>
                    <View style={styles.greenCircle}>
                        <Text style={styles.checkIcon}>✔</Text>
                    </View>
                </View>

                {/* TEXTS */}
                <Text style={styles.title}>Successfully</Text>
                <Text style={styles.subtitle}>Password Changed</Text>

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
        paddingHorizontal: 20,
    },

    iconWrapper: {
        marginBottom: 30,
    },

    greenCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#2ECC71',
        justifyContent: 'center',
        alignItems: 'center',
    },

    checkIcon: {
        color: '#fff',
        fontSize: 46,
        fontWeight: 'bold',
    },

    title: {
        color: colors.white,
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 6,
    },

    subtitle: {
        color: colors.text,
        fontSize: 16,
        textAlign: 'center',
    },
});

export default PasswordChangedScreen;
