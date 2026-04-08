import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, FlatList } from 'react-native';
import Header from '../../components/Header';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const TeacherClassesScreen = () => {
    const [viewMode, setViewMode] = useState<'Day' | 'Week' | 'Month'>('Day');
    const [selectedDate, setSelectedDate] = useState(22);

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dates = Array.from({ length: 28 }, (_, i) => i + 1);

    const classes = [
        { id: '1', name: 'Grade 11 ICT', time: '1.00 P.M. - 3.00 P.M.' },
        { id: '2', name: 'Grade 11 ICT', time: '1.00 P.M. - 3.00 P.M.' },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Morai Institute" subtitle="Teacher Portal" />

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.titleSection}>
                    <Text style={styles.title}>Class <Text style={styles.titleBold}>Schedule</Text></Text>
                </View>

                <View style={styles.toggleContainer}>
                    <TouchableOpacity
                        style={[styles.toggleButton, viewMode === 'Day' && styles.toggleButtonActive]}
                        onPress={() => setViewMode('Day')}
                    >
                        <Text style={[styles.toggleText, viewMode === 'Day' && styles.toggleTextActive]}>Day</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.toggleButton, viewMode === 'Week' && styles.toggleButtonActive]}
                        onPress={() => setViewMode('Week')}
                    >
                        <Text style={[styles.toggleText, viewMode === 'Week' && styles.toggleTextActive]}>Week</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.toggleButton, viewMode === 'Month' && styles.toggleButtonActive]}
                        onPress={() => setViewMode('Month')}
                    >
                        <Text style={[styles.toggleText, viewMode === 'Month' && styles.toggleTextActive]}>Month</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.calendarCard}>
                    <View style={styles.calendarHeader}>
                        <Text style={styles.calendarMonth}>February ˅  2026 ˅</Text>
                    </View>

                    <View style={styles.daysRow}>
                        {days.map(day => <Text key={day} style={styles.dayLabel}>{day}</Text>)}
                    </View>

                    <View style={styles.datesGrid}>
                        {dates.map(date => (
                            <TouchableOpacity
                                key={date}
                                style={[styles.dateButton, selectedDate === date && styles.dateButtonSelected]}
                                onPress={() => setSelectedDate(date)}
                            >
                                <Text style={[styles.dateText, selectedDate === date && styles.dateTextSelected]}>{date}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Today <Text style={styles.sectionTitleBold}>Classes</Text></Text>
                </View>

                {classes.map((item) => (
                    <View key={item.id} style={styles.classCard}>
                        <View>
                            <Text style={styles.className}>{item.name}</Text>
                            <Text style={styles.classTime}>{item.time}</Text>
                        </View>
                        <TouchableOpacity style={styles.arrowButton}>
                            <MaterialCommunityIcons name="chevron-right" size={24} color={COLORS.white} />
                        </TouchableOpacity>
                    </View>
                ))}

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
    titleSection: {
        marginBottom: SPACING.md,
    },
    title: {
        fontSize: 22,
        color: COLORS.text,
    },
    titleBold: {
        fontWeight: '700',
        color: COLORS.primary,
    },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.full,
        padding: 4,
        marginBottom: SPACING.lg,
        ...SHADOW.light,
    },
    toggleButton: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: BORDER_RADIUS.full,
    },
    toggleButtonActive: {
        backgroundColor: COLORS.primary,
    },
    toggleText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.text,
    },
    toggleTextActive: {
        color: COLORS.white,
    },
    calendarCard: {
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.md,
        marginBottom: SPACING.lg,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    calendarHeader: {
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    calendarMonth: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.text,
    },
    daysRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.sm,
    },
    dayLabel: {
        width: '14%',
        textAlign: 'center',
        fontSize: 10,
        color: COLORS.textLight,
    },
    datesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    dateButton: {
        width: '14.28%',
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
    },
    dateButtonSelected: {
        backgroundColor: COLORS.primary,
        borderRadius: 20,
    },
    dateText: {
        fontSize: 14,
        color: COLORS.text,
    },
    dateTextSelected: {
        color: COLORS.white,
        fontWeight: '700',
    },
    sectionHeader: {
        marginVertical: SPACING.md,
    },
    sectionTitle: {
        fontSize: 16,
        color: COLORS.text,
    },
    sectionTitleBold: {
        fontWeight: '700',
        color: COLORS.primary,
    },
    classCard: {
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.lg,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.md,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    className: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.xs,
    },
    classTime: {
        fontSize: 14,
        color: COLORS.textLight,
    },
    arrowButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.success,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default TeacherClassesScreen;
