import React, { useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    View,
    Text,
    StyleSheet,
    Image,
    StatusBar,
    ScrollView,
    Platform,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import PrimaryButton from '../components/PrimaryButton';
import colors from '../theme/colors';
import { isLoggedIn } from '../api';

const WelcomeScreen: React.FC<any> = ({ navigation }) => {
    useEffect(() => {
        const checkLogin = async () => {
            const loggedIn = await isLoggedIn();
            if (loggedIn) {
                navigation.replace('Home');
            }
        };
        checkLogin();
    }, [navigation]);

    return (
        <SafeAreaView style={styles.safeArea}>
            {/* Status bar white icons ke saath */}
            <StatusBar
                barStyle="light-content"
                backgroundColor={colors.background}
            />

            {/* Gradient background (agar package nahi hai to normal bg rahega) */}
            <LinearGradient
                colors={['#020716', '#02214A']}
                style={styles.gradient}
            >
                {/* ScrollView taki chhote phone par bhi content cut na ho */}
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                >

                    {/* LOGO + IMAGE AREA */}
                    <View style={styles.logoWrapper}>
                        {/* Yaha tum single hero image use kar sakte ho */}
                        <Image
                            source={require('../assets/images/logo.png')}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </View>

                    {/* TITLE */}
                    <Text style={styles.title}>Kalki Sena Drive</Text>

                    {/* DESCRIPTION */}
                    <View style={{ width: '100%' }}>
                        <Text style={styles.description}>
                            A super app as a taxi, motorcycle ride, and food delivery app. All profit
                            will be spent on 200 free clinics to stop arrival of post-antibiotic era in
                            Nepal and lakhs of lives every year. App will also fund research by KRTC to
                            make 1 Nrs = 25 INR. This transformation will help provide free health,
                            education, and legal services to 3 crore Nepali without insurance.
                        </Text>
                    </View>


                    {/* BOTTOM BUTTONS */}
                    <View style={styles.buttonsWrapper}>
                        <PrimaryButton
                            title="Create an account"
                            onPress={() => navigation.navigate('SignUp')}
                        />

                        {/* Secondary button – dark background with border */}
                        <PrimaryButton
                            title="Log In"
                            onPress={() => navigation.navigate('Login')}
                            style={styles.secondaryButton}
                            textStyle={styles.secondaryButtonText}
                        />
                    </View>
                </ScrollView>
            </LinearGradient>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    gradient: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingBottom: 32,
        paddingTop: Platform.OS === 'android' ? 24 : 8,
        justifyContent: 'space-between',
        marginTop: 100,
    },

    // Logo area
    logoWrapper: {
        alignItems: 'center',
        marginBottom: 28,
        marginTop: 12,
    },
    logo: {
        width: 260,
        height: 120,
    },

    // Title
    title: {
        color: colors.title,
        fontSize: 20,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 16,
    },

    // Paragraph text
    description: {
        color: colors.text,
        fontSize: 16,
        fontWeight: '400',
        lineHeight: 25,
        textAlign: 'justify',
    },

    // Buttons container
    buttonsWrapper: {
        marginTop: 'auto',
        marginBottom: 10,
    },

    // Secondary (Log In) button styling
    secondaryButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#355A96',
        marginTop: 12,
    },
    secondaryButtonText: {
        color: colors.white,
        fontWeight: '500',
    },
});

export default WelcomeScreen;
