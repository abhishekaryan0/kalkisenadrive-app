import React, { useState } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Alert,
} from 'react-native';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import { joinKalkiSenaClinic } from '../api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Feather from 'react-native-vector-icons/Feather';

const JoinKalkiSenaClinicScreen: React.FC<any> = ({ navigation }) => {
    const [fullName, setFullName] = useState('');
    const [mobile, setMobile] = useState('');
    const [familyCount, setFamilyCount] = useState('');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleJoin = async () => {
        // Validation
        if (!fullName.trim() || !mobile.trim() || !familyCount.trim() || !email.trim()) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            Alert.alert('Error', 'Please enter a valid email address');
            return;
        }

        // Mobile validation
        if (mobile.trim().length < 10) {
            Alert.alert('Error', 'Please enter a valid mobile number');
            return;
        }

        setLoading(true);

        try {
            // Get user data from AsyncStorage
            const userString = await AsyncStorage.getItem('user');
            console.log('Raw user string from AsyncStorage:', userString);

            if (!userString) {
                Alert.alert('Error', 'User not authenticated. Please login again.');
                return;
            }

            const userData = JSON.parse(userString);
            console.log('Parsed user data:', userData);
            console.log('Available user fields:', Object.keys(userData));

            const userId = userData.id || userData.user_id || userData.ID;
            console.log('Extracted user ID:', userId);

            if (!userId) {
                Alert.alert('Error', 'User ID not found. Please login again.');
                return;
            }

            const requestData = {
                user_id: parseInt(userId),
                full_name: fullName.trim(),
                mobile_number: mobile.trim(),
                family_members: parseInt(familyCount.trim()),
                email: email.trim(),
            };

            console.log('Sending join request with data:', requestData);

            const response = await joinKalkiSenaClinic(requestData);

            console.log('Join response:', response);

            if (response.success) {
                console.log('Join response:', response);
                // Navigate directly to success screen
                navigation.navigate('JoinClinicSuccess', {
                    name: fullName.trim(),
                });
            } else {
                Alert.alert('Failed', response.message || 'Failed to join. Please try again.');
            }
        } catch (error) {
            console.error('Join error:', error);
            Alert.alert('Error', 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {/* HEADER */}
                    <View style={styles.headerRow}>
                        <TouchableOpacity
                            onPress={() => navigation.goBack()}
                            style={styles.backRow}
                        >
                            <Feather name="arrow-left" size={20} color={colors.white} />
                            <Text style={styles.backText}>Back</Text>
                        </TouchableOpacity>

                        <Text style={styles.headerTitle}>Join Kalki Sena Clinic</Text>
                    </View>

                    {/* DESCRIPTION CARD */}
                    <View style={styles.infoCard}>
                        <Text style={styles.infoText}>
                            Kalki sena clinic is a membership based clinic. Anyone who wants
                            free treatment for life, must buy a book form research center and
                            give donation of 251 to economists to start fight to make 1 NRS =
                            25 INR. Registration is free. You can register for now. We will
                            start taking membership fee and donation only when 20–30 lakh
                            members join for free. We want to see 7 Nepali politicians get
                            appointments for lifting Kalkisena’s free health education and
                            Legal services for 3 crore people without insurance.
                        </Text>

                        <Text style={styles.infoText}>
                            If you buy a book, you will get 2 year treatment for free. We
                            will use all income from kalki sena drive and kalki sena times to
                            fund the free clinic after that. Please like our Facebook page:
                            kalki sena times. All income made from kalki sena drive and kalki
                            sena times will used used up to run free clinic and free coaching
                            center for college students.
                        </Text>
                    </View>

                    {/* REGISTRATION CARD */}
                    <View style={styles.formCard}>
                        <Text style={styles.formTitle}>Registration below</Text>

                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter Full Name"
                                placeholderTextColor={colors.muted}
                                value={fullName}
                                onChangeText={setFullName}
                            />
                        </View>

                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter Mobile Number"
                                placeholderTextColor={colors.muted}
                                keyboardType="phone-pad"
                                value={mobile}
                                onChangeText={setMobile}
                            />
                        </View>

                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.input}
                                placeholder="Number of family members interested..."
                                placeholderTextColor={colors.muted}
                                keyboardType="number-pad"
                                value={familyCount}
                                onChangeText={setFamilyCount}
                            />
                        </View>

                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.input}
                                placeholder="Email Address"
                                placeholderTextColor={colors.muted}
                                keyboardType="email-address"
                                value={email}
                                onChangeText={setEmail}
                            />
                        </View>

                        <PrimaryButton
                            title={loading ? "Joining..." : "Join Kalki Sena Clinic"}
                            onPress={handleJoin}
                            style={styles.joinButton}
                            disabled={loading}
                        />
                    </View>
                </ScrollView>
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
    },
    scrollContent: {
        paddingHorizontal: 18,
        paddingTop: 16,
        paddingBottom: 24,
    },

    // header
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        marginTop: 30,
    },
    backRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 10,
    },
    backText: {
        color: colors.white,
        fontSize: 14,
        marginLeft: 6,
    },
    headerTitle: {
        flex: 1,
        color: colors.white,
        fontSize: 18,
        fontWeight: '600',
    },

    // info card
    infoCard: {
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 16,
        marginBottom: 18,
    },
    infoText: {
        color: colors.text,
        fontSize: 13,
        lineHeight: 20,
        marginBottom: 10,
    },

    // form card
    formCard: {
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 16,
    },
    formTitle: {
        color: colors.white,
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 12,
    },
    inputWrapper: {
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2c3d63',
        height: 46,
        paddingHorizontal: 12,
        justifyContent: 'center',
        marginBottom: 10,
        backgroundColor: 'transparent',
    },
    input: {
        color: colors.white,
        fontSize: 14,
    },
    joinButton: {
        marginTop: 10,
    },
});

export default JoinKalkiSenaClinicScreen;
