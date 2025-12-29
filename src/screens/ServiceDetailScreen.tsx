// screens/ServiceDetailScreen.tsx
import React from 'react';
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import colors from '../theme/colors';

// NOTE: replace this with your actual 'launching' image path
const LAUNCH_IMG = require('../assets/images/launching.png');

const ServiceDetailScreen: React.FC<any> = ({ navigation, route }) => {
    const title = route?.params?.title || 'Service';
    const description = route?.params?.description || '';

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* header */}
                <View style={styles.headerRow}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                        <Feather name="arrow-left" size={20} color={colors.white} />
                    </TouchableOpacity>

                    <Text style={styles.headerTitle}>{title}</Text>

                    <View style={{ width: 36 }} />
                </View>

                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    <Text style={styles.descText}>{description}</Text>

                    <Image source={LAUNCH_IMG} style={styles.launchImg} resizeMode="contain" />
                </ScrollView>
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
        paddingBottom: 8,
        marginTop: 30,
    },
    backBtn: { width: 36, alignItems: 'flex-start' },
    headerTitle: { flex: 1, textAlign: 'center', color: colors.white, fontSize: 16, fontWeight: '600' },

    content: {
        paddingHorizontal: 18,
        paddingTop: 8,
        paddingBottom: 40,
        alignItems: 'center',
    },

    descText: {
        color: colors.text,
        fontSize: 14,
        lineHeight: 20,
        textAlign: 'left',
        alignSelf: 'stretch',
        marginBottom: 24,
    },

    launchImg: {
        width: '100%',
        height: 260, // adjust to match your design
        marginTop: 8,
    },
});

export default ServiceDetailScreen;
