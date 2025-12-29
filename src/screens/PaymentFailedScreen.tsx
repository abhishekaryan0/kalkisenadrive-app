import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import Feather from 'react-native-vector-icons/Feather';

const PaymentFailedScreen: React.FC<any> = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* White modal card */}
                <View style={styles.card}>
                    {/* Close icon */}
                    <TouchableOpacity
                        style={styles.closeBtn}
                        onPress={() => navigation.navigate('Home')}
                    >
                        <Feather name="x" size={20} color="#9ca3af" />
                    </TouchableOpacity>

                    {/* Title & message */}
                    <Text style={styles.title}>Payment Failed!</Text>
                    <Text style={styles.subtitle}>
                        Check your internet connection or try{'\n'}
                        again later.
                    </Text>

                    {/* Back Home button */}
                    <TouchableOpacity
                        style={styles.backHomeBtn}
                        activeOpacity={0.85}
                        onPress={() => navigation.navigate('Home')}
                    >
                        <Text style={styles.backHomeText}>Back Home</Text>
                    </TouchableOpacity>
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
        paddingHorizontal: 24,
    },

    card: {
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 18,
        paddingHorizontal: 20,
        paddingTop: 30,
        paddingBottom: 20,
        elevation: 8,
    },

    closeBtn: {
        position: 'absolute',
        right: 12,
        top: 12,
        padding: 4,
    },

    title: {
        textAlign: 'center',
        fontSize: 17,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 8,
    },
    subtitle: {
        textAlign: 'center',
        fontSize: 13,
        color: '#6b7280',
        marginBottom: 24,
    },

    backHomeBtn: {
        height: 48,
        borderRadius: 8,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    backHomeText: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default PaymentFailedScreen;
