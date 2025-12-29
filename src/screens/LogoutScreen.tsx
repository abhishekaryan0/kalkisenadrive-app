import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import { logout } from '../api';

const LogoutScreen: React.FC<any> = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.overlay}>

                {/* Center Card */}
                <View style={styles.card}>

                    {/* Illustration Image */}
                    <Image
                        source={require('../assets/images/logout-illustration.png')}
                        style={styles.image}
                        resizeMode="contain"
                    />

                    {/* Text */}
                    <Text style={styles.title}>
                        Are you sure you want to logout from
                    </Text>
                    <Text style={styles.appName}>Kalki Sena</Text>

                    {/* Buttons */}
                    <View style={styles.btnRow}>

                        {/* Cancel */}
                        <TouchableOpacity
                            style={styles.cancelBtn}
                            onPress={() => navigation.goBack()}
                        >
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>

                        {/* Sure */}
                        <TouchableOpacity
                            style={styles.sureBtn}
                            onPress={async () => {
                                await logout();
                                navigation.replace('Welcome');
                            }}
                        >
                            <Text style={styles.sureText}>Sure</Text>
                        </TouchableOpacity>
                    </View>

                </View>

            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.85)',
    },
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    card: {
        width: '100%',
        backgroundColor: '#1b2335',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        elevation: 10,
    },
    image: {
        width: 220,
        height: 140,
        marginBottom: 20,
    },
    title: {
        color: '#fff',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 2,
    },
    appName: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 20,
    },

    btnRow: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        marginTop: 10,
    },

    /* Cancel Button */
    cancelBtn: {
        flex: 1,
        height: 48,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: '#3d79ff',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    cancelText: {
        color: '#fff',
        fontSize: 15,
    },

    /* Sure Button */
    sureBtn: {
        flex: 1,
        height: 48,
        borderRadius: 10,
        backgroundColor: '#3d79ff',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10,
    },
    sureText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
    },
});

export default LogoutScreen;
