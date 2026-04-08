import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import Header from '../../components/Header';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const ParentNotificationScreen = () => {
    const messages = [
        {
            id: '1',
            title: 'Fee Reminder',
            date: '2024.2.12',
            icon: 'folder-outline',
            iconColor: '#F59E0B'
        },
        {
            id: '2',
            title: 'School Notice',
            date: '2024.2.10',
            icon: 'bell-outline',
            iconColor: '#3B82F6'
        },
        {
            id: '3',
            title: 'Attendance Alert',
            date: '2025.1.5',
            icon: 'alert-triangle-outline',
            iconColor: '#EF4444'
        },
        {
            id: '4',
            title: 'Exam Schedule',
            date: '2025.1.1',
            icon: 'bell-outline',
            iconColor: '#3B82F6'
        }
    ];

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Moral Institute" subtitle="Parent Portal" />

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Messages</Text>
                    <Text style={styles.sectionSub}>Stay updated with latest news</Text>
                </View>

                {messages.map((item) => (
                    <TouchableOpacity key={item.id} style={styles.messageCard}>
                        <View style={styles.messageLeft}>
                            <View style={[styles.iconBox, { backgroundColor: item.iconColor + '15' }]}>
                                <MaterialCommunityIcons name={item.icon as any} size={20} color={item.iconColor} />
                            </View>
                            <View>
                                <Text style={styles.messageTitle}>{item.title}</Text>
                                <Text style={styles.messageDate}>{item.date}</Text>
                            </View>
                        </View>
                        <MaterialCommunityIcons name="chevron-down" size={20} color={COLORS.textLight} />
                    </TouchableOpacity>
                ))}

                <View style={{ height: SPACING.xl * 2 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    content: {
        paddingHorizontal: SPACING.lg,
    },
    sectionHeader: {
        marginTop: SPACING.lg,
        marginBottom: SPACING.md,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    sectionSub: {
        fontSize: 10,
        color: COLORS.textLight,
        marginTop: 2,
    },
    messageCard: {
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.lg,
        padding: 14,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    messageLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconBox: {
        width: 36,
        height: 36,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    messageTitle: {
        fontSize: 11,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    messageDate: {
        fontSize: 9,
        color: COLORS.textLight,
        marginTop: 2,
    },
});

export default ParentNotificationScreen;
