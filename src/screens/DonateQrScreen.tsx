import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Alert,
    Share,
    Platform,
    PermissionsAndroid,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import Feather from 'react-native-vector-icons/Feather';
import { useRoute } from '@react-navigation/native';
import RNFS from 'react-native-fs';

// Ensure your QR image is placed at: /assets/images/qr.png
const QR_IMG = require('../assets/images/qr.png');

const DonateQrScreen: React.FC<any> = ({ navigation }) => {
    const route = useRoute<any>();

    // dynamic title + amount from params
    const [title, setTitle] = useState<string>(route?.params?.title ?? 'Donate to doctors:');
    const [amount, setAmount] = useState<number>(route?.params?.amount ?? 780);

    useEffect(() => {
        if (route?.params?.title) setTitle(route.params.title);
        if (typeof route?.params?.amount === 'number') setAmount(route.params.amount);
    }, [route?.params]);

    const onShare = async () => {
        try {
            const shareOptions: any = {
                message: `Please scan this QR code to make a payment of ₹${amount} for ${title}`,
            };

            // Only add URL if QR_IMG is available
            // if (QR_IMG) {
            //     const assetSource = Image.resolveAssetSource(QR_IMG);
            //     if (assetSource && assetSource.uri) {
            //         shareOptions.url = assetSource.uri;
            //     }
            // }

            await Share.share(shareOptions);
        } catch (err) {
            console.warn(err);
            Alert.alert('Error', 'Could not share. Try again.');
        }
    };

    const onDownload = async () => {
        try {
            // Request storage permission so the file can appear in Downloads on device
            if (Platform.OS === 'android') {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                    {
                        title: 'Storage Permission',
                        message: 'Allow access to save the QR image to Downloads.',
                        buttonPositive: 'OK',
                        buttonNegative: 'Cancel',
                    },
                );
                if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
                    Alert.alert('Permission Required', 'Storage permission is needed to save the QR.');
                    return;
                }
            }

            const asset = Image.resolveAssetSource(QR_IMG);
            if (!asset?.uri) {
                Alert.alert('Error', 'QR image not available.');
                return;
            }

            const fileName = `QR_${title.replace(/\s+/g, '_')}_${amount}.png`;
            // Save to Downloads on Android, Documents on iOS
            const downloadDir =
                Platform.OS === 'android' ? RNFS.DownloadDirectoryPath : RNFS.DocumentDirectoryPath;
            const downloadPath = `${downloadDir}/${fileName}`;

            // Try direct copy; if it fails (e.g., asset:/ URI), fall back to downloadFile
            try {
                await RNFS.copyFile(asset.uri, downloadPath);
            } catch (copyErr) {
                await RNFS.downloadFile({ fromUrl: asset.uri, toFile: downloadPath }).promise;
            }

            Alert.alert('Download Successful', `QR saved to: ${downloadPath}`);
        } catch (err) {
            console.warn('Download error:', err);
            Alert.alert('Error', 'Could not download QR code. Please try again.');
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* HEADER */}
                <View style={styles.headerRow}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backRow}
                    >
                        <Feather name="arrow-left" size={20} color={colors.white} />
                        <Text style={styles.backText}>Back</Text>
                    </TouchableOpacity>

                    <Text style={styles.headerTitle} numberOfLines={1} ellipsizeMode="tail">
                        {title}
                    </Text>
                </View>

                {/* WHITE CARD WITH QR */}
                <View style={styles.card}>
                    {/* close icon top-right */}
                    <TouchableOpacity
                        style={styles.closeBtn}
                        onPress={() => navigation.goBack()}
                    >
                        <Feather name="x" size={20} color={colors.muted} />
                    </TouchableOpacity>

                    {/* QR BOX – Use actual QR image */}
                    <View style={styles.qrBox}>
                        {QR_IMG ? (
                            <Image
                                source={QR_IMG}
                                style={styles.qrImage}
                                resizeMode="contain"
                            />
                        ) : (
                            <View style={[styles.qrImage, { backgroundColor: colors.muted, justifyContent: 'center', alignItems: 'center' }]}>
                                <Text style={{ color: colors.white }}>QR Code</Text>
                            </View>
                        )}
                        <Text style={styles.qrHint}>Scan this QR from payer app</Text>
                    </View>

                    {/* AMOUNT DISPLAY */}
                    <View style={styles.amountRow}>
                        <Text style={styles.amountLabel}>Amount</Text>
                        <Text style={styles.amountValue}>₹{amount}</Text>
                    </View>

                    {/* BUTTON ROW: SHARE + DOWNLOAD */}
                    <View style={styles.actionRow}>
                        <TouchableOpacity style={styles.shareBtn} activeOpacity={0.8} onPress={onShare}>
                            <Feather name="share-2" size={16} color={colors.card} />
                            <Text style={styles.shareText}>Share</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.downloadBtn} activeOpacity={0.8} onPress={onDownload}>
                            <Feather name="download-cloud" size={16} color={colors.white} />
                            <Text style={styles.downloadText}>Download QR</Text>
                        </TouchableOpacity>
                    </View>

                    {/* BACK HOME */}
                    <TouchableOpacity
                        style={styles.backHomeBtn}
                        activeOpacity={0.85}
                        onPress={() => navigation.navigate('Home')}
                    >
                        <Text style={styles.backHomeText}>Back Home</Text>
                    </TouchableOpacity>
                </View>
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
        paddingHorizontal: 18,
        paddingTop: 16,
        alignItems: 'center',
    },

    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'stretch',
        marginBottom: 18,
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
        textAlign: 'center',
        marginRight: 40,
    },

    card: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        paddingHorizontal: 18,
        paddingTop: 18,
        paddingBottom: 16,
        width: '100%',
        alignItems: 'center',
    },
    closeBtn: {
        position: 'absolute',
        right: 10,
        top: 10,
        padding: 4,
    },

    qrBox: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 12,
        marginBottom: 12,
    },
    qrImage: {
        width: 220,
        height: 220,
        borderRadius: 8,
    },
    qrHint: {
        marginTop: 8,
        color: '#374151',
        fontSize: 13,
    },

    amountRow: {
        width: '100%',
        marginTop: 12,
        marginBottom: 12,
        paddingHorizontal: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    amountLabel: {
        color: '#6b7280',
        fontSize: 13,
    },
    amountValue: {
        color: colors.primary,
        fontSize: 16,
        fontWeight: '700',
    },

    actionRow: {
        flexDirection: 'row',
        marginBottom: 12,
        width: '100%',
    },
    shareBtn: {
        flex: 1,
        flexDirection: 'row',
        height: 44,
        borderRadius: 8,
        backgroundColor: '#f3f4f6',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    shareText: {
        marginLeft: 6,
        color: '#111827',
        fontSize: 13,
    },
    downloadBtn: {
        flex: 1,
        flexDirection: 'row',
        height: 44,
        borderRadius: 8,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 8,
    },
    downloadText: {
        marginLeft: 6,
        color: '#ffffff',
        fontSize: 13,
        fontWeight: '600',
    },

    backHomeBtn: {
        marginTop: 10,
        width: '100%',
        height: 48,
        borderRadius: 8,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    backHomeText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
    },
});

export default DonateQrScreen;
