// ReferScreen.tsx
import React from 'react';
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    Alert,
    Share,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import colors from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';

// Ensure your QR image is placed at: /assets/images/qr.png
const QR_IMG = require('../assets/images/refer.png');

const ReferScreen: React.FC<any> = ({ navigation }) => {
    const onDownload = () => {
        // placeholder download action
        // If you want real download/save: use react-native-fs + react-native-cameraroll or MediaLibrary (expo)
        Alert.alert('Download', 'QR downloaded to device (placeholder).');
    };

    const onShare = async () => {
        try {
            // get local uri of bundled asset
            const assetSource = Image.resolveAssetSource(QR_IMG);
            const shareOptions: any = {
                message: 'Join using this QR code',
            };

            // On many platforms Share supports a url field
            if (assetSource && assetSource.uri) {
                shareOptions.url = assetSource.uri;
            }

            await Share.share(shareOptions);
        } catch (err) {
            console.warn(err);
            Alert.alert('Error', 'Could not share. Try again.');
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* Header */}
                <View style={styles.headerRow}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                        <Feather name="arrow-left" size={20} color={colors.white} />
                    </TouchableOpacity>

                    <Text style={styles.headerTitle}>Refer A Friend</Text>

                    <View style={{ width: 36 }} />
                </View>

                {/* Content */}
                <View style={styles.content}>
                    <Text style={styles.infoText}>
                        Earn {'\u20B9'}50 on every membership referral and {'\u20B9'}100 on every book referral!
                    </Text>

                    <View style={styles.qrWrapper}>
                        <Image source={QR_IMG} style={styles.qrImage} resizeMode="contain" />
                    </View>

                    <View style={{ width: '100%', marginTop: 18 }}>
                        <PrimaryButton title="Download QR" onPress={onDownload} />
                    </View>

                    <TouchableOpacity style={styles.shareBtn} onPress={onShare} activeOpacity={0.8}>
                        <Feather name="share-2" size={18} color={colors.white} style={{ marginRight: 8 }} />
                        <Text style={styles.shareBtnText}>Share</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    container: { flex: 1, backgroundColor: colors.background },

    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 18,
        paddingTop: 12,
        paddingBottom: 10,
        marginTop: 30
    },
    backBtn: { width: 36 },
    headerTitle: { flex: 1, textAlign: 'center', color: colors.white, fontSize: 16, fontWeight: '600' },

    content: {
        paddingHorizontal: 18,
        paddingTop: 12,
        alignItems: 'center',
    },

    infoText: {
        color: colors.text,
        fontSize: 14,
        alignSelf: 'stretch',
        marginBottom: 16,
        lineHeight: 20,
    },

    qrWrapper: {
        width: 260,
        height: 260,
        borderRadius: 8,
        backgroundColor: '#ffffff', // white box like screenshot
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
    },
    qrImage: {
        width: '100%',
        height: '100%',
    },

    shareBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        paddingVertical: 12,
        borderRadius: 8,
        marginTop: 12,
        width: '100%',
        justifyContent: 'center',
    },
    shareBtnText: {
        color: colors.white,
        fontSize: 14,
    },
});

export default ReferScreen;
