import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Modal,
    FlatList,
    Pressable,
    Alert,
    Image,
    Platform,
    PermissionsAndroid,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { launchImageLibrary, ImageLibraryOptions } from 'react-native-image-picker';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import { register } from '../api';

// ICONS
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

// --- Country data (UI ke liye) ---
type CountryItem = {
    code: string;
    name: string;
    flag: string;
    callingCode: string;
};

const COUNTRY_DATA: CountryItem[] = [
    { code: 'NP', name: 'Nepal', flag: '🇳🇵', callingCode: '977' },
];

const SignUpScreen: React.FC<any> = ({ navigation }) => {
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [avatarUri, setAvatarUri] = useState<string | null>(null);
    const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
    const [agree, setAgree] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // DATE OF BIRTH STATES
    const [dob, setDob] = useState<Date>(new Date(2000, 0, 1));
    const [showPicker, setShowPicker] = useState(false);
    const [formattedDate, setFormattedDate] = useState('');
    const [apiDate, setApiDate] = useState('');

    // COUNTRY PICKER STATES
    const [selectedCountry, setSelectedCountry] = useState<CountryItem>(
        COUNTRY_DATA[0],
    );
    const [countryModalVisible, setCountryModalVisible] = useState(false);

    const onChangeDate = (event: any, selectedDate?: Date) => {
        setShowPicker(false);
        if (selectedDate) {
            setDob(selectedDate);
            const d = selectedDate;
            const day = d.getDate().toString().padStart(2, '0');
            const month = (d.getMonth() + 1).toString().padStart(2, '0');
            const year = d.getFullYear().toString();
            setFormattedDate(`${day}/${month}/${year}`);
            setApiDate(`${year}-${month.padStart(2, '0')}-${day}`);
        }
    };

    const onSignUpPress = async () => {
        // Validation
        if (!fullName.trim()) {
            Alert.alert('Error', 'Please enter your full name');
            return;
        }
        if (!apiDate) {
            Alert.alert('Error', 'Please select your date of birth');
            return;
        }
        if (!phone.trim()) {
            Alert.alert('Error', 'Please enter your phone number');
            return;
        }
        if (!email.trim()) {
            Alert.alert('Error', 'Please enter your email');
            return;
        }
        if (!password) {
            Alert.alert('Error', 'Please enter a password');
            return;
        }
        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }
        if (!agree) {
            Alert.alert('Error', 'Please agree to the terms and conditions');
            return;
        }

        setLoading(true);

        try {
            console.log('Starting registration with avatar:', avatarUri);
            const response = await register({
                name: fullName.trim(),
                email: email.trim(),
                phone: `${selectedCountry.callingCode}${phone.trim()}`,
                password: password,
                password_confirmation: confirmPassword,
                gender: gender,
                date_of_birth: apiDate,
                avatar: avatarUri || undefined,
            });

            console.log('Registration response:', response);

            if (response.success) {
                // Navigate to OTP verification screen with email
                navigation.navigate('OtpVerification', {
                    email: email.trim(),
                    fromScreen: 'SignUp'
                });
            } else {
                Alert.alert('Registration Failed', response.message);
            }
        } catch (error) {
            Alert.alert('Error', 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const onSelectCountry = (item: CountryItem) => {
        setSelectedCountry(item);
        setCountryModalVisible(false);
    };

    const requestAndroidPermissions = async () => {
        try {
            const permissions = [PermissionsAndroid.PERMISSIONS.CAMERA];
            const apiLevel = parseInt(Platform.Version as string, 10);
            if (apiLevel >= 33) {
                permissions.push(PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES);
            } else {
                permissions.push(PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE);
            }
            const granted = await PermissionsAndroid.requestMultiple(permissions);
            const cam = granted[PermissionsAndroid.PERMISSIONS.CAMERA] === PermissionsAndroid.RESULTS.GRANTED;
            const read = apiLevel >= 33 ?
                granted[PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES] === PermissionsAndroid.RESULTS.GRANTED :
                granted[PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE] === PermissionsAndroid.RESULTS.GRANTED;
            return cam && read;
        } catch (err) {
            console.warn(err);
            return false;
        }
    };

    const pickAvatarImage = async () => {
        try {
            if (Platform.OS === 'android') {
                const ok = await requestAndroidPermissions();
                if (!ok) {
                    Alert.alert('Permission required', 'Please allow camera & storage access from settings.');
                    return;
                }
            }

            const options: ImageLibraryOptions = { mediaType: 'photo', selectionLimit: 1, quality: 0.8 };
            const res = await launchImageLibrary(options);

            if (res.didCancel) return;
            if (res.errorCode) {
                console.warn('ImagePicker error', res.errorMessage);
                Alert.alert('Error', res.errorMessage || 'Failed to pick image');
                return;
            }
            if (res.assets && res.assets.length > 0) {
                const asset = res.assets[0];
                const uri = asset.uri ?? null;
                setAvatarUri(uri);
            }
        } catch (err) {
            console.warn('pickAvatarImage error', err);
            Alert.alert('Error', 'Could not pick image');
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* TOP HEADER */}
                <View style={styles.headerRow}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Feather name="arrow-left" size={22} color={colors.white} />
                    </TouchableOpacity>

                    <Text style={styles.headerTitle}>Create Your Account</Text>

                    <View style={{ width: 24 }} />
                </View>

                <ScrollView
                    style={{ flex: 1 }}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* AVATAR WITH CAMERA ICON */}
                    <View style={styles.avatarWrapper}>
                        <View style={styles.avatarCircleOuter}>
                            <View style={styles.avatarCircleInner}>
                                {avatarUri ? (
                                    <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
                                ) : (
                                    <FontAwesome name="user" size={38} color="#ffffff" />
                                )}
                            </View>

                            <TouchableOpacity
                                activeOpacity={0.8}
                                style={styles.cameraBadge}
                                onPress={pickAvatarImage}
                            >
                                <Feather name="camera" size={18} color="#000000" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* FULL NAME */}
                    <Text style={styles.label}>Full Name</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            placeholder="e.g John Doe"
                            placeholderTextColor={colors.muted}
                            style={styles.input}
                            value={fullName}
                            onChangeText={setFullName}
                        />
                    </View>

                    {/* DATE OF BIRTH */}
                    <Text style={styles.label}>Date of birth</Text>
                    <TouchableOpacity
                        style={styles.inputWrapper}
                        onPress={() => setShowPicker(true)}
                        activeOpacity={0.7}
                    >
                        <Text
                            style={[
                                styles.input,
                                {
                                    color: formattedDate ? colors.white : colors.muted,
                                },
                            ]}
                        >
                            {formattedDate || 'DD/MM/YYYY'}
                        </Text>
                        <View style={styles.rightIconBox}>
                            <Feather
                                name="calendar"
                                size={20}
                                color={colors.muted}
                            />
                        </View>
                    </TouchableOpacity>

                    {showPicker && (
                        <DateTimePicker
                            value={dob}
                            mode="date"
                            display="calendar"
                            maximumDate={new Date()}
                            onChange={onChangeDate}
                        />
                    )}

                    {/* GENDER */}
                    <Text style={styles.label}>Gender</Text>
                    <View style={styles.genderRow}>
                        <GenderOption
                            label="Male"
                            selected={gender === 'male'}
                            onPress={() => setGender('male')}
                        />
                        <GenderOption
                            label="Female"
                            selected={gender === 'female'}
                            onPress={() => setGender('female')}
                        />
                        <GenderOption
                            label="Other"
                            selected={gender === 'other'}
                            onPress={() => setGender('other')}
                        />
                    </View>

                    {/* PHONE NUMBER */}
                    <Text style={styles.label}>Phone Number</Text>
                    <View style={styles.phoneRow}>
                        {/* Country selector box */}
                        <TouchableOpacity
                            style={styles.countryBox}
                            onPress={() => setCountryModalVisible(true)}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.flag}>{selectedCountry.flag}</Text>
                            <Text style={styles.countryCode}>
                                +{selectedCountry.callingCode}
                            </Text>
                            <Feather
                                name="chevron-down"
                                size={16}
                                color={colors.muted}
                            />
                        </TouchableOpacity>

                        {/* Phone input */}
                        <View
                            style={[
                                styles.inputWrapper,
                                { flex: 1, marginBottom: 0 },
                            ]}
                        >
                            <TextInput
                                placeholder="e.g 9841234567"
                                placeholderTextColor={colors.muted}
                                keyboardType="phone-pad"
                                style={styles.input}
                                value={phone}
                                onChangeText={setPhone}
                            />
                        </View>
                    </View>

                    {/* EMAIL */}
                    <Text style={styles.label}>Email</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            placeholder="e.g example@gmail.com"
                            placeholderTextColor={colors.muted}
                            keyboardType="email-address"
                            style={styles.input}
                            value={email}
                            onChangeText={setEmail}
                        />
                    </View>

                    {/* PASSWORD */}
                    <Text style={styles.label}>Password</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            placeholder="password"
                            placeholderTextColor={colors.muted}
                            secureTextEntry={!showPassword}
                            style={[styles.input, { paddingRight: 40 }]}
                            value={password}
                            onChangeText={setPassword}
                        />
                        <TouchableOpacity
                            style={styles.rightIconBox}
                            onPress={() => setShowPassword(prev => !prev)}
                        >
                            {showPassword ? (
                                <Feather
                                    name="eye-off"
                                    size={20}
                                    color={colors.muted}
                                />
                            ) : (
                                <Feather
                                    name="eye"
                                    size={20}
                                    color={colors.muted}
                                />
                            )}
                        </TouchableOpacity>
                    </View>

                    {/* CONFIRM PASSWORD */}
                    <Text style={styles.label}>Confirm password</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            placeholder="confirm password"
                            placeholderTextColor={colors.muted}
                            secureTextEntry={!showConfirmPassword}
                            style={[styles.input, { paddingRight: 40 }]}
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                        />
                        <TouchableOpacity
                            style={styles.rightIconBox}
                            onPress={() => setShowConfirmPassword(prev => !prev)}
                        >
                            {showConfirmPassword ? (
                                <Feather
                                    name="eye-off"
                                    size={20}
                                    color={colors.muted}
                                />
                            ) : (
                                <Feather
                                    name="eye"
                                    size={20}
                                    color={colors.muted}
                                />
                            )}
                        </TouchableOpacity>
                    </View>

                    {/* TERMS CHECKBOX */}
                    <View style={styles.termsRow}>
                        <TouchableOpacity
                            style={styles.checkbox}
                            onPress={() => setAgree(prev => !prev)}
                        >
                            {agree ? <View style={styles.checkboxInner} /> : null}
                        </TouchableOpacity>
                        <Text style={styles.termsText}>
                            By signing up you are agree to{' '}
                            <Text style={styles.linkText}>
                                Terms and condition.
                            </Text>
                        </Text>
                    </View>

                    {/* SIGN UP BUTTON */}
                    <PrimaryButton
                        title={loading ? "Signing up..." : "Sign Up"}
                        onPress={onSignUpPress}
                        style={{ marginTop: 18 }}
                        disabled={loading}
                    />

                    {/* BOTTOM LOGIN TEXT */}
                    <TouchableOpacity style={styles.bottomLogin}>
                        <Text style={styles.bottomLoginText}>
                            Already have an account?{' '}
                            <Text
                                style={styles.loginLink}
                                onPress={() => navigation.navigate('Login')}
                            >
                                Login
                            </Text>
                        </Text>
                    </TouchableOpacity>
                </ScrollView>

                {/* COUNTRY PICKER MODAL */}
                <Modal
                    visible={countryModalVisible}
                    transparent
                    animationType="slide"
                    onRequestClose={() => setCountryModalVisible(false)}
                >
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>Select country</Text>
                            <FlatList
                                data={COUNTRY_DATA}
                                keyExtractor={item => item.code}
                                showsVerticalScrollIndicator={false}
                                renderItem={({ item }) => (
                                    <Pressable
                                        style={styles.countryRowItem}
                                        onPress={() => onSelectCountry(item)}
                                    >
                                        <Text style={styles.countryRowFlag}>
                                            {item.flag}
                                        </Text>
                                        <Text style={styles.countryRowName}>
                                            {item.name}
                                        </Text>
                                        <Text style={styles.countryRowCode}>
                                            +{item.callingCode}
                                        </Text>
                                    </Pressable>
                                )}
                            />
                        </View>
                    </View>
                </Modal>
            </View>
        </SafeAreaView>
    );
};

interface GenderOptionProps {
    label: string;
    selected: boolean;
    onPress: () => void;
}

const GenderOption: React.FC<GenderOptionProps> = ({
    label,
    selected,
    onPress,
}) => (
    <TouchableOpacity style={styles.genderOption} onPress={onPress}>
        <View
            style={[styles.genderCircle, selected && styles.genderCircleActive]}
        />
        <Text
            style={[
                styles.genderLabel,
                selected && { color: colors.white, fontWeight: '600' },
            ]}
        >
            {label}
        </Text>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },

    // Header
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 8,
    },
    headerTitle: {
        flex: 1,
        textAlign: 'center',
        color: colors.white,
        fontSize: 18,
        fontWeight: '600',
    },

    // Scroll content
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 30,
    },

    // Avatar area
    avatarWrapper: {
        alignItems: 'center',
        marginTop: 16,
        marginBottom: 24,
    },
    avatarCircleOuter: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: '#131d35',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    avatarCircleInner: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#3a4a73',
        alignItems: 'center',
        justifyContent: 'center',
    },
    cameraBadge: {
        position: 'absolute',
        bottom: -2,
        right: -2,
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.background,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.25,
        shadowRadius: 2,
    },
    avatarImage: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },

    // Labels
    label: {
        color: colors.text,
        fontSize: 13,
        marginBottom: 6,
    },

    // Generic input wrapper
    inputWrapper: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        marginBottom: 14,
        paddingHorizontal: 12,
        justifyContent: 'center',
    },
    input: {
        paddingVertical: 10,
        color: colors.white,
        fontSize: 14,
    },

    // Right icon (calendar / eye)
    rightIconBox: {
        position: 'absolute',
        right: 10,
        height: 40,
        width: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },

    // Gender row
    genderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    genderOption: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    genderCircle: {
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: colors.muted,
        marginRight: 6,
    },
    genderCircleActive: {
        borderColor: colors.primary,
        backgroundColor: colors.primary,
    },
    genderLabel: {
        color: colors.text,
        fontSize: 13,
    },

    // Phone row
    phoneRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 14,
    },
    countryBox: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 7,
        marginRight: 8,
        width: 100,
        justifyContent: 'space-between',
    },
    flag: {
        fontSize: 18,
        marginRight: 4,
    },
    countryCode: {
        color: colors.text,
        fontSize: 13,
    },

    // Terms
    termsRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginTop: 4,
    },
    checkbox: {
        width: 18,
        height: 18,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: colors.border,
        marginRight: 8,
        marginTop: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxInner: {
        width: 11,
        height: 11,
        borderRadius: 2,
        backgroundColor: colors.primary,
    },
    termsText: {
        flex: 1,
        color: colors.muted,
        fontSize: 11,
        lineHeight: 16,
    },
    linkText: {
        color: colors.primary,
    },

    // Bottom login text
    bottomLogin: {
        alignItems: 'center',
        marginTop: 16,
    },
    bottomLoginText: {
        color: colors.text,
        fontSize: 12,
    },
    loginLink: {
        color: colors.primary,
        fontWeight: '600',
    },

    // Country modal
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        maxHeight: '60%',
        backgroundColor: colors.card,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 24,
    },
    modalTitle: {
        color: colors.white,
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 10,
        textAlign: 'center',
    },
    countryRowItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
    },
    countryRowFlag: {
        fontSize: 20,
        marginRight: 10,
    },
    countryRowName: {
        flex: 1,
        color: colors.text,
        fontSize: 14,
    },
    countryRowCode: {
        color: colors.text,
        fontSize: 13,
    },
});

export default SignUpScreen;
