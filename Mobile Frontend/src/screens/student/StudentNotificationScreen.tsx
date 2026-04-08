import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import Header from '../../components/Header';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const StudentNotificationScreen = () => {
    const notifications = [
        { id: '1', type: 'Fee Reminder', message: 'Your February fee is pending. Please upload payment slip.', date: 'Feb 22, 2026', icon: 'credit-card-outline', color: COLORS.danger },
        { id: '2', type: 'School Notice', message: 'The institute will be closed on March 1st for the public holiday.', date: 'Feb 20, 2026', icon: 'information-outline', color: COLORS.info },
        { id: '3', type: 'Attendance Alert', message: 'You were marked absent for today’s ICT class.', date: 'Feb 18, 2026', icon: 'calendar-remove-outline', color: COLORS.warning },
        { id: '4', type: 'Exam Schedule', message: 'Term end examination starts from March 15th.', date: 'Feb 15, 2026', icon: 'file-document-outline', color: COLORS.primary },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Morai Institute" subtitle="Student Portal" />

            <FlatList
                data={notifications}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.notificationCard}>
                        <View style={[styles.iconBox, { backgroundColor: item.color + '15' }]}>
                            <MaterialCommunityIcons name={item.icon as any} size={24} color={item.color} />
                        </View>
                        <View style={styles.textContainer}>
                            <View style={styles.headerRow}>
                                <Text style={[styles.type, { color: item.color }]}>{item.type}</Text>
                                <Text style={styles.date}>{item.date}</Text>
                            </View>
                            <Text style={styles.message}>{item.message}</Text>
                        </View>
                    </View>
                )}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    listContent: {
        padding: SPACING.lg,
    },
    notificationCard: {
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.md,
        flexDirection: 'row',
        marginBottom: SPACING.md,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.md,
    },
    textContainer: {
        flex: 1,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    type: {
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    date: {
        fontSize: 10,
        color: COLORS.textLight,
    },
    message: {
        fontSize: 14,
        color: COLORS.text,
        lineHeight: 20,
    },
});

export default StudentNotificationScreen;
