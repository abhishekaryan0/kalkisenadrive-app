import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/WelcomeScreen';
import SignUpScreen from '../screens/SignUpScreen';
import VerifyMethodScreen from '../screens/VerifyMethodScreen';
import OtpVerificationScreen from '../screens/OtpVerificationScreen';
import HomeScreen from '../screens/HomeScreen';

import NumberVerificationSuccessScreen from '../screens/NumberVerificationSuccessScreen';
import LoadingScreen from '../screens/LoadingScreen';
import AccountCreatedSuccessScreen from '../screens/AccountCreatedSuccessScreen';
import LoginScreen from '../screens/LoginScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import SetNewPasswordScreen from '../screens/SetNewPasswordScreen';
import PasswordChangedScreen from '../screens/PasswordChangedScreen';
import LoginOtpScreen from '../screens/LoginOtpScreen';
import DonateDoctorsScreen from '../screens/DonateDoctorsScreen';
import DonateDoctorsPaymentScreen from '../screens/DonateDoctorsPaymentScreen';
import DonateDoctorsPaymentMethodScreen from '../screens/DonateDoctorsPaymentMethodScreen';
import DonateQrScreen from '../screens/DonateQrScreen';
import DonateCardScreen from '../screens/DonateCardScreen';
import DonateBankScreen from '../screens/DonateBankScreen';
import PaymentSuccessScreen from '../screens/PaymentSuccessScreen';
import PaymentFailedScreen from '../screens/PaymentFailedScreen';
import PaymentWebViewScreen from '../screens/PaymentWebViewScreen';
import JoinKalkiSenaClinicScreen from '../screens/JoinKalkiSenaClinicScreen';
import JoinClinicSuccessScreen from '../screens/JoinClinicSuccessScreen';
import RegisterFreeCoachingScreen from '../screens/RegisterFreeCoachingScreen';
import CoachingSuccessScreen from '../screens/CoachingSuccessScreen';
import RegisterHostelScreen from '../screens/RegisterHostelScreen';
import HostelSuccessIntroScreen from '../screens/HostelSuccessIntroScreen';
import HostelSuccessDetailScreen from '../screens/HostelSuccessDetailScreen';
import SatyugSamajPartyScreen from '../screens/SatyugSamajPartyScreen';
import SatyugSamajPartyRegisterScreen from '../screens/SatyugSamajPartyRegisterScreen';
import DriverRegistrationScreen from '../screens/DriverRegistrationScreen';
import RegistrationSuccessScreen from '../screens/RegistrationSuccessScreen';
import ServiceDetailScreen from '../screens/ServiceDetailScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import ReferScreen from '../screens/ReferScreen';
import ComingSoonServiceScreen from '../screens/ComingSoonServiceScreen';
import LogoutScreen from '../screens/LogoutScreen';


export type RootStackParamList = {
    Welcome: undefined;
    SignUp: undefined;
    Login: undefined;
    ForgotPassword: undefined;
    SetNewPassword: undefined;
    PasswordChanged: undefined;
    VerifyMethod: undefined;
    OtpVerification: undefined;
    LoginOtp: undefined;
    NumberVerificationSuccess: undefined;
    Loading: undefined;
    AccountCreatedSuccess: undefined;
    Home: undefined;
    DonateDoctors: undefined;
    DonateDoctorsPayment: { title: string; amount: number } | undefined;
    DonateDoctorsPaymentMethod: { title: string; amount: number } | undefined;
    DonateQrScreen: { title: string; amount: number } | undefined;
    DonateCardScreen: { title: string; amount: number } | undefined;
    DonateBankScreen: { title: string; amount: number } | undefined;
    PaymentWebView: {
        payment_url: string;
        form_data: Record<string, string>;
        order_id?: string;
        title: string;
        amount: number;
    };
    PaymentSuccess: undefined;
    PaymentFailed: undefined;
    JoinKalkiSenaClinic: undefined;
    JoinClinicSuccess: { name: string };
    RegisterFreeCoaching: undefined;
    CoachingSuccess: { name: string; subject: string };
    RegisterHostel: undefined;
    HostelSuccessIntro: {
        fullName?: string;
        mobile?: string;
        email?: string;
        hostelLocation?: string;
    };
    HostelSuccessDetail: {
        fullName?: string;
        mobile?: string;
        email?: string;
        hostelLocation?: string;
    };
    SatyugSamajParty: undefined;
    SatyugSamajPartyRegister: { title: string } | undefined;
    DriverRegistration: undefined;
    RegistrationSuccess: { title: string };
    ServiceDetail: { title: string; description: string };
    Notifications: undefined;
    Refer: undefined;
    ComingSoonService: { title: string; description: string };
    Logout: undefined;
};


const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Welcome" component={WelcomeScreen} />
                <Stack.Screen name="SignUp" component={SignUpScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
                <Stack.Screen name="SetNewPassword" component={SetNewPasswordScreen} />
                <Stack.Screen name="PasswordChanged" component={PasswordChangedScreen} />
                <Stack.Screen name="VerifyMethod" component={VerifyMethodScreen} />
                <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
                <Stack.Screen name="LoginOtp" component={LoginOtpScreen} />
                <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
                <Stack.Screen name="NumberVerificationSuccess" component={NumberVerificationSuccessScreen} />
                <Stack.Screen name="Loading" component={LoadingScreen} />
                <Stack.Screen name="AccountCreatedSuccess" component={AccountCreatedSuccessScreen} />
                <Stack.Screen name="DonateDoctors" component={DonateDoctorsScreen} options={{ headerShown: false }}
                />
                <Stack.Screen name="DonateDoctorsPayment" component={DonateDoctorsPaymentScreen} />
                <Stack.Screen name="DonateDoctorsPaymentMethod" component={DonateDoctorsPaymentMethodScreen} />
                <Stack.Screen name="DonateQrScreen" component={DonateQrScreen} />
                <Stack.Screen name="DonateCardScreen" component={DonateCardScreen} />
                <Stack.Screen name="DonateBankScreen" component={DonateBankScreen} />
                <Stack.Screen name="PaymentWebView" component={PaymentWebViewScreen} />
                <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
                <Stack.Screen name="PaymentFailed" component={PaymentFailedScreen} />
                <Stack.Screen name="JoinKalkiSenaClinic" component={JoinKalkiSenaClinicScreen} />
                <Stack.Screen name="JoinClinicSuccess" component={JoinClinicSuccessScreen} />
                <Stack.Screen name="RegisterFreeCoaching" component={RegisterFreeCoachingScreen} />
                <Stack.Screen name="CoachingSuccess" component={CoachingSuccessScreen} />
                <Stack.Screen name="RegisterHostel" component={RegisterHostelScreen} />
                <Stack.Screen name="HostelSuccessIntro" component={HostelSuccessIntroScreen} />
                <Stack.Screen name="HostelSuccessDetail" component={HostelSuccessDetailScreen} />
                <Stack.Screen name="SatyugSamajParty" component={SatyugSamajPartyScreen} />
                <Stack.Screen name="SatyugSamajPartyRegister" component={SatyugSamajPartyRegisterScreen} />
                <Stack.Screen name="DriverRegistration" component={DriverRegistrationScreen} />
                <Stack.Screen name="RegistrationSuccess" component={RegistrationSuccessScreen} />
                <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Refer" component={ReferScreen} options={{ headerShown: false }} />
                <Stack.Screen name="ComingSoonService" component={ComingSoonServiceScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Logout" component={LogoutScreen} />


            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
