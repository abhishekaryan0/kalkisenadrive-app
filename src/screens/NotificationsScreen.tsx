// NotificationsScreen.tsx
import React from 'react';
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    TouchableOpacity,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import colors from '../theme/colors';

type NotificationItem = {
    id: string;
    title: string;
    message: string;
    time: string;
};

const SAMPLE_NOTIFS: NotificationItem[] = [
    {
        id: '1',
        title: 'Mail',
        message: "We've just reached out 30k goal raised for charity! We're so proud of the team!",
        time: '34m ago',
    },
    {
        id: '2',
        title: 'Mail',
        message: "We've just reached out 30k goal raised for charity! We're so proud of the team!",
        time: '34m ago',
    },
    {
        id: '3',
        title: 'Mail',
        message: "We've just reached out 30k goal raised for charity! We're so proud of the team!",
        time: '34m ago',
    },
];

const NotificationsScreen: React.FC<any> = ({ navigation }) => {
    const renderItem = ({ item }: { item: NotificationItem }) => (
        <View style={styles.row}>
            <View style={styles.avatar}>
                <Feather name="user" size={20} color={colors.white} />
            </View>

            <View style={styles.rowContent}>
                <View style={styles.rowTop}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.time}>{item.time}</Text>
                </View>

                <Text style={styles.message} numberOfLines={2}>
                    {item.message}
                </Text>
            </View>

            <TouchableOpacity style={styles.moreBtn} activeOpacity={0.6}>
                <Feather name="more-vertical" size={18} color={colors.muted} />
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                        <Feather name="arrow-left" size={20} color={colors.white} />
                    </TouchableOpacity>

                    <Text style={styles.headerTitle}>Notifications</Text>

                    <TouchableOpacity style={styles.markAllBtn} activeOpacity={0.7}>
                        <Text style={styles.markAllText}>Mark all as read</Text>
                    </TouchableOpacity>
                </View>

                {/* List */}
                <FlatList
                    data={SAMPLE_NOTIFS}
                    keyExtractor={(i) => i.id}
                    contentContainerStyle={styles.list}
                    renderItem={renderItem}
                    ItemSeparatorComponent={() => <View style={styles.separator} />}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    container: { flex: 1, backgroundColor: colors.background },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 18,
        paddingTop: 40,
        paddingBottom: 10,
    },
    backBtn: { width: 36 },
    headerTitle: { flex: 1, textAlign: 'center', color: colors.white, fontSize: 16, fontWeight: '600' },
    markAllBtn: { paddingHorizontal: 6 },
    markAllText: { color: colors.muted, fontSize: 12 },

    list: { paddingHorizontal: 18, paddingTop: 6, paddingBottom: 24 },

    row: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 12 },
    avatar: { width: 44, height: 44, borderRadius: 22, marginRight: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
    rowContent: { flex: 1 },
    rowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    title: { color: colors.white, fontSize: 14, fontWeight: '600' },
    time: { color: colors.muted, fontSize: 12, marginLeft: 8 },

    message: { color: colors.text, fontSize: 13, marginTop: 4 },

    moreBtn: { paddingLeft: 12, paddingTop: 6 },

    separator: { height: 1, backgroundColor: 'rgba(255,255,255,0.03)', marginVertical: 6 },
});

export default NotificationsScreen;
