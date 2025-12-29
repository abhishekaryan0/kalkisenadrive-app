import React, { useState, useEffect } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    ImageBackground,
    Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import colors from '../theme/colors';
import { logout } from '../api';
import { Linking } from 'react-native';

const BASE_URL = 'https://kalkisena.sajilobookings.com';

// sab icons yaha map kar diye
const ICONS = {
    bell: require('../assets/images/icons/bell.png'),
    profile: require('../assets/images/icons/logout.png'), // top-right dusra icon

    bike: require('../assets/images/icons/bike.png'),
    car: require('../assets/images/icons/car.png'),
    food: require('../assets/images/icons/food.png'),
    parcel: require('../assets/images/icons/delivery.png'),

    donate: require('../assets/images/icons/donate.png'),
    driver: require('../assets/images/icons/driver.png'),
    clinic: require('../assets/images/icons/hospital.png'),
    register: require('../assets/images/icons/register.png'),

    house: require('../assets/images/icons/house.png'),
    party: require('../assets/images/icons/sewa.png'),

    insurance: require('../assets/images/icons/insurance-hands-solid.png'),
    health: require('../assets/images/icons/hugeicons_health.png'),
    shoping: require('../assets/images/icons/shoping.png'),
    plane: require('../assets/images/icons/plane.png'),
    sewa: require('../assets/images/icons/sewa.png'),
};

const HomeScreen: React.FC<any> = ({ navigation }) => {
    const [userData, setUserData] = useState<any>(null);

    useEffect(() => {
        loadUserData();
    }, []);

    const loadUserData = async () => {
        try {
            const userString = await AsyncStorage.getItem('user');
            console.log('Raw user string from AsyncStorage:', userString);
            if (userString) {
                const user = JSON.parse(userString);
                console.log('Parsed user data:', user);
                console.log('All user fields:', Object.keys(user));
                console.log('User avatar field:', user.avatar);
                console.log('User image field:', user.image);
                console.log('User profile_image field:', user.profile_image);
                setUserData(user);
            } else {
                console.log('No user data found in AsyncStorage');
            }
        } catch (error) {
            console.error('Error loading user data:', error);
        }
    };

    const openInstagram = () => {
        Linking.openURL('https://www.instagram.com/kalkisenatimes/');
    };

    const openFacebook = () => {
        Linking.openURL('https://www.facebook.com/kalkisenatimes/?rdid=psILQ4R1R9XaqcKp');
    };

    const openYouTube = () => {
        Linking.openURL('https://youtube.com/@KalkiSenaTimes');
    };

    const openWhatsApp = () => {
        Linking.openURL('https://wa.me/?text=Hello%20Kalki%20Sena%20Times');
    };


    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* ===== HEADER ===== */}
                    <View style={styles.headerRow}>
                        {/* left: profile */}
                        <View style={styles.profileRow}>
                            <View style={styles.avatarCircle}>
                                {(() => {
                                    const avatarUrl = userData?.avatar || userData?.image || userData?.profile_image || userData?.photo || userData?.profile_photo;
                                    const displayUrl = avatarUrl && !avatarUrl.startsWith('http')
                                        ? `${BASE_URL}${avatarUrl.startsWith('/') ? '' : '/'}${avatarUrl}`
                                        : avatarUrl;

                                    console.log('User data fields:', Object.keys(userData || {}));
                                    console.log('Avatar URL:', avatarUrl);
                                    console.log('Display URL:', displayUrl);

                                    return displayUrl ? (
                                        <Image
                                            source={{ uri: displayUrl }}
                                            style={styles.avatarImage}
                                            resizeMode="cover"
                                            onLoad={() => console.log('Image loaded successfully')}
                                            onError={(error) => {
                                                console.log('Image load error:', error.nativeEvent);
                                                console.log('Failed URL:', displayUrl);
                                            }}
                                        />
                                    ) : (
                                        <Text style={styles.avatarLetter}>
                                            {userData?.name ? userData.name.charAt(0).toUpperCase() : 'U'}
                                        </Text>
                                    );
                                })()}
                            </View>
                            <View>
                                <Text style={styles.helloText}>Namaste</Text>
                                <Text style={styles.userName}>
                                    {userData?.name || 'User'}
                                </Text>
                            </View>
                        </View>

                        {/* right: icons */}
                        <View style={styles.headerRight}>
                            <TouchableOpacity style={styles.iconSquare} onPress={() => navigation.navigate('Notifications')}>
                                <Image source={ICONS.bell} style={styles.iconImage} resizeMode="contain" />
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.iconSquare, { marginLeft: 10 }]}
                                onPress={() => navigation.navigate('Logout')}
                            >
                                <Image
                                    source={ICONS.profile}
                                    style={styles.iconImage}
                                    resizeMode="contain"
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* ===== TOP BANNER (KALKI SENA) ===== */}
                    <View style={styles.bannerCard}>
                        {/* upper image area */}
                        <View style={styles.bannerImageBox}>
                            <Image
                                source={require('../assets/images/logo2.png')}
                                style={styles.bannerImage}
                                resizeMode="contain"
                            />
                        </View>

                        {/* bullet points */}
                        <View style={styles.bannerBullets}>
                            <Text style={styles.bannerBullet}>
                                • To save country from Pandemic bigger than Covid
                            </Text>
                            <Text style={styles.bannerBullet}>
                                • To make 1 NRS = 25 INR
                            </Text>
                        </View>
                    </View>

                    {/* ===== MAIN SERVICE GRID ===== */}
                    <View style={styles.servicesCard}>
                        {/* TOP ROW – ROUND ICONS */}
                        <View style={styles.servicesRow}>
                            <TopServiceItem
                                label="Bike"
                                icon={ICONS.bike}
                                onPress={() =>
                                    navigation.navigate('ServiceDetail', {
                                        title: 'Bike Ride Service',
                                        description:
                                            'People can come book a bike ride here. They can buy here as well. This option will be active on 1st March',
                                    })
                                }
                            />

                            <TopServiceItem
                                label="Car"
                                icon={ICONS.car}
                                onPress={() =>
                                    navigation.navigate('ServiceDetail', {
                                        title: 'Cab Service',
                                        description:
                                            'People can come book a car or cab service from here. They can buy here as well. This option will be active on 1st March',
                                    })
                                }
                            />

                            <TopServiceItem
                                label="Food"
                                icon={ICONS.food}
                                onPress={() =>
                                    navigation.navigate('ServiceDetail', {
                                        title: 'Food Delivery Service',
                                        description:
                                            'People can come and order food and beverages here. They can buy here as well. This option will be active on 1st March',
                                    })
                                }
                            />

                            <TopServiceItem
                                label="Parcel"
                                icon={ICONS.parcel}
                                onPress={() =>
                                    navigation.navigate('ServiceDetail', {
                                        title: 'Parcel Delivery Service',
                                        description:
                                            'People can come and send goods or any kind of parcels here. They can buy here as well. This option will be active on 1st March',
                                    })
                                }
                            />
                        </View>


                        {/* BOTTOM ROW – IMAGE TILES */}
                        <View style={[styles.servicesRow2, { marginTop: 18 }]}>
                            <BottomServiceItem
                                label="Donate to Doctors"
                                icon={ICONS.donate}
                                onPress={() => navigation.navigate('DonateDoctors')}
                            />
                            <BottomServiceItem
                                label="Become A Driver"
                                icon={ICONS.driver}
                                onPress={() => navigation.navigate('DriverRegistration')}
                            />
                            <BottomServiceItem
                                label="Join Kalki Sena Clinic"
                                icon={ICONS.clinic}
                                onPress={() => navigation.navigate('JoinKalkiSenaClinic')}
                            />
                            <BottomServiceItem
                                label="Register for Free Coaching"
                                icon={ICONS.register}
                                onPress={() => navigation.navigate('RegisterFreeCoaching')}
                            />
                        </View>

                    </View>

                    {/* ===== VIDEO + REFER SECTION ===== */}
                    <View style={styles.bottomRow}>
                        {/* Video card */}
                        <View style={styles.videoCard}>
                            <Text style={styles.videoTitle}>Message form MR.666</Text>
                            <ImageBackground
                                source={require('../assets/images/icons/video-img.jpg')}
                                style={styles.videoBox}
                                imageStyle={{ borderRadius: 12 }}
                            >
                                <View style={styles.videoPlayCircle}>
                                    <Text style={styles.videoPlayIcon}>▶</Text>
                                </View>
                            </ImageBackground>
                        </View>

                        {/* Refer card */}
                        <View style={styles.referCard}>
                            <ImageBackground
                                source={require('../assets/images/icons/gift-bg.jpg')}
                                style={styles.referBg}
                                imageStyle={{ borderRadius: 18 }}
                            >
                                <View style={styles.referOverlay}>
                                    <Text style={styles.referTitle}>Refer & Earn</Text>
                                    <Text style={styles.referText}>
                                        Refer & Youtuber make only Money
                                    </Text>
                                    <TouchableOpacity style={styles.referButton} onPress={() => navigation.navigate('Refer')}>
                                        <Text style={styles.referButtonText}>Refer Now</Text>
                                    </TouchableOpacity>
                                </View>
                            </ImageBackground>
                        </View>
                    </View>

                    {/* ===== OUR SERVICES ===== */}
                    <Text style={styles.sectionTitle}>Our services :</Text>

                    <ServiceRow
                        icon={ICONS.house}
                        label="Find Hostel, Room, Apartment, Rent & Safe"
                        onPress={() => navigation.navigate('RegisterHostel')}
                    />
                    <ServiceRow
                        icon={ICONS.party}
                        label="सत्युग समाज पार्टी को भोट किन्लु होस् ।"
                        onPress={() => navigation.navigate('SatyugSamajParty')}
                    />
                    <ServiceRow
                        icon={ICONS.insurance}
                        label="Pay 1251 to get Free treatment for life"
                        onPress={() =>
                            navigation.navigate("ComingSoonService", {
                                title: "Free treatment for life",
                                description: "",
                            })
                        }
                    />
                    <ServiceRow
                        icon={ICONS.shoping}
                        label="Find Job or Employee"
                        onPress={() =>
                            navigation.navigate("ComingSoonService", {
                                title: "Find a Job.",
                                description: "You can find job and employee both here. This tab will be active after 4–6 months.",
                            })
                        }
                    />
                    <ServiceRow
                        icon={ICONS.shoping}
                        label="Do Online Shopping."
                        onPress={() =>
                            navigation.navigate("ComingSoonService", {
                                title: "Do Online Shopping.",
                                description: "You can do online shopping here. This tab will be active after 4–6 months.",
                            })
                        }
                    />
                    <ServiceRow
                        icon={ICONS.sewa}
                        label="Ssewa & E-Sopati"
                        onPress={() =>
                            navigation.navigate("ComingSoonService", {
                                title: "Sewa & E-Sapati",
                                description: "",
                            })
                        }

                    />
                    <ServiceRow
                        icon={ICONS.plane}
                        label="Rent Car, Bus, Truck, Helicopter, Driver"
                        onPress={() =>
                            navigation.navigate("ComingSoonService", {
                                title: "Rent Car, Bus, Helicopter, Driver, Pilot",
                                description: "You can find car, bus, helicopter, driver, pilot from here. This tab will be active after 4–6 months.",
                            })
                        }

                    />
                    <ServiceRow
                        icon={ICONS.health}
                        label="Buy Health, Car and Bike insurance"
                        onPress={() =>
                            navigation.navigate("ComingSoonService", {
                                title: "Buy Health, Car and Bike insurance",
                                description: "People can come and Buy Health, Car and Bike insurance here. This option will be active after 4–6 months.",
                            })
                        }

                    />

                    {/* ===== SOCIAL ICONS ROW ===== */}
                    <View style={styles.socialRow}>
                        <TouchableOpacity style={styles.socialIconWrapper} onPress={openWhatsApp}>
                            <Image
                                source={require('../assets/images/icons/whatsapp.png')}
                                style={styles.socialIcon}
                                resizeMode="contain"
                            />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.socialIconWrapper} onPress={openInstagram}>
                            <Image
                                source={require('../assets/images/icons/instagram.png')}
                                style={styles.socialIcon}
                                resizeMode="contain"
                            />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.socialIconWrapper} onPress={openFacebook}>

                            <Image
                                source={require('../assets/images/icons/facebook.png')}
                                style={styles.socialIcon}
                                resizeMode="contain"
                            />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.socialIconWrapper} onPress={openYouTube}>
                            <Image
                                source={require('../assets/images/icons/youtube.png')}
                                style={styles.socialIcon}
                                resizeMode="contain"
                            />
                        </TouchableOpacity>
                    </View>

                </ScrollView>
            </View>
        </SafeAreaView>
    );
};

/* --------- SERVICE ITEMS COMPONENTS ---------- */

type TopServiceProps = {
    label: string;
    icon: any;
    onPress?: () => void;
};

const TopServiceItem: React.FC<TopServiceProps> = ({ label, icon, onPress }) => (
    <TouchableOpacity style={styles.serviceItem} onPress={onPress}>
        <View>
            <View style={styles.serviceCircleInner}>
                <Image source={icon} style={styles.serviceIconImage} resizeMode="contain" />
            </View>
        </View>
        <Text style={styles.serviceLabel}>{label}</Text>
    </TouchableOpacity>
);

type BottomServiceProps = {
    label: string;
    icon: any;
    onPress?: () => void;
};

const BottomServiceItem: React.FC<BottomServiceProps> = ({ label, icon, onPress }) => (
    <TouchableOpacity style={styles.serviceItem} onPress={onPress}>
        <View style={styles.bottomTile}>
            <Image
                source={icon}
                style={styles.bottomTileImage}
                resizeMode="cover"
            />
        </View>
        <Text style={styles.bottomTileLabel} numberOfLines={2}>
            {label}
        </Text>
    </TouchableOpacity>
);

type ServiceRowProps = { icon: any; label: string; onPress?: () => void };

const ServiceRow: React.FC<ServiceRowProps> = ({ icon, label, onPress }) => (
    <TouchableOpacity style={styles.serviceButton} onPress={onPress}>
        <View style={styles.serviceLeftIcon}>
            <Image
                source={icon}
                style={styles.serviceLeftIconImage}
                resizeMode="contain"
            />
        </View>
        <Text style={styles.serviceButtonText}>{label}</Text>
        <Text style={styles.serviceArrow}>›</Text>
    </TouchableOpacity>
);

/* --------------- STYLES ---------------- */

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

    /* HEADER */
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 18,
        marginTop: 20,
    },
    profileRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarCircle: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: colors.card,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    avatarLetter: {
        color: colors.white,
        fontSize: 20,
        fontWeight: '700',
    },
    avatarImage: {
        width: 46,
        height: 46,
        borderRadius: 23,
    },
    helloText: {
        color: colors.muted,
        fontSize: 12,
    },
    userName: {
        color: colors.white,
        fontSize: 18,
        fontWeight: '600',
    },
    headerRight: {
        flexDirection: 'row',
        marginLeft: 'auto',
    },
    iconSquare: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: colors.card,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconImage: {
        width: 20,
        height: 20,
    },

    /* TOP BANNER */
    bannerCard: {
        backgroundColor: colors.primary,
        borderRadius: 15,
        padding: 14,
        marginBottom: 18,
    },
    bannerImageBox: {
        borderRadius: 14,
        height: 80,
        overflow: 'hidden',
    },
    bannerImage: {
        width: '100%',
        height: '100%',
    },
    bannerBullets: {
        marginTop: 0,
    },
    bannerBullet: {
        color: colors.text,
        fontSize: 13,
        marginBottom: 4,
    },

    /* REFER BG */
    referBg: {
        flex: 1,
    },
    referOverlay: {
        flex: 1,
        padding: 10,
        justifyContent: 'space-between',
    },

    /* SERVICES MAIN CARD */
    servicesCard: {
        backgroundColor: colors.card,
        borderRadius: 18,
        paddingVertical: 18,
        paddingHorizontal: 12,
        marginBottom: 18,
    },
    servicesRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    servicesRow2: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    serviceItem: {
        width: '23%',
        alignItems: 'center',
    },
    // top row
    serviceCircleInner: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: '#1e365f', // inner circle
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 5,
    },
    serviceIconImage: {
        width: 28,
        height: 28,
    },
    serviceLabel: {
        color: colors.text,
        fontSize: 12,
        textAlign: 'center',
    },

    // bottom tiles
    bottomTile: {
        width: '80%',
        aspectRatio: 1, // square card
        borderRadius: 16,
        backgroundColor: '#102747',
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 5,
    },
    bottomTileImage: {
        width: '60%',
        height: '60%',
    },
    bottomTileLabel: {
        color: colors.text,
        fontSize: 12,
        textAlign: 'center',
    },

    /* VIDEO + REFER ROW */
    bottomRow: {
        flexDirection: 'row',
        marginBottom: 22,
    },
    videoCard: {
        flex: 2,
        backgroundColor: colors.card,
        borderRadius: 18,
        padding: 10,
        marginRight: 8,
    },
    videoTitle: {
        color: colors.text,
        fontSize: 12,
        marginBottom: 8,
    },
    videoBox: {
        borderRadius: 12,
        backgroundColor: '#000',
        height: 110,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    videoPlayCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: '#ffffff',
        backgroundColor: 'rgba(0,0,0,0.35)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    videoPlayIcon: {
        color: '#ffffff',
        fontSize: 22,
    },

    referCard: {
        flex: 1,
        backgroundColor: colors.card,
        borderRadius: 18,
        padding: 2,
        marginLeft: 8,
        justifyContent: 'space-between',
    },
    referTitle: {
        color: colors.white,
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 4,
    },
    referText: {
        color: colors.text,
        fontSize: 11,
        marginBottom: 8,
    },
    referButton: {
        backgroundColor: colors.primary,
        borderRadius: 12,
        paddingVertical: 8,
        alignItems: 'center',
    },
    referButtonText: {
        color: colors.white,
        fontSize: 12,
        fontWeight: '600',
    },

    /* OUR SERVICES SECTION */
    sectionTitle: {
        color: colors.white,
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 10,
    },
    serviceButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.primary,
        borderRadius: 14,
        paddingVertical: 12,
        paddingHorizontal: 12,
        marginBottom: 10,
    },
    serviceLeftIcon: {
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: 'rgba(0,0,0,0.18)',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    serviceLeftIconImage: {
        width: 18,
        height: 18,
    },
    serviceButtonText: {
        flex: 1,
        color: colors.white,
        fontSize: 13,
    },
    serviceArrow: {
        color: colors.white,
        fontSize: 18,
        marginLeft: 6,
    },

    /* SOCIAL ROW */
    socialRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
    },
    socialIconWrapper: {
        width: 40,
        height: 40,
        borderRadius: 10,
        marginHorizontal: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },
    socialIcon: {
        width: 45,
        height: 45,
    },
});

export default HomeScreen;
