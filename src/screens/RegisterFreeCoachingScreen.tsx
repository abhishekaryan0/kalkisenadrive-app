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
import { registerCoaching } from '../api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Feather from 'react-native-vector-icons/Feather';

const RegisterFreeCoachingScreen: React.FC<any> = ({ navigation }) => {
    const [examType, setExamType] = useState('');
    const [subject, setSubject] = useState('');
    const [loading, setLoading] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);

    const examOptions = [
        'NEET',
        'JEE',
        'CLAT',
        'CAT',
        'UPSC',
        'Other'
    ];

    const handleExamSelect = (option: string) => {
        setExamType(option);
        setShowDropdown(false);
    };

    const handleRegister = async () => {
        // Validation
        if (!examType.trim() || !subject.trim()) {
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
                entrance_preparation: examType.trim(),
                coaching_subject: subject.trim(),
            };

            console.log('Sending register coaching request with data:', requestData);

            const response = await registerCoaching(requestData);

            if (response.success) {
                console.log('Register coaching response:', response);
                // Navigate directly to success screen
                navigation.navigate('CoachingSuccess', {
                    name: userData.name || 'User',
                    subject: subject.trim(),
                });
            } else {
                Alert.alert('Failed', response.message || 'Failed to register. Please try again.');
            }
        } catch (error) {
            console.error('Register coaching error:', error);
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

                        <Text style={styles.headerTitle}>Register for Free Coaching</Text>
                    </View>

                    {/* DESCRIPTION CARD */}
                    <View style={styles.infoCard}>
                        <Text style={styles.infoText}>
                            kalikism research and training center is working on free health
                            education and legal services for life. Free clinic and free
                            coaching are primitive steps to prove things can be done in Nepal
                            too if the world and Bhutan has already. All student who wants
                            free coaching for life will pay 1000 membership fee to Kalkism
                            research and training center. Kalkism research and training center
                            will hire teachers and professors based on number of applicants.
                            We will give one year free coaching guarantee to 1000 years, rest
                            funding for life will be done by income from kalki sena drive.
                        </Text>

                        <Text style={styles.infoText}>
                            Registration process is free. You will pay only after we get 10%
                            sure number of applicants. You must be member of kalki sena clinic
                            and kalkism research and training center both to get free
                            coaching – so total you will pay 1251+1000 = 2251. You will get 6
                            year treatment free clinic and year coaching free. 1000 rupees
                            subject will be charged till income from kalki sena drive start
                            helping fund free clinic.
                        </Text>

                        <Text style={styles.infoText}>
                            We will start selling votes for satyug samaaj party 100% income
                            from the vote sale will be used to free coaching in each city of
                            Nepal. Starting from Kathmandu.
                        </Text>
                    </View>

                    {/* REGISTER CARD */}
                    <View style={styles.formCard}>
                        <Text style={styles.formTitle}>Register</Text>

                        {/* Select Which Entrance Preparation (dropdown) */}
                        <View style={styles.dropdownContainer}>
                            <TouchableOpacity
                                style={styles.selectBox}
                                activeOpacity={0.8}
                                onPress={() => setShowDropdown(!showDropdown)}
                            >
                                <Text
                                    style={[
                                        styles.selectText,
                                        !examType && { color: colors.muted },
                                    ]}
                                >
                                    {examType || 'Select Which Entrance Preparation'}
                                </Text>
                                <Feather
                                    name={showDropdown ? "chevron-up" : "chevron-down"}
                                    size={18}
                                    color={colors.muted}
                                />
                            </TouchableOpacity>

                            {showDropdown && (
                                <View style={styles.dropdownList}>
                                    {examOptions.map((option, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            style={styles.dropdownItem}
                                            onPress={() => handleExamSelect(option)}
                                        >
                                            <Text style={styles.dropdownItemText}>{option}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}
                        </View>

                        {/* Subject input */}
                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.input}
                                placeholder="Subject you want coaching"
                                placeholderTextColor={colors.muted}
                                value={subject}
                                onChangeText={setSubject}
                            />
                        </View>

                        <PrimaryButton
                            title={loading ? "Registering..." : "Register"}
                            onPress={handleRegister}
                            style={styles.registerButton}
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

    selectBox: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2c3d63',
        paddingHorizontal: 12,
        minHeight: 46,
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

    inputWrapper: {
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2c3d63',
        minHeight: 46,
        paddingHorizontal: 12,
        justifyContent: 'center',
        marginBottom: 10,
    },
    input: {
        color: colors.white,
        fontSize: 14,
    },

    registerButton: {
        marginTop: 8,
    },
});

export default RegisterFreeCoachingScreen;
