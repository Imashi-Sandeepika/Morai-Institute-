import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import Header from '../../components/Header';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const ParentAttendanceScreen = () => {
    // Mock calendar days
    const calendarDays = [
        { day: 'Mo', date: '' }, { day: 'Tu', date: '' }, { day: 'We', date: '' }, { day: 'Th', date: '' }, { day: 'Fr', date: '' }, { day: 'Sa', date: '' }, { day: 'Su', date: '' },
        { date: '1', status: 'present' }, { date: '2', status: 'present' }, { date: '3', status: 'absent' }, { date: '4', status: 'present' }, { date: '5', status: 'present' }, { date: '6', status: 'present' }, { date: '7', status: 'late' },
        { date: '8', status: 'present' }, { date: '9', status: 'present' }, { date: '10', status: 'present' }, { date: '11', status: 'present' }, { date: '12', status: 'present' }, { date: '13', status: 'absent' }, { date: '14', status: 'present' },
        { date: '15', status: 'present' }, { date: '16', status: 'present' }, { date: '17', status: 'present' }, { date: '18', status: 'present' }, { date: '19', status: 'present' }, { date: '20', status: 'late' }, { date: '21', status: 'present' },
        { date: '22', status: 'present' }, { date: '23', status: 'present' }, { date: '24', status: 'present' }, { date: '25', status: 'present' }, { date: '26', status: 'present' }, { date: '27', status: 'present' }, { date: '28', status: 'present' }
    ];

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Moral Institute" subtitle="Parent Portal" />

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Attendance</Text>
                    <Text style={styles.sectionSub}>Track Your Daily Rate</Text>
                </View>

                {/* Attendance Rate Card */}
                <View style={styles.rateCard}>
                    <View style={styles.rateInfo}>
                        <Text style={styles.rateLabel}>ATTENDANCE RATE</Text>
                        <View style={styles.rateRow}>
                            <Text style={styles.rateValue}>80%</Text>
                            <Text style={styles.rateMonth}>for February</Text>
                        </View>

                        <View style={styles.statsRow}>
                            <View style={styles.statBox}>
                                <View style={[styles.dot, { backgroundColor: COLORS.success }]} />
                                <View>
                                    <Text style={styles.statLabel}>PRESENT</Text>
                                    <Text style={styles.statValue}>8</Text>
                                </View>
                            </View>
                            <View style={styles.statBox}>
                                <View style={[styles.dot, { backgroundColor: COLORS.danger }]} />
                                <View>
                                    <Text style={styles.statLabel}>ABSENT</Text>
                                    <Text style={styles.statValue}>1</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                    <View style={styles.circularProgress}>
                        <View style={styles.progressRing}>
                            <View style={[styles.progressSegment, { borderTopColor: COLORS.primary, borderRightColor: COLORS.primary, transform: [{ rotate: '45deg' }] }]} />
                        </View>
                    </View>
                </View>

                {/* Calendar View */}
                <View style={styles.calendarCard}>
                    <View style={styles.calendarHeader}>
                        <Text style={styles.calendarMonth}>February 2026</Text>
                        <View style={styles.calendarNav}>
                            <TouchableOpacity style={styles.navBtn}>
                                <MaterialCommunityIcons name="chevron-left" size={20} color={COLORS.textLight} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.navBtn}>
                                <MaterialCommunityIcons name="chevron-right" size={20} color={COLORS.textLight} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.grid}>
                        {calendarDays.map((item, index) => (
                            <View key={index} style={styles.gridItem}>
                                {item.day ? (
                                    <Text style={styles.gridDayName}>{item.day}</Text>
                                ) : (
                                    <>
                                        <Text style={[styles.gridDate, item.date === '21' && styles.today]}>{item.date}</Text>
                                        {item.status && (
                                            <View style={[
                                                styles.gridDot,
                                                item.status === 'present' ? styles.presentDot :
                                                    item.status === 'absent' ? styles.absentDot :
                                                        styles.lateDot
                                            ]} />
                                        )}
                                    </>
                                )}
                            </View>
                        ))}
                    </View>

                    <View style={styles.legend}>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, styles.presentDot]} />
                            <Text style={styles.legendText}>Present</Text>
                        </View>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, styles.absentDot]} />
                            <Text style={styles.legendText}>Absent</Text>
                        </View>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, styles.lateDot]} />
                            <Text style={styles.legendText}>Late</Text>
                        </View>
                    </View>
                </View>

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
    rateCard: {
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.lg,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: SPACING.xl,
    },
    rateInfo: {
        flex: 1,
    },
    rateLabel: {
        fontSize: 10,
        fontWeight: 'bold',
        color: COLORS.textLight,
        marginBottom: 8,
    },
    rateRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 6,
        marginBottom: 16,
    },
    rateValue: {
        fontSize: 22,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    rateMonth: {
        fontSize: 10,
        color: COLORS.textLight,
    },
    statsRow: {
        flexDirection: 'row',
        gap: 20,
    },
    statBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    statLabel: {
        fontSize: 8,
        fontWeight: 'bold',
        color: COLORS.textLight,
    },
    statValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    circularProgress: {
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressRing: {
        width: 50,
        height: 50,
        borderRadius: 25,
        borderWidth: 4,
        borderColor: '#E2E8F0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressSegment: {
        position: 'absolute',
        width: 50,
        height: 50,
        borderRadius: 25,
        borderWidth: 4,
        borderColor: 'transparent',
    },
    calendarCard: {
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.lg,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    calendarHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    calendarMonth: {
        fontSize: 12,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    calendarNav: {
        flexDirection: 'row',
        gap: 8,
    },
    navBtn: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    gridItem: {
        width: '14.28%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
    },
    gridDayName: {
        fontSize: 8,
        color: COLORS.textLight,
        fontWeight: 'bold',
    },
    gridDate: {
        fontSize: 11,
        color: COLORS.text,
        fontWeight: '500',
    },
    today: {
        color: COLORS.primary,
        fontWeight: 'bold',
    },
    gridDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        marginTop: 4,
    },
    presentDot: {
        backgroundColor: COLORS.success,
    },
    absentDot: {
        backgroundColor: COLORS.danger,
    },
    lateDot: {
        backgroundColor: COLORS.warning,
    },
    legend: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
        marginTop: 20,
        paddingTop: 15,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    legendDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    legendText: {
        fontSize: 9,
        color: COLORS.textLight,
    },
});

export default ParentAttendanceScreen;
