import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import Feather from 'react-native-vector-icons/Feather';
import { registerHostel } from '../api';
import AsyncStorage from '@react-native-async-storage/async-storage';

const RegisterHostelScreen: React.FC<any> = ({ navigation }) => {
    const [fullName, setFullName] = useState('');
    const [mobile, setMobile] = useState('');
    const [email, setEmail] = useState('');
    const [hostelLocation, setHostelLocation] = useState('');
    const [loading, setLoading] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);

    const hostelOptions = [
        'Kathmandu',
        'Pokhara',
        'Lalitpur',
        'Bharatpur',
        'Biratnagar',
        'Birgunj',
        'Dharan',
        'Butwal',
        'Hetauda',
        'Janakpur',
        'Itahari',
        'Nepalgunj',
    ];

    const handleLocationSelect = (option: string) => {
        setHostelLocation(option);
        setShowDropdown(false);
    };

    const handleRegister = async () => {
        // Validation
        if (!fullName.trim() || !mobile.trim() || !email.trim() || !hostelLocation.trim()) {
            Alert.alert('Error', 'Please fill in all fields');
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
                email: email.trim(),
                hostel_location: hostelLocation.trim(),
            };

            console.log('Sending register hostel request with data:', requestData);

            const response = await registerHostel(requestData);

            if (response.success) {
                console.log('Register hostel response:', response);
                // Navigate directly to success screen
                navigation.navigate('HostelSuccessIntro', {
                    fullName: fullName.trim(),
                    mobile: mobile.trim(),
                    email: email.trim(),
                    hostelLocation: hostelLocation.trim(),
                });
            } else {
                Alert.alert('Failed', response.message || 'Failed to register. Please try again.');
            }
        } catch (error) {
            console.error('Register hostel error:', error);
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

                        <Text style={styles.headerTitle}>Register for Hostel</Text>
                    </View>

                    {/* INFO CARD */}
                    <View style={styles.infoCard}>
                        <Text style={styles.infoText}>
                            Register to stay at the Kalki Sena Hostel and receive:
                        </Text>

                        <Text style={styles.bulletText}>
                            • Free clinic doctor consultation (after the clinic starts)
                        </Text>
                        <Text style={styles.bulletText}>
                            • Free coaching classes (after the coaching program begins)
                        </Text>

                        <Text style={[styles.infoText, { marginTop: 8 }]}>
                            You will receive both facilities.
                        </Text>
                    </View>

                    {/* REGISTRATION CARD */}
                    <View style={styles.formCard}>
                        <Text style={styles.formTitle}>Registration</Text>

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
                                value={mobile}
                                onChangeText={setMobile}
                                keyboardType="phone-pad"
                            />
                        </View>

                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.input}
                                placeholder="Email Address"
                                placeholderTextColor={colors.muted}
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                            />
                        </View>

                        {/* Hostel location dropdown */}
                        <View style={styles.dropdownContainer}>
                            <TouchableOpacity
                                style={styles.selectBox}
                                activeOpacity={0.8}
                                onPress={() => setShowDropdown(!showDropdown)}
                            >
                                <Text
                                    style={[
                                        styles.selectText,
                                        !hostelLocation && { color: colors.muted },
                                    ]}
                                >
                                    {hostelLocation || 'Select Hostel location'}
                                </Text>
                                <Feather
                                    name={showDropdown ? "chevron-up" : "chevron-down"}
                                    size={18}
                                    color={colors.muted}
                                />
                            </TouchableOpacity>

                            {showDropdown && (
                                <View style={styles.dropdownList}>
                                    {hostelOptions.map((option, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            style={styles.dropdownItem}
                                            onPress={() => handleLocationSelect(option)}
                                        >
                                            <Text style={styles.dropdownItemText}>{option}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}
                        </View>

                        <PrimaryButton
                            title={loading ? "Registering..." : "Register"}
                            onPress={handleRegister}
                            style={styles.registerButton}
                            disabled={loading}
                        />
                    </View>

                    {/* NOTE CARD */}
                    <View style={styles.noteCard}>
                        <Feather
                            name="alert-circle"
                            size={18}
                            color="#facc15"
                            style={{ marginRight: 8 }}
                        />
                        <Text style={styles.noteText}>
                            <Text style={{ fontWeight: '600' }}>Note : </Text>
                            When your hostel placement is ready, we will send you a message
                            here.
                        </Text>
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
        marginBottom: 6,
    },
    bulletText: {
        color: colors.text,
        fontSize: 13,
        lineHeight: 20,
    },

    // form card
    formCard: {
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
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
    },
    input: {
        color: colors.white,
        fontSize: 14,
    },

    selectBox: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2c3d63',
        paddingHorizontal: 12,
        height: 46,
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    selectText: {
        color: colors.text,
        fontSize: 13,
    },

    dropdownContainer: {
        marginBottom: 10,
    },
    dropdownList: {
        backgroundColor: colors.card,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2c3d63',
        marginTop: 5,
    },
    dropdownItem: {
        paddingVertical: 12,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#2c3d63',
    },
    dropdownItemText: {
        color: colors.white,
        fontSize: 14,
    },

    registerButton: {
        marginTop: 8,
    },

    // note card
    noteCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    noteText: {
        flex: 1,
        color: colors.text,
        fontSize: 12,
        lineHeight: 18,
    },
});

export default RegisterHostelScreen;
