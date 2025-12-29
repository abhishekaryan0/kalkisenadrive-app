// screens/ComingSoonServiceScreen.tsx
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

const COMING_SOON = require('../assets/images/coming-soon.png');

const ComingSoonServiceScreen: React.FC<any> = ({ navigation, route }) => {
    const title = route?.params?.title || 'Coming Soon';
    const description = route?.params?.description || '';

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>

                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Feather name="arrow-left" size={22} color={colors.white} />
                    </TouchableOpacity>

                    <Text style={styles.headerTitle} numberOfLines={1}>
                        {title}
                    </Text>

                    <View style={{ width: 25 }} />
                </View>

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.content}
                >
                    {/* Description */}
                    {description.length > 0 && (
                        <Text style={styles.description}>{description}</Text>
                    )}

                    {/* Coming Soon Image */}
                    <Image
                        source={COMING_SOON}
                        style={styles.comingImage}
                        resizeMode="contain"
                    />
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

    /* Header */
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 18,
        paddingVertical: 14,
        marginTop: 30,
    },
    headerTitle: {
        flex: 1,
        textAlign: 'center',
        color: colors.white,
        fontSize: 16,
        fontWeight: '600',
        marginRight: 20,

    },

    content: {
        paddingHorizontal: 18,
        paddingTop: 10,
        alignItems: 'center',
        paddingBottom: 40,
    },

    description: {
        color: colors.text,
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 20,
        alignSelf: 'flex-start',
    },

    comingImage: {
        width: '65%',
        height: 260,
        marginTop: 20,
    },
});

export default ComingSoonServiceScreen;
