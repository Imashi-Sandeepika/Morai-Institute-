import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import Header from '../../components/Header';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const StudentAttendanceScreen = () => {
    const [selectedMonth, setSelectedMonth] = useState('February 2026');

    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const dates = Array.from({ length: 28 }, (_, i) => i + 1);

    // Mock data for status: 1 = Present, 2 = Absent, 3 = Late, 0 = No Class
    const attendanceData: Record<number, number> = {
        1: 1, 2: 1, 3: 2, 4: 1, 5: 3, 8: 1, 9: 1, 10: 1, 11: 2, 12: 1, 15: 1, 16: 1, 17: 1, 18: 3, 19: 1, 22: 1, 23: 1, 24: 1
    };

    const getStatusColor = (status: number) => {
        switch (status) {
            case 1: return COLORS.success;
            case 2: return COLORS.danger;
            case 3: return COLORS.warning;
            default: return 'transparent';
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Morai Institute" subtitle="Student Portal" />

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.statCard}>
                    <View style={styles.statInfo}>
                        <Text style={styles.statLabel}>Monthly Attendance</Text>
                        <Text style={styles.statValue}>92%</Text>
                    </View>
                    <View style={styles.statChart}>
                        <MaterialCommunityIcons name="trending-up" size={40} color={COLORS.white} />
                    </View>
                </View>

                <View style={styles.calendarCard}>
                    <View style={styles.calendarHeader}>
                        <TouchableOpacity><MaterialCommunityIcons name="chevron-left" size={24} color={COLORS.text} /></TouchableOpacity>
                        <Text style={styles.monthTitle}>{selectedMonth}</Text>
                        <TouchableOpacity><MaterialCommunityIcons name="chevron-right" size={24} color={COLORS.text} /></TouchableOpacity>
                    </View>

                    <View style={styles.daysRow}>
                        {days.map((day, idx) => <Text key={idx} style={styles.dayLabel}>{day}</Text>)}
                    </View>

                    <View style={styles.datesGrid}>
                        {dates.map(date => {
                            const status = attendanceData[date] || 0;
                            return (
                                <View key={date} style={styles.dateCell}>
                                    <View style={[styles.dateCircle, { backgroundColor: getStatusColor(status) }]}>
                                        <Text style={[styles.dateText, status > 0 && { color: COLORS.white }]}>{date}</Text>
                                    </View>
                                </View>
                            );
                        })}
                    </View>

                    <View style={styles.legendRow}>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, { backgroundColor: COLORS.success }]} />
                            <Text style={styles.legendText}>Present</Text>
                        </View>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, { backgroundColor: COLORS.danger }]} />
                            <Text style={styles.legendText}>Absent</Text>
                        </View>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, { backgroundColor: COLORS.warning }]} />
                            <Text style={styles.legendText}>Late</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.infoCard}>
                    <MaterialCommunityIcons name="information-outline" size={20} color={COLORS.info} />
                    <Text style={styles.infoText}>Attendance is updated daily by 6 PM.</Text>
                </View>

                <View style={{ height: SPACING.xl }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        paddingHorizontal: SPACING.lg,
        paddingTop: SPACING.lg,
    },
    statCard: {
        backgroundColor: COLORS.success,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.xl,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.xl,
        ...SHADOW.medium,
    },
    statInfo: {
        flex: 1,
    },
    statLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
    },
    statValue: {
        color: COLORS.white,
        fontSize: 32,
        fontWeight: '800',
    },
    statChart: {
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
    },
    calendarCard: {
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.lg,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginBottom: SPACING.xl,
    },
    calendarHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.lg,
    },
    monthTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text,
    },
    daysRow: {
        flexDirection: 'row',
        marginBottom: SPACING.sm,
    },
    dayLabel: {
        flex: 1,
        textAlign: 'center',
        fontSize: 12,
        color: COLORS.textLight,
        fontWeight: '700',
    },
    datesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    dateCell: {
        width: '14.28%',
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
    },
    dateCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dateText: {
        fontSize: 14,
        color: COLORS.text,
    },
    legendRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: SPACING.lg,
        marginTop: SPACING.lg,
        paddingTop: SPACING.md,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    legendDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },
    legendText: {
        fontSize: 10,
        color: COLORS.textLight,
    },
    infoCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EFF6FF',
        padding: SPACING.md,
        borderRadius: BORDER_RADIUS.md,
        gap: SPACING.sm,
    },
    infoText: {
        fontSize: 12,
        color: COLORS.info,
    },
});

export default StudentAttendanceScreen;
