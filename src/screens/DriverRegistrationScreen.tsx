// DriverRegistrationScreen.tsx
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
    Platform,
    Image,
    Alert,
    PermissionsAndroid,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import Feather from 'react-native-vector-icons/Feather';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';
import { launchImageLibrary, Asset, ImageLibraryOptions } from 'react-native-image-picker';
import { driverRegistration } from '../api';
import AsyncStorage from '@react-native-async-storage/async-storage';

type CountryItem = { code: string; name: string; flag: string; callingCode: string };

const COUNTRY_DATA: CountryItem[] = [
    { code: 'NP', name: 'Nepal', flag: '🇳🇵', callingCode: '977' },

];

const VEHICLE_TYPES = ['Car', 'Bike', 'Scooter', 'Taxi'];

const DriverRegistrationScreen: React.FC<any> = ({ navigation }) => {
    // step (1..6)
    const [step, setStep] = useState<number>(1);
    const [loading, setLoading] = useState(false);

    /* ---------- Step 1 form states ---------- */
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [memberId, setMemberId] = useState('');
    const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');

    // DOB
    const [dob, setDob] = useState<Date>(new Date(2000, 0, 1));
    const [showDobPicker, setShowDobPicker] = useState(false);
    const [formattedDob, setFormattedDob] = useState('');

    // YOM
    const [yom, setYom] = useState<Date | null>(null);
    const [showYomPicker, setShowYomPicker] = useState(false);
    const [formattedYom, setFormattedYom] = useState('');

    // vehicle selection
    const [vehicleTypeModalVisible, setVehicleTypeModalVisible] = useState(false);
    const [vehicleType, setVehicleType] = useState('');
    const [vehicleMake, setVehicleMake] = useState('');
    const [vehicleModel, setVehicleModel] = useState('');
    const [color, setColor] = useState('');
    const [seats, setSeats] = useState('');
    const [licensePlate, setLicensePlate] = useState('');

    // country picker
    const [selectedCountry, setSelectedCountry] = useState<CountryItem>(COUNTRY_DATA[0]);
    const [countryModalVisible, setCountryModalVisible] = useState(false);

    /* ---------- Step 2 documents (driving license) ---------- */
    const [frontImageUri, setFrontImageUri] = useState<string | null>(null);
    const [backImageUri, setBackImageUri] = useState<string | null>(null);

    /* ---------- Step 3 document (vehicle registration) ---------- */
    const [vehicleRegUri, setVehicleRegUri] = useState<string | null>(null);

    /* ---------- Step 4 document (insurance) ---------- */
    const [insuranceUri, setInsuranceUri] = useState<string | null>(null);

    /* ---------- Step 5 documents (national ID) ---------- */
    const [idFrontUri, setIdFrontUri] = useState<string | null>(null);
    const [idBackUri, setIdBackUri] = useState<string | null>(null);

    /* ---------- Step 6 documents (vehicle photos with number plate) ---------- */
    const [vehiclePhotoFrontUri, setVehiclePhotoFrontUri] = useState<string | null>(null);
    const [vehiclePhotoBackUri, setVehiclePhotoBackUri] = useState<string | null>(null);

    /* ---------- utility handlers ---------- */
    const onChangeDob = (_e: any, selectedDate?: Date) => {
        setShowDobPicker(Platform.OS === 'ios');
        if (selectedDate) {
            setDob(selectedDate);
            const d = selectedDate;
            const day = d.getDate().toString().padStart(2, '0');
            const month = (d.getMonth() + 1).toString().padStart(2, '0');
            const year = d.getFullYear().toString();
            setFormattedDob(`${day}/${month}/${year}`);
        }
    };

    const onChangeYom = (_e: any, selectedDate?: Date) => {
        setShowYomPicker(Platform.OS === 'ios');
        if (selectedDate) {
            setYom(selectedDate);
            const year = selectedDate.getFullYear().toString();
            setFormattedYom(`01/01/${year}`);
        }
    };

    const handleVehicleSelect = (type: string) => {
        setVehicleType(type);
        setVehicleTypeModalVisible(false);
    };

    const handleCountrySelect = (c: CountryItem) => {
        setSelectedCountry(c);
        setCountryModalVisible(false);
    };

    /* ---------- image picker helpers (Android runtime handling) ---------- */
    const requestAndroidPermissions = async () => {
        try {
            const permissions = [PermissionsAndroid.PERMISSIONS.CAMERA];
            const apiLevel = typeof Platform.Version === 'string' ? parseInt(Platform.Version, 10) : (Platform.Version as number);
            if (apiLevel >= 33) {
                permissions.push(PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES);
            } else {
                permissions.push(PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE);
            }
            const granted = await PermissionsAndroid.requestMultiple(permissions);
            const cam = granted[PermissionsAndroid.PERMISSIONS.CAMERA] === PermissionsAndroid.RESULTS.GRANTED;
            const read = apiLevel >= 33
                ? granted[PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES] === PermissionsAndroid.RESULTS.GRANTED
                : granted[PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE] === PermissionsAndroid.RESULTS.GRANTED;
            return cam && read;
        } catch (err) {
            console.warn(err);
            return false;
        }
    };

    const pickImage = async (
        side:
            | 'front'
            | 'back'
            | 'vehicleReg'
            | 'insurance'
            | 'idFront'
            | 'idBack'
            | 'vehiclePhotoFront'
            | 'vehiclePhotoBack',
    ) => {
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
                const asset: Asset = res.assets[0];
                const uri = asset.uri ?? null;
                if (side === 'front') setFrontImageUri(uri);
                else if (side === 'back') setBackImageUri(uri);
                else if (side === 'vehicleReg') setVehicleRegUri(uri);
                else if (side === 'insurance') setInsuranceUri(uri);
                else if (side === 'idFront') setIdFrontUri(uri);
                else if (side === 'idBack') setIdBackUri(uri);
                else if (side === 'vehiclePhotoFront') setVehiclePhotoFrontUri(uri);
                else setVehiclePhotoBackUri(uri);
            }
        } catch (err) {
            console.warn('pickImage error', err);
            Alert.alert('Error', 'Could not pick image');
        }
    };

    /* ---------- navigation between steps (UI-only) ---------- */
    const goToDocumentStep = () => {
        // Validation for Step 1 - Personal Information
        if (!fullName.trim()) {
            Alert.alert('Validation Error', 'Please enter your full name');
            return;
        }
        if (!phone.trim()) {
            Alert.alert('Validation Error', 'Please enter your phone number');
            return;
        }
        if (!email.trim()) {
            Alert.alert('Validation Error', 'Please enter your email address');
            return;
        }
        if (!email.includes('@') || !email.includes('.')) {
            Alert.alert('Validation Error', 'Please enter a valid email address');
            return;
        }
        if (!memberId.trim()) {
            Alert.alert('Validation Error', 'Please enter your member ID');
            return;
        }
        if (!formattedDob) {
            Alert.alert('Validation Error', 'Please select your date of birth');
            return;
        }
        if (!vehicleType) {
            Alert.alert('Validation Error', 'Please select your vehicle type');
            return;
        }
        if (!vehicleMake.trim()) {
            Alert.alert('Validation Error', 'Please enter vehicle make');
            return;
        }
        if (!vehicleModel.trim()) {
            Alert.alert('Validation Error', 'Please enter vehicle model');
            return;
        }
        if (!color.trim()) {
            Alert.alert('Validation Error', 'Please enter vehicle color');
            return;
        }
        if (!seats.trim()) {
            Alert.alert('Validation Error', 'Please enter number of seats');
            return;
        }
        if (!licensePlate.trim()) {
            Alert.alert('Validation Error', 'Please enter license plate number');
            return;
        }
        if (!formattedYom) {
            Alert.alert('Validation Error', 'Please select year of manufacture');
            return;
        }
        setStep(2);
    };
    const handleSubmitDocuments = () => {
        // Validation for Step 2 - Driving License
        if (!frontImageUri || !backImageUri) {
            Alert.alert('Validation Error', 'Please upload both front and back images of your driving license');
            return;
        }
        setStep(3);
    }; // after driving license -> vehicle reg
    const handleSubmitVehicleReg = () => {
        // Validation for Step 3 - Vehicle Registration
        if (!vehicleRegUri) {
            Alert.alert('Validation Error', 'Please upload your vehicle registration certificate');
            return;
        }
        setStep(4);
    }; // after vehicle reg -> insurance
    const handleSubmitInsurance = () => {
        // Validation for Step 4 - Insurance
        if (!insuranceUri) {
            Alert.alert('Validation Error', 'Please upload your vehicle insurance certificate');
            return;
        }
        setStep(5);
    }; // after insurance -> ID
    const handleSubmitID = () => {
        // Validation for Step 5 - National ID
        if (!idFrontUri || !idBackUri) {
            Alert.alert('Validation Error', 'Please upload both front and back images of your citizenship certificate');
            return;
        }
        setStep(6);
    }; // after ID -> vehicle photos
    const handleSubmitVehiclePhotos = async () => {
        // Final validation for Step 6 - Vehicle Photos
        if (!vehiclePhotoFrontUri || !vehiclePhotoBackUri) {
            Alert.alert('Validation Error', 'Please upload photos of both sides of your vehicle with number plate visible');
            return;
        }

        // Additional validation for all required fields (double-check)
        if (!fullName.trim() || !phone.trim() || !email.trim() || !memberId.trim() || !formattedDob || !vehicleType ||
            !vehicleMake.trim() || !vehicleModel.trim() || !color.trim() || !seats.trim() || !licensePlate.trim() || !formattedYom) {
            Alert.alert('Validation Error', 'Some required information is missing. Please go back and complete all steps.');
            return;
        }

        if (!frontImageUri || !backImageUri || !vehicleRegUri || !insuranceUri || !idFrontUri || !idBackUri) {
            Alert.alert('Validation Error', 'Some required documents are missing. Please go back and upload all documents.');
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

            const userId = userData.id || userData.user_id || userData.ID;
            console.log('Extracted user ID:', userId);

            if (!userId) {
                Alert.alert('Error', 'User ID not found. Please login again.');
                return;
            }

            // Format date of birth for API (YYYY-MM-DD)
            const dobForApi = dob.getFullYear() + '-' +
                String(dob.getMonth() + 1).padStart(2, '0') + '-' +
                String(dob.getDate()).padStart(2, '0');

            // Format phone number with country code
            const fullPhoneNumber = `+${selectedCountry.callingCode}${phone.trim()}`;

            const requestData = {
                user_id: parseInt(userId),
                full_name: fullName.trim(),
                date_of_birth: dobForApi,
                gender: gender === 'male' ? 'Male' : gender === 'female' ? 'Female' : 'Other',
                phone_number: fullPhoneNumber,
                email: email.trim(),
                vehicle_type: vehicleType.toLowerCase(),
                make: vehicleMake.trim(),
                model: vehicleModel.trim(),
                year_of_manufacture: yom ? yom.getFullYear().toString() : formattedYom.split('/')[2],
                // Temporarily comment out file uploads to test if the issue is with files
                // driving_license_back: backImageUri,
                // vehicle_registration_front: vehicleRegUri,
                // insurance_certificate: insuranceUri,
                // citizenship_front: idFrontUri,
                // citizenship_back: idBackUri,
                // number_plate_front: vehiclePhotoFrontUri,
                // number_plate_back: vehiclePhotoBackUri,
            };

            console.log('Sending driver registration request with data:', requestData);

            const response = await driverRegistration(requestData);

            if (response.success) {
                console.log('Driver registration response:', response);
                // Navigate to success screen
                navigation.navigate('RegistrationSuccess', {
                    title: 'Your driver registration has been submitted and is under review',
                });
            } else {
                Alert.alert('Failed', response.message || 'Failed to register. Please try again.');
            }
        } catch (error) {
            console.error('Driver registration error:', error);
            Alert.alert('Error', 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    /* ---------- UI ---------- */
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* Header */}
                <View style={styles.headerRow}>
                    <TouchableOpacity onPress={() => (step === 1 ? navigation.goBack() : setStep(step - 1))}>
                        <Feather name="arrow-left" size={22} color={colors.white} />
                    </TouchableOpacity>

                    <View style={{ flex: 1, alignItems: 'center' }}>
                        <Text style={styles.headerTitle}>Driver Registration</Text>
                        <Text style={styles.headerSubtitle}>Step {step} of 6</Text>
                    </View>

                    <View style={{ width: 24 }} />
                </View>

                {/* STEP 1: FORM */}
                {step === 1 && (
                    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                        <Text style={styles.label}>Full Name</Text>
                        <View style={styles.inputWrapper}>
                            <TextInput placeholder="John Doe" placeholderTextColor={colors.muted} style={styles.input} value={fullName} onChangeText={setFullName} />
                        </View>

                        <Text style={styles.label}>Phone Number</Text>
                        <View style={styles.phoneRow}>
                            <TouchableOpacity style={styles.countryBox} onPress={() => setCountryModalVisible(true)}>
                                <Text style={styles.flag}>{selectedCountry.flag}</Text>
                                <Text style={styles.countryCode}>+{selectedCountry.callingCode}</Text>
                                <Feather name="chevron-down" size={16} color={colors.muted} />
                            </TouchableOpacity>

                            <View style={[styles.inputWrapper, { flex: 1, marginBottom: 0 }]}>
                                <TextInput placeholder="9800000000" placeholderTextColor={colors.muted} keyboardType="phone-pad" style={styles.input} value={phone} onChangeText={setPhone} />
                            </View>
                        </View>

                        <Text style={styles.label}>Email</Text>
                        <View style={styles.inputWrapper}>
                            <TextInput placeholder="abc@gmail.com" placeholderTextColor={colors.muted} keyboardType="email-address" style={styles.input} value={email} onChangeText={setEmail} />
                        </View>

                        <Text style={styles.label}>Member ID</Text>
                        <View style={styles.inputWrapper}>
                            <TextInput placeholder="123-456-789" placeholderTextColor={colors.muted} style={styles.input} value={memberId} onChangeText={setMemberId} />
                        </View>

                        <Text style={styles.label}>Gender</Text>
                        <View style={styles.genderRow}>
                            <GenderOption label="Male" selected={gender === 'male'} onPress={() => setGender('male')} />
                            <GenderOption label="Female" selected={gender === 'female'} onPress={() => setGender('female')} />
                            <GenderOption label="Other" selected={gender === 'other'} onPress={() => setGender('other')} />
                        </View>

                        <Text style={styles.label}>Date of birth</Text>
                        <TouchableOpacity style={styles.inputWrapper} onPress={() => setShowDobPicker(true)} activeOpacity={0.8}>
                            <Text style={[styles.input, { color: formattedDob ? colors.white : colors.muted }]}>{formattedDob || '01/01/2000'}</Text>
                            <View style={styles.rightIconBox}><Feather name="calendar" size={20} color={colors.muted} /></View>
                        </TouchableOpacity>
                        {showDobPicker && <DateTimePicker value={dob} mode="date" display="calendar" maximumDate={new Date()} onChange={onChangeDob} />}

                        <Text style={styles.label}>Vehicle Type</Text>
                        <TouchableOpacity style={styles.inputWrapper} activeOpacity={0.8} onPress={() => setVehicleTypeModalVisible(true)}>
                            <Text style={[styles.input, { color: vehicleType ? colors.white : colors.muted }]}>{vehicleType || 'Select Type'}</Text>
                            <View style={styles.rightIconBox}><Feather name="chevron-down" size={18} color={colors.muted} /></View>
                        </TouchableOpacity>

                        <Text style={styles.label}>Vehicle Make</Text>
                        <View style={styles.inputWrapper}><TextInput placeholder="e.g Toyota" placeholderTextColor={colors.muted} style={styles.input} value={vehicleMake} onChangeText={setVehicleMake} /></View>

                        <Text style={styles.label}>Vehicle Model</Text>
                        <View style={styles.inputWrapper}><TextInput placeholder="e.g Pulsar 150" placeholderTextColor={colors.muted} style={styles.input} value={vehicleModel} onChangeText={setVehicleModel} /></View>

                        <Text style={styles.label}>Year of Manufacture</Text>
                        <TouchableOpacity style={styles.inputWrapper} onPress={() => setShowYomPicker(true)} activeOpacity={0.8}>
                            <Text style={[styles.input, { color: formattedYom ? colors.white : colors.muted }]}>{formattedYom || 'dd/mm/yyyy'}</Text>
                            <View style={styles.rightIconBox}><Feather name="calendar" size={20} color={colors.muted} /></View>
                        </TouchableOpacity>
                        {showYomPicker && <DateTimePicker value={yom || new Date()} mode="date" display="spinner" maximumDate={new Date()} onChange={onChangeYom} />}

                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <View style={{ flex: 1, marginRight: 8 }}>
                                <Text style={styles.label}>Color</Text>
                                <View style={styles.inputWrapper}><TextInput placeholder="e.g White" placeholderTextColor={colors.muted} style={styles.input} value={color} onChangeText={setColor} /></View>
                            </View>

                            <View style={{ width: 100 }}>
                                <Text style={styles.label}>Number of Seats</Text>
                                <View style={styles.inputWrapper}><TextInput placeholder="e.g 4" placeholderTextColor={colors.muted} style={styles.input} keyboardType="numeric" value={seats} onChangeText={setSeats} /></View>
                            </View>
                        </View>

                        <Text style={styles.label}>License Plate Number</Text>
                        <View style={styles.inputWrapper}><TextInput placeholder="e.g BA-2-PA-1234" placeholderTextColor={colors.muted} style={styles.input} value={licensePlate} onChangeText={setLicensePlate} /></View>

                        <View style={{ marginTop: 8 }}>
                            <PrimaryButton title="Next Step" onPress={goToDocumentStep} />
                        </View>

                        <View style={{ height: 30 }} />
                    </ScrollView>
                )}

                {/* STEP 2: DRIVING LICENSE UPLOAD */}
                {step === 2 && (
                    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                        <Text style={styles.uploadTitle}>Upload your Driving License</Text>

                        <View style={styles.uploadCard}>
                            {!frontImageUri ? (
                                <TouchableOpacity style={styles.uploadPlaceholder} onPress={() => pickImage('front')} activeOpacity={0.8}>
                                    <Feather name="upload" size={18} color={colors.muted} />
                                    <Text style={styles.uploadBtnText}>Front</Text>
                                </TouchableOpacity>
                            ) : (
                                <Image source={{ uri: frontImageUri }} style={styles.previewImage} resizeMode="contain" />
                            )}
                        </View>

                        <View style={{ height: 12 }} />

                        <View style={styles.uploadCard}>
                            {!backImageUri ? (
                                <TouchableOpacity style={styles.uploadPlaceholder} onPress={() => pickImage('back')} activeOpacity={0.8}>
                                    <Feather name="upload" size={18} color={colors.muted} />
                                    <Text style={styles.uploadBtnText}>Back</Text>
                                </TouchableOpacity>
                            ) : (
                                <Image source={{ uri: backImageUri }} style={styles.previewImage} resizeMode="contain" />
                            )}
                        </View>

                        <Text style={styles.hintText}>Upload a valid, non-expired driver's license that matches your name and vehicle.</Text>

                        {(frontImageUri || backImageUri) && (
                            <View style={{ marginTop: 12 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                    <TouchableOpacity style={[styles.actionBtn, { flex: 1, marginRight: 8 }]} onPress={() => {
                                        if (frontImageUri && backImageUri) {
                                            Alert.alert('Re-upload', 'Which side do you want to re-upload?', [
                                                { text: 'Front', onPress: () => pickImage('front') },
                                                { text: 'Back', onPress: () => pickImage('back') },
                                                { text: 'Cancel', style: 'cancel' },
                                            ]);
                                        } else if (frontImageUri) pickImage('front');
                                        else if (backImageUri) pickImage('back');
                                        else pickImage('front');
                                    }}>
                                        <Text style={styles.actionBtnText}>Re-upload</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={[styles.actionBtnPrimary, { flex: 1 }]} onPress={handleSubmitDocuments}>
                                        <Text style={styles.actionBtnPrimaryText}>Submit</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}

                        <View style={{ height: 40 }} />
                    </ScrollView>
                )}

                {/* STEP 3: VEHICLE REGISTRATION UPLOAD */}
                {step === 3 && (
                    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                        <Text style={styles.uploadTitle}>Upload your Vehicle Registration Certificate</Text>

                        <View style={styles.uploadCard}>
                            {!vehicleRegUri ? (
                                <TouchableOpacity style={styles.uploadPlaceholder} onPress={() => pickImage('vehicleReg')} activeOpacity={0.8}>
                                    <Feather name="upload" size={18} color={colors.muted} />
                                    <Text style={styles.uploadBtnText}>Upload</Text>
                                </TouchableOpacity>
                            ) : (
                                <Image source={{ uri: vehicleRegUri }} style={styles.previewImage} resizeMode="contain" />
                            )}
                        </View>

                        <Text style={[styles.hintText, { marginTop: 12 }]}>
                            This document proves that your vehicle is legally registered and road-ready.
                        </Text>

                        {vehicleRegUri && (
                            <View style={{ marginTop: 12 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                    <TouchableOpacity style={[styles.actionBtn, { flex: 1, marginRight: 8 }]} onPress={() => pickImage('vehicleReg')}>
                                        <Text style={styles.actionBtnText}>Re-upload</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={[styles.actionBtnPrimary, { flex: 1 }]} onPress={handleSubmitVehicleReg}>
                                        <Text style={styles.actionBtnPrimaryText}>Submit</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}

                        <View style={{ height: 40 }} />
                    </ScrollView>
                )}

                {/* STEP 4: INSURANCE UPLOAD */}
                {step === 4 && (
                    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                        <Text style={styles.uploadTitle}>Upload your Vehicle Insurance</Text>

                        <View style={styles.uploadCard}>
                            {!insuranceUri ? (
                                <TouchableOpacity style={styles.uploadPlaceholder} onPress={() => pickImage('insurance')} activeOpacity={0.8}>
                                    <Feather name="upload" size={18} color={colors.muted} />
                                    <Text style={styles.uploadBtnText}>Upload</Text>
                                </TouchableOpacity>
                            ) : (
                                <Image source={{ uri: insuranceUri }} style={styles.previewImage} resizeMode="contain" />
                            )}
                        </View>

                        <Text style={[styles.hintText, { marginTop: 12 }]}>
                            We require a valid insurance certificate for your vehicle to ensure rider and driver safety.
                        </Text>

                        {insuranceUri && (
                            <View style={{ marginTop: 12 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                    <TouchableOpacity style={[styles.actionBtn, { flex: 1, marginRight: 8 }]} onPress={() => pickImage('insurance')}>
                                        <Text style={styles.actionBtnText}>Re-upload</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={[styles.actionBtnPrimary, { flex: 1 }]} onPress={handleSubmitInsurance}>
                                        <Text style={styles.actionBtnPrimaryText}>Submit</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}

                        <View style={{ height: 40 }} />
                    </ScrollView>
                )}

                {/* STEP 5: NATIONAL ID / CITIZENSHIP UPLOAD */}
                {step === 5 && (
                    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                        <Text style={styles.uploadTitle}>Upload a photo of your National Identity Card or Citizenship</Text>

                        {/* ID Front */}
                        <View style={styles.uploadCard}>
                            {!idFrontUri ? (
                                <TouchableOpacity style={styles.uploadPlaceholder} onPress={() => pickImage('idFront')} activeOpacity={0.8}>
                                    <Feather name="upload" size={18} color={colors.muted} />
                                    <Text style={styles.uploadBtnText}>Front</Text>
                                </TouchableOpacity>
                            ) : (
                                <Image source={{ uri: idFrontUri }} style={styles.previewImage} resizeMode="contain" />
                            )}
                        </View>

                        <View style={{ height: 12 }} />

                        {/* ID Back */}
                        <View style={styles.uploadCard}>
                            {!idBackUri ? (
                                <TouchableOpacity style={styles.uploadPlaceholder} onPress={() => pickImage('idBack')} activeOpacity={0.8}>
                                    <Feather name="upload" size={18} color={colors.muted} />
                                    <Text style={styles.uploadBtnText}>Back</Text>
                                </TouchableOpacity>
                            ) : (
                                <Image source={{ uri: idBackUri }} style={styles.previewImage} resizeMode="contain" />
                            )}
                        </View>

                        <Text style={[styles.hintText, { marginTop: 12 }]}>
                            We use this to verify your identity. It must match the name on your license. Please click a clear photo and avoid using flash.
                        </Text>

                        {(idFrontUri || idBackUri) && (
                            <View style={{ marginTop: 12 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                    <TouchableOpacity style={[styles.actionBtn, { flex: 1, marginRight: 8 }]} onPress={() => {
                                        if (idFrontUri && idBackUri) {
                                            Alert.alert('Re-upload', 'Which side do you want to re-upload?', [
                                                { text: 'Front', onPress: () => pickImage('idFront') },
                                                { text: 'Back', onPress: () => pickImage('idBack') },
                                                { text: 'Cancel', style: 'cancel' },
                                            ]);
                                        } else if (idFrontUri) pickImage('idFront');
                                        else if (idBackUri) pickImage('idBack');
                                        else pickImage('idFront');
                                    }}>
                                        <Text style={styles.actionBtnText}>Re-upload</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={[styles.actionBtnPrimary, { flex: 1 }]} onPress={handleSubmitID}>
                                        <Text style={styles.actionBtnPrimaryText}>Submit</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}

                        <View style={{ height: 40 }} />
                    </ScrollView>
                )}

                {/* STEP 6: VEHICLE PHOTOS (number plate) */}
                {step === 6 && (
                    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                        <Text style={styles.uploadTitle}>Upload a photo of your vehicle with number plate</Text>

                        {/* Vehicle photo front */}
                        <View style={styles.uploadCard}>
                            {!vehiclePhotoFrontUri ? (
                                <TouchableOpacity style={styles.uploadPlaceholder} onPress={() => pickImage('vehiclePhotoFront')} activeOpacity={0.8}>
                                    <Feather name="upload" size={18} color={colors.muted} />
                                    <Text style={styles.uploadBtnText}>Front</Text>
                                </TouchableOpacity>
                            ) : (
                                <Image source={{ uri: vehiclePhotoFrontUri }} style={styles.previewImage} resizeMode="cover" />
                            )}
                        </View>

                        <View style={{ height: 12 }} />

                        {/* Vehicle photo back */}
                        <View style={styles.uploadCard}>
                            {!vehiclePhotoBackUri ? (
                                <TouchableOpacity style={styles.uploadPlaceholder} onPress={() => pickImage('vehiclePhotoBack')} activeOpacity={0.8}>
                                    <Feather name="upload" size={18} color={colors.muted} />
                                    <Text style={styles.uploadBtnText}>Back</Text>
                                </TouchableOpacity>
                            ) : (
                                <Image source={{ uri: vehiclePhotoBackUri }} style={styles.previewImage} resizeMode="cover" />
                            )}
                        </View>

                        <Text style={[styles.hintText, { marginTop: 12 }]}>
                            We use this to verify your identity. It must match the name on your license. Please click a clear photo and avoid using flash.
                        </Text>

                        {(vehiclePhotoFrontUri || vehiclePhotoBackUri) && (
                            <View style={{ marginTop: 12 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                    <TouchableOpacity style={[styles.actionBtn, { flex: 1, marginRight: 8 }]} onPress={() => {
                                        if (vehiclePhotoFrontUri && vehiclePhotoBackUri) {
                                            Alert.alert('Re-upload', 'Which side do you want to re-upload?', [
                                                { text: 'Front', onPress: () => pickImage('vehiclePhotoFront') },
                                                { text: 'Back', onPress: () => pickImage('vehiclePhotoBack') },
                                                { text: 'Cancel', style: 'cancel' },
                                            ]);
                                        } else if (vehiclePhotoFrontUri) pickImage('vehiclePhotoFront');
                                        else if (vehiclePhotoBackUri) pickImage('vehiclePhotoBack');
                                        else pickImage('vehiclePhotoFront');
                                    }}>
                                        <Text style={styles.actionBtnText}>Re-upload</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={[styles.actionBtnPrimary, { flex: 1 }]} onPress={handleSubmitVehiclePhotos} disabled={loading}>
                                        <Text style={styles.actionBtnPrimaryText}>
                                            {loading ? 'Submitting...' : 'Submit'}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}

                        <View style={{ height: 40 }} />
                    </ScrollView>
                )}

                {/* Country Modal */}
                <Modal visible={countryModalVisible} transparent animationType="slide" onRequestClose={() => setCountryModalVisible(false)}>
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>Select country</Text>
                            <FlatList data={COUNTRY_DATA} keyExtractor={(i) => i.code} showsVerticalScrollIndicator={false}
                                renderItem={({ item }) => (
                                    <Pressable style={styles.countryRowItem} onPress={() => handleCountrySelect(item)}>
                                        <Text style={styles.countryRowFlag}>{item.flag}</Text>
                                        <Text style={styles.countryRowName}>{item.name}</Text>
                                        <Text style={styles.countryRowCode}>+{item.callingCode}</Text>
                                    </Pressable>
                                )} />
                        </View>
                    </View>
                </Modal>

                {/* Vehicle Modal */}
                <Modal visible={vehicleTypeModalVisible} transparent animationType="slide" onRequestClose={() => setVehicleTypeModalVisible(false)}>
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>Select Vehicle Type</Text>
                            <FlatList data={VEHICLE_TYPES} keyExtractor={(i) => i} showsVerticalScrollIndicator={false}
                                renderItem={({ item }) => (
                                    <Pressable style={styles.vehicleRowItem} onPress={() => handleVehicleSelect(item)}>
                                        <Text style={styles.vehicleRowName}>{item}</Text>
                                        <View style={[styles.vehicleSelectCircle, vehicleType === item && styles.vehicleSelectCircleActive]}>
                                            {vehicleType === item && <View style={styles.vehicleSelectDot} />}
                                        </View>
                                    </Pressable>
                                )} />
                        </View>
                    </View>
                </Modal>
            </View>
        </SafeAreaView>
    );
};

/* ---------- small helper components ---------- */
const GenderOption: React.FC<{ label: string; selected: boolean; onPress: () => void }> = ({ label, selected, onPress }) => (
    <TouchableOpacity style={styles.genderOption} onPress={onPress}>
        <View style={[styles.genderCircle, selected && styles.genderCircleActive]} />
        <Text style={[styles.genderLabel, selected && { color: colors.white, fontWeight: '600' }]}>{label}</Text>
    </TouchableOpacity>
);

/* ---------- styles ---------- */
const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    container: { flex: 1, backgroundColor: colors.background },

    headerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 8 },
    headerTitle: { color: colors.white, fontSize: 18, fontWeight: '600' },
    headerSubtitle: { color: colors.muted, fontSize: 12, marginTop: 4 },

    scrollContent: { paddingHorizontal: 20, paddingBottom: 30 },

    label: { color: colors.text, fontSize: 13, marginBottom: 6, marginTop: 6 },
    inputWrapper: { borderWidth: 1, borderColor: colors.border, borderRadius: 8, marginBottom: 14, paddingHorizontal: 12, justifyContent: 'center', height: 44 },
    input: { paddingVertical: 0, color: colors.white, fontSize: 14 },
    rightIconBox: { position: 'absolute', right: 10, height: 44, width: 36, alignItems: 'center', justifyContent: 'center' },

    genderRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    genderOption: { flexDirection: 'row', alignItems: 'center', marginRight: 8 },
    genderCircle: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: colors.muted, marginRight: 6 },
    genderCircleActive: { borderColor: colors.primary, backgroundColor: colors.primary },
    genderLabel: { color: colors.text, fontSize: 13 },

    phoneRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
    countryBox: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 7, marginRight: 8, width: 110, justifyContent: 'space-between' },
    flag: { fontSize: 18, marginRight: 4 },
    countryCode: { color: colors.text, fontSize: 13, marginLeft: 6, marginRight: 4 },

    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'flex-end' },
    modalContent: { maxHeight: '55%', backgroundColor: colors.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 },
    modalTitle: { color: colors.white, fontSize: 16, fontWeight: '600', marginBottom: 10, textAlign: 'center' },
    countryRowItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
    countryRowFlag: { fontSize: 20, marginRight: 10 },
    countryRowName: { flex: 1, color: colors.text, fontSize: 14 },
    countryRowCode: { color: colors.text, fontSize: 13 },

    vehicleRowItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderColor: '#222831' },
    vehicleRowName: { flex: 1, color: colors.text, fontSize: 15 },
    vehicleSelectCircle: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: colors.muted, alignItems: 'center', justifyContent: 'center' },
    vehicleSelectCircleActive: { borderColor: colors.primary },
    vehicleSelectDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary },

    /* upload */
    uploadTitle: { color: colors.white, fontSize: 14, marginBottom: 12, fontWeight: '600' },
    uploadCard: { borderWidth: 1, borderColor: '#23303f', borderStyle: 'dashed', borderRadius: 10, paddingVertical: 18, alignItems: 'center', backgroundColor: colors.card },
    uploadPlaceholder: { width: 140, height: 48, borderRadius: 24, borderWidth: 1, borderColor: '#2f4152', alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
    uploadBtnText: { color: colors.muted, marginLeft: 8 },
    hintText: { color: colors.muted, fontSize: 12, marginTop: 12, textAlign: 'center' },
    previewImage: { width: '100%', height: 220, borderRadius: 8 },

    actionBtn: { borderWidth: 1, borderColor: colors.border, borderRadius: 8, paddingVertical: 12, alignItems: 'center', justifyContent: 'center' },
    actionBtnText: { color: colors.text, fontSize: 14 },
    actionBtnPrimary: { borderRadius: 8, paddingVertical: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
    actionBtnPrimaryText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});

export default DriverRegistrationScreen;
